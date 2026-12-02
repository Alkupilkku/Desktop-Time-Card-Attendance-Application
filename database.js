const path = require("path");
const Database = require("better-sqlite3");

// Tietokannan sijainti: .env:n DB_POLKU tai projektikansio.
// (Paketoidussa Electron-sovelluksessa tämä pitää myöhemmin vaihtaa app.getPath('userData'):an.)
const dbPolku = process.env.DB_POLKU || path.join(__dirname, "database.db");
const db = new Database(dbPolku);
db.pragma("foreign_keys = ON");
db.pragma("journal_mode = WAL");

//*
// Luo taulut, jos niitä ei ole olemassa
// Kaikki ajat tallennetaan UTC:nä muodossa 'YYYY-MM-DD HH:MM:SS' (datetime('now'))
//*
db.exec(`
    CREATE TABLE IF NOT EXISTS henkilot(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nimi TEXT NOT NULL CHECK (length(trim(nimi)) > 0),
        rooli        TEXT NOT NULL DEFAULT 'tyontekija' CHECK (rooli IN ('tyontekija', 'ohjaaja')),
        yhteystiedot TEXT,
        lisatiedot   TEXT,
        tila         TEXT NOT NULL DEFAULT 'poissa'
                    CHECK (tila IN ('paikalla', 'odottaa', 'poissa')),
        aktiivinen   INTEGER NOT NULL DEFAULT 1 CHECK (aktiivinen IN (0, 1)),
        luotu        TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS kielet(
        id   TEXT PRIMARY KEY,          -- 'fi', 'de', ...
        nimi TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS henkilot_kielet(
        henkilot_id INTEGER NOT NULL REFERENCES henkilot(id) ON DELETE CASCADE,
        kielet_id   TEXT NOT NULL REFERENCES kielet(id) ON DELETE CASCADE,
        PRIMARY KEY (henkilot_id, kielet_id)
    );

    CREATE TABLE IF NOT EXISTS nfc_tagit(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tagi TEXT NOT NULL UNIQUE CHECK (length(trim(tagi)) > 0),
        henkilot_id INTEGER NOT NULL REFERENCES henkilot(id) ON DELETE CASCADE,
        rekisteroity TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leimaukset(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        henkilot_id INTEGER NOT NULL REFERENCES henkilot(id) ON DELETE RESTRICT,
        sisaan TEXT NOT NULL,
        ulos TEXT,
        tapa TEXT NOT NULL CHECK (tapa IN ('nfc', 'manuaalinen'))
    );

    -- Yhdellä henkilöllä voi olla vain yksi avoin leimaus (ulos IS NULL) kerrallaan
    CREATE UNIQUE INDEX IF NOT EXISTS yksi_avoin_leimaus
        ON leimaukset(henkilot_id) WHERE ulos IS NULL;

    CREATE INDEX IF NOT EXISTS leimaukset_henkilo_aika
        ON leimaukset(henkilot_id, sisaan);

    CREATE TABLE IF NOT EXISTS adminit (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kayttajatunnus TEXT NOT NULL UNIQUE,
        salasana_hash TEXT NOT NULL
    );
`);

//*
// Kielilista (sama kuin frontendin kieliLista). INSERT OR IGNORE = turvallista ajaa joka käynnistyksellä.
//*
const kielet = [
  ["fi", "Suomi"], ["de", "Saksa"], ["fr", "Ranska"], ["jp", "Japani"],
  ["ee", "Viro"], ["dk", "Tanska"], ["gr", "Kreikka"], ["it", "Italia"],
  ["no", "Norja"], ["es", "Espanja"], ["gb", "Iso-Britannia"], ["se", "Ruotsi"],
  ["us", "Yhdysvallat"], ["ca", "Kanada"], ["au", "Australia"], ["nl", "Alankomaat"],
  ["pl", "Puola"], ["is", "Islanti"], ["pt", "Portugali"], ["br", "Brasilia"],
  ["mx", "Meksiko"],
];
const lisaaKieli = db.prepare("INSERT OR IGNORE INTO kielet (id, nimi) VALUES (?, ?)");
db.transaction(() => kielet.forEach(([id, nimi]) => lisaaKieli.run(id, nimi)))();

module.exports = db;