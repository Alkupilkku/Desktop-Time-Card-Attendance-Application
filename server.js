require("dotenv").config();
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("./database");

const app = express();
app.use(express.json());
// Frontend-tiedostot (index.html, admin.html, script.js, style.css) kansiosta public/.
// ÄLÄ jaa projektin juurikansiota: silloin database.db ja .env olisivat ladattavissa selaimella.
app.use(express.static(path.join(__dirname, "public")));

const PORT = Number(process.env.PORT) || 3000;
const SCAN_API_KEY = process.env.SCAN_API_KEY || "";
const SESSIO_KESTO_MS = 8 * 60 * 60 * 1000; // 8 h
const REKISTEROINTI_KESTO_MS = 60 * 1000; // tagin rekisteröintitila on auki 60 s
const TUPLALUKU_SEKUNNIT = 10; // saman henkilön uusi luku alle 10 s sisällä ohitetaan

// ---------------------------------------------------------------------------
// Apufunktiot
// ---------------------------------------------------------------------------

// Puhelimet antavat tagin UID:n eri muodoissa ("04:a2:1b..." / "04A21B...").
// Tallennetaan aina samassa muodossa: isot kirjaimet, ei erottimia.
function normalisoiTagi(tagi) {
  return String(tagi || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
}

function turvallinenVertailu(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

function virhe(res, status, viesti) {
  return res.status(status).json({ virhe: viesti });
}

// ---------------------------------------------------------------------------
// Live-päivitykset dashboardille (Server-Sent Events)
// Frontend: const es = new EventSource('/api/tapahtumat');
//           es.addEventListener('leimaus', e => { ...JSON.parse(e.data)... });
// ---------------------------------------------------------------------------
const kuuntelijat = new Set();

function laheta(tapahtuma, data) {
  const viesti = `event: ${tapahtuma}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of kuuntelijat) res.write(viesti);
}

app.get("/api/tapahtumat", (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.flushHeaders();
  res.write(": yhdistetty\n\n");
  kuuntelijat.add(res);
  req.on("close", () => kuuntelijat.delete(res));
});

// Pidetään yhteydet hengissä (osa verkoista katkaisee hiljaiset yhteydet)
setInterval(() => {
  for (const res of kuuntelijat) res.write(": ping\n\n");
}, 25000).unref();

// ---------------------------------------------------------------------------
// Admin-kirjautuminen (yksinkertainen token, säilytetään muistissa)
// Frontend lähettää: headers: { Authorization: 'Bearer ' + token }
// ---------------------------------------------------------------------------
const sessiot = new Map(); // token -> { adminId, vanhenee }

function vaadiAdmin(req, res, next) {
  const token = (req.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const sessio = sessiot.get(token);
  if (!sessio || sessio.vanhenee < Date.now()) {
    sessiot.delete(token);
    return virhe(res, 401, "Kirjaudu sisään adminina");
  }
  req.adminId = sessio.adminId;
  next();
}

app.post("/api/admin/login", (req, res) => {
  const { kayttajatunnus, salasana } = req.body || {};
  const admin = db
    .prepare("SELECT id, salasana_hash FROM adminit WHERE kayttajatunnus = ?")
    .get(String(kayttajatunnus || ""));
  if (!admin || !bcrypt.compareSync(String(salasana || ""), admin.salasana_hash)) {
    return virhe(res, 401, "Väärä käyttäjätunnus tai salasana");
  }
  const token = crypto.randomBytes(32).toString("hex");
  sessiot.set(token, { adminId: admin.id, vanhenee: Date.now() + SESSIO_KESTO_MS });
  res.json({ token });
});

app.post("/api/admin/logout", vaadiAdmin, (req, res) => {
  const token = req.get("authorization").replace(/^Bearer\s+/i, "");
  sessiot.delete(token);
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Henkilöt
// ---------------------------------------------------------------------------
const henkilotSql = (adminille) => `
  SELECT h.id, h.nimi, h.rooli, h.lisatiedot, h.tila,
         ${adminille ? "h.yhteystiedot, h.luotu," : ""}
         COALESCE(json_group_array(hk.kielet_id) FILTER (WHERE hk.kielet_id IS NOT NULL), '[]') AS kielet
  FROM henkilot h
  LEFT JOIN henkilot_kielet hk ON hk.henkilot_id = h.id
  WHERE h.aktiivinen = 1 AND (@rooli IS NULL OR h.rooli = @rooli)
  GROUP BY h.id
  ORDER BY h.nimi`;

function haeHenkilot(rooli, adminille) {
  return db
    .prepare(henkilotSql(adminille))
    .all({ rooli: rooli || null })
    .map((h) => ({ ...h, kielet: JSON.parse(h.kielet) }));
}

// Julkinen (kioskinäyttö): ei yhteystietoja. ?rooli=tyontekija | ohjaaja
app.get("/api/henkilot", (req, res) => {
  res.json(haeHenkilot(req.query.rooli, false));
});

// Admin: sisältää yhteystiedot
app.get("/api/admin/henkilot", vaadiAdmin, (req, res) => {
  res.json(haeHenkilot(req.query.rooli, true));
});

app.get("/api/kielet", (req, res) => {
  res.json(db.prepare("SELECT id, nimi FROM kielet ORDER BY nimi").all());
});

function tarkistaHenkilo(body) {
  const nimi = String(body.nimi || "").trim();
  const rooli = body.rooli || "tyontekija";
  if (!nimi) return { virhe: "Nimi puuttuu" };
  if (!["tyontekija", "ohjaaja"].includes(rooli)) return { virhe: "Virheellinen rooli" };
  const kielet = Array.isArray(body.kielet) ? [...new Set(body.kielet.map(String))] : [];
  const tunnetut = new Set(db.prepare("SELECT id FROM kielet").pluck().all());
  const tuntemattomat = kielet.filter((k) => !tunnetut.has(k));
  if (tuntemattomat.length) return { virhe: "Tuntematon kieli: " + tuntemattomat.join(", ") };
  return {
    nimi,
    rooli,
    yhteystiedot: body.yhteystiedot ?? null,
    lisatiedot: body.lisatiedot ?? null,
    kielet,
  };
}

const asetaKielet = (henkiloId, kielet) => {
  db.prepare("DELETE FROM henkilot_kielet WHERE henkilot_id = ?").run(henkiloId);
  const lisaa = db.prepare("INSERT INTO henkilot_kielet (henkilot_id, kielet_id) VALUES (?, ?)");
  kielet.forEach((k) => lisaa.run(henkiloId, k));
};

app.post("/api/henkilot", vaadiAdmin, (req, res) => {
  const h = tarkistaHenkilo(req.body || {});
  if (h.virhe) return virhe(res, 400, h.virhe);
  const id = db.transaction(() => {
    const { lastInsertRowid } = db
      .prepare("INSERT INTO henkilot (nimi, rooli, yhteystiedot, lisatiedot) VALUES (?, ?, ?, ?)")
      .run(h.nimi, h.rooli, h.yhteystiedot, h.lisatiedot);
    asetaKielet(lastInsertRowid, h.kielet);
    return Number(lastInsertRowid);
  })();
  laheta("henkilot", { muutos: "lisatty", id });
  res.status(201).json({ id });
});

app.put("/api/henkilot/:id", vaadiAdmin, (req, res) => {
  const h = tarkistaHenkilo(req.body || {});
  if (h.virhe) return virhe(res, 400, h.virhe);
  const muuttui = db.transaction(() => {
    const { changes } = db
      .prepare(
        "UPDATE henkilot SET nimi = ?, rooli = ?, yhteystiedot = ?, lisatiedot = ? WHERE id = ? AND aktiivinen = 1"
      )
      .run(h.nimi, h.rooli, h.yhteystiedot, h.lisatiedot, req.params.id);
    if (changes) asetaKielet(req.params.id, h.kielet);
    return changes;
  })();
  if (!muuttui) return virhe(res, 404, "Henkilöä ei löytynyt");
  laheta("henkilot", { muutos: "muokattu", id: Number(req.params.id) });
  res.json({ ok: true });
});

// "Poisto" = arkistointi. Leimaushistoria säilyy (leimaukset ON DELETE RESTRICT),
// tagit poistetaan jotta ne voi antaa jollekin toiselle.
app.delete("/api/henkilot/:id", vaadiAdmin, (req, res) => {
  const muuttui = db.transaction(() => {
    db.prepare("UPDATE leimaukset SET ulos = datetime('now') WHERE henkilot_id = ? AND ulos IS NULL").run(
      req.params.id
    );
    db.prepare("DELETE FROM nfc_tagit WHERE henkilot_id = ?").run(req.params.id);
    return db
      .prepare("UPDATE henkilot SET aktiivinen = 0, tila = 'poissa' WHERE id = ? AND aktiivinen = 1")
      .run(req.params.id).changes;
  })();
  if (!muuttui) return virhe(res, 404, "Henkilöä ei löytynyt");
  laheta("henkilot", { muutos: "poistettu", id: Number(req.params.id) });
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Leimaus: sisään / ulos -vaihto
// ---------------------------------------------------------------------------
function leimaa(henkiloId, tapa) {
  return db.transaction(() => {
    const henkilo = db
      .prepare("SELECT id, nimi FROM henkilot WHERE id = ? AND aktiivinen = 1")
      .get(henkiloId);
    if (!henkilo) return { virhe: "Henkilöä ei löytynyt" };

    // Tuplaluvun esto: puhelin lukee tagin helposti kahdesti peräkkäin
    const tuore = db
      .prepare(
        `SELECT 1 FROM leimaukset WHERE henkilot_id = ?
           AND (sisaan > datetime('now', ?) OR ulos > datetime('now', ?))`
      )
      .get(henkiloId, `-${TUPLALUKU_SEKUNNIT} seconds`, `-${TUPLALUKU_SEKUNNIT} seconds`);
    if (tuore) return { henkilo, tulos: "ohitettu" };

    const auki = db
      .prepare("SELECT id FROM leimaukset WHERE henkilot_id = ? AND ulos IS NULL")
      .get(henkiloId);

    if (auki) {
      db.prepare("UPDATE leimaukset SET ulos = datetime('now') WHERE id = ?").run(auki.id);
      db.prepare("UPDATE henkilot SET tila = 'poissa' WHERE id = ?").run(henkiloId);
      return { henkilo, tulos: "ulos", tila: "poissa" };
    }
    db.prepare("INSERT INTO leimaukset (henkilot_id, sisaan, tapa) VALUES (?, datetime('now'), ?)").run(
      henkiloId,
      tapa
    );
    db.prepare("UPDATE henkilot SET tila = 'paikalla' WHERE id = ?").run(henkiloId);
    return { henkilo, tulos: "sisaan", tila: "paikalla" };
  })();
}

// ---------------------------------------------------------------------------
// NFC
// ---------------------------------------------------------------------------
let odottavaRekisterointi = null; // { henkilot_id, vanhenee }

function vaadiScanAvain(req, res, next) {
  if (!SCAN_API_KEY) return virhe(res, 500, "SCAN_API_KEY puuttuu .env-tiedostosta");
  if (!turvallinenVertailu(req.get("x-api-key") || "", SCAN_API_KEY)) {
    return virhe(res, 401, "Väärä API-avain");
  }
  next();
}

// Puhelin lähettää tämän, kun tagia näytetään: POST { "tagi": "04:A2:1B:..." }
app.post("/api/nfc/scan", vaadiScanAvain, (req, res) => {
  const tagi = normalisoiTagi(req.body && req.body.tagi);
  if (!tagi) return virhe(res, 400, "Tagi puuttuu");

  const loydetty = db.prepare("SELECT henkilot_id FROM nfc_tagit WHERE tagi = ?").get(tagi);

  if (!loydetty) {
    // Admin on käynnistänyt rekisteröinnin -> tämä tuntematon tagi liitetään henkilöön
    if (odottavaRekisterointi && odottavaRekisterointi.vanhenee > Date.now()) {
      const { henkilot_id } = odottavaRekisterointi;
      odottavaRekisterointi = null;
      db.prepare("INSERT INTO nfc_tagit (tagi, henkilot_id) VALUES (?, ?)").run(tagi, henkilot_id);
      laheta("tagi", { muutos: "rekisteroity", henkilot_id, tagi });
      return res.status(201).json({ tulos: "rekisteroity", henkilot_id, tagi });
    }
    laheta("tuntematon-tagi", { tagi });
    return res.status(404).json({ virhe: "Tuntematon tagi", tagi });
  }

  const tulos = leimaa(loydetty.henkilot_id, "nfc");
  if (tulos.virhe) return virhe(res, 404, tulos.virhe);
  if (tulos.tulos !== "ohitettu") laheta("leimaus", tulos);
  res.json(tulos);
});

// Admin: "seuraavaksi luettava tuntematon tagi kuuluu tälle henkilölle"
app.post("/api/nfc/rekisteroi", vaadiAdmin, (req, res) => {
  const henkilotId = Number(req.body && req.body.henkilot_id);
  const henkilo = db.prepare("SELECT id FROM henkilot WHERE id = ? AND aktiivinen = 1").get(henkilotId);
  if (!henkilo) return virhe(res, 404, "Henkilöä ei löytynyt");
  odottavaRekisterointi = { henkilot_id: henkilotId, vanhenee: Date.now() + REKISTEROINTI_KESTO_MS };
  res.json({ ok: true, voimassaSekuntia: REKISTEROINTI_KESTO_MS / 1000 });
});

app.get("/api/henkilot/:id/tagit", vaadiAdmin, (req, res) => {
  res.json(
    db
      .prepare("SELECT id, tagi, rekisteroity FROM nfc_tagit WHERE henkilot_id = ? ORDER BY rekisteroity")
      .all(req.params.id)
  );
});

app.delete("/api/nfc/tagit/:id", vaadiAdmin, (req, res) => {
  const { changes } = db.prepare("DELETE FROM nfc_tagit WHERE id = ?").run(req.params.id);
  if (!changes) return virhe(res, 404, "Tagia ei löytynyt");
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Leimaukset: manuaalinen leimaus ja raportit
// ---------------------------------------------------------------------------

// Admin leimaa henkilön sisään/ulos (esim. tagi unohtui kotiin)
app.post("/api/leimaukset/manuaalinen", vaadiAdmin, (req, res) => {
  const tulos = leimaa(Number(req.body && req.body.henkilot_id), "manuaalinen");
  if (tulos.virhe) return virhe(res, 404, tulos.virhe);
  if (tulos.tulos !== "ohitettu") laheta("leimaus", tulos);
  res.json(tulos);
});

// Raportti: /api/leimaukset?alku=2026-12-01&loppu=2026-12-31&henkilot_id=3
// Päivät tulkitaan koneen paikallisessa ajassa. Avoimen leimauksen minuutit lasketaan tähän hetkeen asti.
app.get("/api/leimaukset", vaadiAdmin, (req, res) => {
  const tanaan = new Date().toISOString().slice(0, 10);
  const rivit = db
    .prepare(
      `SELECT l.id, l.henkilot_id, h.nimi, l.sisaan, l.ulos, l.tapa,
              CAST(ROUND((julianday(COALESCE(l.ulos, datetime('now'))) - julianday(l.sisaan)) * 1440) AS INTEGER) AS minuutit
       FROM leimaukset l JOIN henkilot h ON h.id = l.henkilot_id
       WHERE date(l.sisaan, 'localtime') BETWEEN @alku AND @loppu
         AND (@henkilot_id IS NULL OR l.henkilot_id = @henkilot_id)
       ORDER BY l.sisaan DESC`
    )
    .all({
      alku: req.query.alku || tanaan,
      loppu: req.query.loppu || tanaan,
      henkilot_id: req.query.henkilot_id ? Number(req.query.henkilot_id) : null,
    });
  res.json(rivit);
});

// ---------------------------------------------------------------------------
// Sää: API-avain pysyy palvelimella (.env), välimuisti 10 min
// ---------------------------------------------------------------------------
let saaValimuisti = { aika: 0, data: null };

app.get("/api/saa", async (req, res) => {
  if (!process.env.OPENWEATHER_API_KEY) return virhe(res, 500, "OPENWEATHER_API_KEY puuttuu .env-tiedostosta");
  if (saaValimuisti.data && Date.now() - saaValimuisti.aika < 10 * 60 * 1000) {
    return res.json(saaValimuisti.data);
  }
  try {
    const kaupunki = process.env.SAA_KAUPUNKI || "Helsinki";
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(kaupunki)},FI` +
      `&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
    const vastaus = await fetch(url);
    if (!vastaus.ok) return virhe(res, 502, "Säätä ei saatu haettua");
    saaValimuisti = { aika: Date.now(), data: await vastaus.json() };
    res.json(saaValimuisti.data);
  } catch {
    virhe(res, 502, "Säätä ei saatu haettua");
  }
});

// ---------------------------------------------------------------------------
// Virheenkäsittely ja käynnistys
// ---------------------------------------------------------------------------
app.use("/api", (req, res) => virhe(res, 404, "Reittiä ei löytynyt"));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") return virhe(res, 400, "Virheellinen JSON");
  if (String(err.code || "").startsWith("SQLITE_CONSTRAINT")) return virhe(res, 409, "Tietokantarajoite: " + err.message);
  virhe(res, 500, "Palvelinvirhe");
});

function kaynnista(portti = PORT) {
  // 0.0.0.0 = kuunnellaan koko lähiverkossa, jotta puhelin saa yhteyden
  return app.listen(portti, "0.0.0.0", () => {
    console.log(`Palvelin käynnissä: http://localhost:${portti}`);
  });
}

// `node server.js` käynnistää suoraan; Electronin main.js voi tehdä require('./server').kaynnista()
if (require.main === module) kaynnista();

module.exports = { app, kaynnista };