const henkilo = document.getElementsByClassName("henkilo");
const aika = document.querySelector(".aika");
const paikalla = document.getElementsByClassName("paikalla");
const poissa = document.getElementsByClassName("poissa");
const odottaa = document.getElementsByClassName("odottaa");
const tyontekijat = document.getElementsByClassName("tyontekijat-wrapper");
const tyontekijatAdmin = document.getElementsByClassName("tyontekijat-admin");
const tyontekijaLisaa = document.getElementsByClassName("side-wrapper-admin");
const ohjaajat = document.getElementsByClassName("ohjaajat");
const kirjautumisOsa = document.querySelector("#kirjautumis-osa");
const salasanaNappi = document.querySelector("#salasananAsetus");
const kulkutunnisteNappi = document.querySelector("#kulkutunnisteAsetus");
const salasanaOsa = document.querySelector("#salasana-osa");
const kulkutunnisteOsa = document.querySelector("#kulkutunniste-osa");
const tallennaKulkutunniste = document.querySelector("#tallenna-kulkutunniste");
const henkiloKirjautumisSalasana = document.querySelector("#henkilo-kirjautumis-salasana");
const kirjautumisModaaliAsetukset = document.querySelector(".kirjautumis-asetus-osa");
const henkiloModaaliOtsikko = document.querySelector("#henkilo-modaali-otsikko");
const sisaanKirjautuminen = document.querySelector("#kirjautuminen-henkilo");
const kirjautumisVirhe = document.querySelector("#henkilo-kirjautumis-virhe");
const dialogiAdminPuoli = document.querySelector(".salasana-admin-lisays");
const salasanaTyontekijaAdmin = document.querySelector("#salasana-tyontekija-admin");
const salasanaTyontekijaAdmin2 = document.querySelector("#salasana-tyontekija-admin2");
const dialogiAdminPuoliSalasana = document.querySelector("#salasana-adminPuoli-osa");


const tyontekijaSalasanaPeruuta = document.querySelector(".tyontekija-peruuta");
const tallennaSalasana = document.querySelector("#tallenna-salasana");
const tallennaSalasanaAdminPuoli = document.querySelector("#tallenna-salasana-tyontekija");
const kortti = document.getElementsByClassName("henkilo-kortti");
const nappiKiini = document.querySelector("#sulje-henkilo-modaali");
const dialogi = document.querySelector("#henkiloKortti-modaali");

const openBtn = document.querySelector("#open-admin-modal");
const dialog = document.querySelector("#kirjautumis-dialog");
const closeBtn = document.querySelector("#sulje-admin-modaali");
const laheta = document.querySelector("#laheta");
const etusivu = document.querySelector("#etusivu");

const poissaoloPaiva = document.querySelector("#poissaoloPaiva");
const poissaoloIlmoitusLomake = document.querySelector("#poissaoloIlmoitusLomake");
const poissaoloSyy = document.querySelector("#poissaoloSyy");
const poissaoloLisatiedot = document.querySelector("#poissaoloLisatiedot");

const historiaSyyt = document.querySelector("#historia-syyt");
const takaisinHistoria = document.querySelector("#takaisin-kirjautumis-historia");
const poissaoloLokiHistoria = document.querySelector("#poissaolo-loki-historia-admin");
const poissaoloIlmoitusAdmin = document.querySelector("#poissaoloIlmoitusAdmin");
const suljePoissaoloIlmoitus = document.querySelector("#suljePoissaoloIlmoitus");
const poissaoloLokiLista = document.querySelector("#poissaoloLokiLista");

const lokiOsaHistoriaAdmin = document.querySelector("#kirjautumis-loki-historia-admin");
const takaisinNappiAdmin = document.querySelector("#takaisin-historia-admin");
const historiaAdmin = document.querySelector(".historia-admin-puoli");
const lokiOsaSyyAdmin = document.querySelector("#kirjautumis-loki-syy-admin");

const sisaanTuloLoki = document.querySelector("#sisaan-tulo-loki");
const lokiOsa = document.querySelector("#kirjautumis-loki-osa");
const lokiLista = document.querySelector("#kirjautumisLokiLista");
const takaisinNappi = document.querySelector("#takaisin-historia");


let valittuHenkiloId = null;
//listat

const kieliLista = [
  { id: "nl", nimi: "Alankomaat", flagURL: "https://flagcdn.com/w80/nl.png" },
  { id: "al", nimi: "Albania", flagURL: "https://flagcdn.com/w80/al.png" },
  { id: "ad", nimi: "Andorra", flagURL: "https://flagcdn.com/w80/ad.png" },
  { id: "au", nimi: "Australia", flagURL: "https://flagcdn.com/w80/au.png" },
  { id: "be", nimi: "Belgia", flagURL: "https://flagcdn.com/w80/be.png" },
  { id: "ba", nimi: "Bosnia ja Hertsegovina", flagURL: "https://flagcdn.com/w80/ba.png" },
  { id: "br", nimi: "Brasilia", flagURL: "https://flagcdn.com/w80/br.png" },
  { id: "bg", nimi: "Bulgaria", flagURL: "https://flagcdn.com/w80/bg.png" },
  { id: "es", nimi: "Espanja", flagURL: "https://flagcdn.com/w80/es.png" },
  { id: "ie", nimi: "Irlanti", flagURL: "https://flagcdn.com/w80/ie.png" },
  { id: "is", nimi: "Islanti", flagURL: "https://flagcdn.com/w80/is.png" },
  { id: "gb", nimi: "Iso-Britannia", flagURL: "https://flagcdn.com/w80/gb.png" },
  { id: "it", nimi: "Italia", flagURL: "https://flagcdn.com/w80/it.png" },
  { id: "at", nimi: "Itävalta", flagURL: "https://flagcdn.com/w80/at.png" },
  { id: "jp", nimi: "Japani", flagURL: "https://flagcdn.com/w80/jp.png" },
  { id: "ca", nimi: "Kanada", flagURL: "https://flagcdn.com/w80/ca.png" },
  { id: "xk", nimi: "Kosovo", flagURL: "https://flagcdn.com/w80/xk.png" },
  { id: "gr", nimi: "Kreikka", flagURL: "https://flagcdn.com/w80/gr.png" },
  { id: "hr", nimi: "Kroatia", flagURL: "https://flagcdn.com/w80/hr.png" },
  { id: "cy", nimi: "Kypros", flagURL: "https://flagcdn.com/w80/cy.png" },
  { id: "lv", nimi: "Latvia", flagURL: "https://flagcdn.com/w80/lv.png" },
  { id: "li", nimi: "Liechtenstein", flagURL: "https://flagcdn.com/w80/li.png" },
  { id: "lt", nimi: "Liettua", flagURL: "https://flagcdn.com/w80/lt.png" },
  { id: "lu", nimi: "Luxemburg", flagURL: "https://flagcdn.com/w80/lu.png" },
  { id: "mt", nimi: "Malta", flagURL: "https://flagcdn.com/w80/mt.png" },
  { id: "mx", nimi: "Meksiko", flagURL: "https://flagcdn.com/w80/mx.png" },
  { id: "md", nimi: "Moldova", flagURL: "https://flagcdn.com/w80/md.png" },
  { id: "mc", nimi: "Monaco", flagURL: "https://flagcdn.com/w80/mc.png" },
  { id: "me", nimi: "Montenegro", flagURL: "https://flagcdn.com/w80/me.png" },
  { id: "no", nimi: "Norja", flagURL: "https://flagcdn.com/w80/no.png" },
  { id: "mk", nimi: "Pohjois-Makedonia", flagURL: "https://flagcdn.com/w80/mk.png" },
  { id: "pt", nimi: "Portugali", flagURL: "https://flagcdn.com/w80/pt.png" },
  { id: "pl", nimi: "Puola", flagURL: "https://flagcdn.com/w80/pl.png" },
  { id: "fr", nimi: "Ranska", flagURL: "https://flagcdn.com/w80/fr.png" },
  { id: "ro", nimi: "Romania", flagURL: "https://flagcdn.com/w80/ro.png" },
  { id: "se", nimi: "Ruotsi", flagURL: "https://flagcdn.com/w80/se.png" },
  { id: "de", nimi: "Saksa", flagURL: "https://flagcdn.com/w80/de.png" },
  { id: "sm", nimi: "San Marino", flagURL: "https://flagcdn.com/w80/sm.png" },
  { id: "rs", nimi: "Serbia", flagURL: "https://flagcdn.com/w80/rs.png" },
  { id: "sk", nimi: "Slovakia", flagURL: "https://flagcdn.com/w80/sk.png" },
  { id: "si", nimi: "Slovenia", flagURL: "https://flagcdn.com/w80/si.png" },
  { id: "fi", nimi: "Suomi", flagURL: "https://flagcdn.com/w80/fi.png" },
  { id: "ch", nimi: "Sveitsi", flagURL: "https://flagcdn.com/w80/ch.png" },
  { id: "dk", nimi: "Tanska", flagURL: "https://flagcdn.com/w80/dk.png" },
  { id: "cz", nimi: "Tšekki", flagURL: "https://flagcdn.com/w80/cz.png" },
  { id: "ua", nimi: "Ukraina", flagURL: "https://flagcdn.com/w80/ua.png" },
  { id: "hu", nimi: "Unkari", flagURL: "https://flagcdn.com/w80/hu.png" },
  { id: "by", nimi: "Valko-Venäjä", flagURL: "https://flagcdn.com/w80/by.png" },
  { id: "va", nimi: "Vatikaanivaltio", flagURL: "https://flagcdn.com/w80/va.png" },
  { id: "ru", nimi: "Venäjä", flagURL: "https://flagcdn.com/w80/ru.png" },
  { id: "ee", nimi: "Viro", flagURL: "https://flagcdn.com/w80/ee.png" }
];
const mahdollisetTilat = [
  { syy: "Sairaana", nimi: "Sairaana" },
  { syy: "Ilmoitettu poissaolo", nimi: "Ilmoitettu poissaolo" },
  { syy: "Luvaton poissaolo", nimi: "Luvaton poissaolo" },
  { syy: "Muu syy:", nimi: "Muu syy:" },
];

let poissaoloIlmoitukset = [
  {
    id: 1,
    henkiloId: "5",
    paiva: "2026-11-29",
    syy: "Sairaana",
    lisatiedot: ""
  },
  {
    id: 2,
    henkiloId: "5",
    paiva: "2026-12-15",
    syy: "Luvaton poissaolo",
    lisatiedot: ""
  }
];
const henkilosto = [
  {
    id: "1", tuloAika: "", nimi: "Matti Meikäläinen", kielet: [], tila: "paikalla", UID: "", salasana: "123", kirjautumisLoki: [
      { paiva: "2026-12-14", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-12-15", aika: "-", tila: "Poissa" },
      { paiva: "2026-12-16", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-12-17", aika: "08:02:15", tila: "Ajoissa" }
    ]
  },
  {
    id: "2", tuloAika: "14:50", nimi: "Seppo Selkeä", kielet: [], tila: "paikalla", UID: "", salasana: "123", kirjautumisLoki: [
      { paiva: "2026-12-14", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-12-15", aika: "-", tila: "Poissa" },
      { paiva: "2026-12-16", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-12-17", aika: "08:02:15", tila: "Ajoissa" }
    ]
  },
  { id: "3", tuloAika: "", nimi: "Heimo Häikäsevä", kielet: [], tila: "odottaa", UID: "", salasana: "123" },
  { id: "4", tuloAika: "", nimi: "Laura Loistava", kielet: [], tila: "paikalla", UID: "", salasana: "123" },
  {
    id: "5", tuloAika: "", nimi: "Tanja Taitava", kielet: [], tila: "paikalla", UID: "", salasana: "123", kirjautumisLoki: [
      { paiva: "2026-12-14", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-12-15", aika: "-", tila: "Poissa" },
      { paiva: "2026-12-16", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-12-17", aika: "08:02:15", tila: "Ajoissa" },
      { paiva: "2026-12-11", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-12-10", aika: "-", tila: "Poissa" },
      { paiva: "2026-12-09", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-12-08", aika: "08:02:15", tila: "Ajoissa" },
      { paiva: "2026-12-07", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-12-04", aika: "-", tila: "Poissa" },
      { paiva: "2026-12-03", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-12-01", aika: "08:02:15", tila: "Ajoissa" },
      { paiva: "2026-11-30", aika: "07:55:10", tila: "Ajoissa" },
      { paiva: "2026-11-29", aika: "-", tila: "Poissa" },
      { paiva: "2026-11-28", aika: "09:23:44", tila: "Myöhässä" },
      { paiva: "2026-11-25", aika: "08:02:15", tila: "Ajoissa" }
    ], poissaoloIlmoitukset: [
      { paiva: "2026-11-29", syy: "Sairaana" },
      { paiva: "2026-12-15", syy: "Luvaton poissaolo" }
    ]
  },
  { id: "6", tuloAika: "", nimi: "Repe Reipas", kielet: [], tila: "poissa", UID: "", salasana: "123" }
];
const ohjaajatLista = [
  { id: "1", nimi: "Katri Kätevä", lisatiedot: "Paikalla 10:00-18:00", yhteystiedot: "" },
  { id: "2", nimi: "Seppo Selkeä", lisatiedot: "Paikalla 10:00-16:00", yhteystiedot: "" }
];
//Kielien apufunktiot

function valitseKieli(kieliId, annettuNimi) {
  const tyontekija = henkilosto.find(henkilo => henkilo.nimi === annettuNimi);
  if (!tyontekija) {
    return "Työntekijää ei löytynyt."
  }
  const loytyyko = tyontekija.kielet.includes(kieliId);
  if (loytyyko) {
    tyontekija.kielet = tyontekija.kielet.filter(id => id !== kieliId);
  }
  else {
    tyontekija.kielet.push(kieliId)
  }
}
function saaLippu(kieliId, annettuNimi) {
  const tyontekija = henkilosto.find(henkilo => henkilo.nimi === annettuNimi);
  if (!tyontekija) {
    return
  }
  const kieliTieto = kieliLista.find((kieli) => kieli.id == kieliId);
  const loytyyko = tyontekija.kielet.includes(kieliId);
  if (!loytyyko || !kieliTieto) {
    return
  }
  const lippu = kieliTieto.flagURL
  const img = document.createElement('img')
  img.src = lippu;
  img.classList.add('logo');
  return img
}

// Läsnäolo laskuri
let paikallaOlijat = 0;
let odottaaOlijat = 0;
let poissaOlijat = 0;

function paivitaLasnaolijat() {
  paikallaOlijat = henkilosto.filter((henkilo) => henkilo.tila === "paikalla").length;
  odottaaOlijat = henkilosto.filter((henkilo) => henkilo.tila === "odottaa").length;
  poissaOlijat = henkilosto.filter((henkilo) => henkilo.tila === "poissa").length;
  const paikallaOlijatTila = document.querySelector(".paikalla-olijat");
  const odottaaOlijatTila = document.querySelector(".odottaa-olijat");
  const poissaOlijatTila = document.querySelector(".poissa-olijat");
  if (paikallaOlijatTila) paikallaOlijatTila.textContent = paikallaOlijat;
  if (odottaaOlijatTila) odottaaOlijatTila.textContent = odottaaOlijat;
  if (poissaOlijatTila) poissaOlijatTila.textContent = poissaOlijat;
}
function haePoissaolot(henkiloId) {
  const poissaolot = poissaoloIlmoitukset.filter((ilmoitus) =>
    ilmoitus.henkiloId === henkiloId
  );
  return poissaolot;
}
//Sää osio

const apikey = "a2399daa59fab6bf54657e87f9cfb8ad";
const city = "Helsinki";
function loadWeather() {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {
    let weatherHTML = '';
    if (xhr.status !== 200) {
      weatherHTML = `
<div class="desc">Could not load weather for ${city}.</div>
`;
    } else {
      const weather = JSON.parse(xhr.response);
      weatherHTML = `
<div class="temp">${weather.weather[0].main} ${Math.floor(weather.main.temp)}°C</div>
<div class="feel">${weather.name} · Ilmankosteus ${weather.main.humidity}% · Tuuli ${weather.wind.speed} m/s</div>
`;
    }
    const weather = document.getElementsByClassName("weather")
    if (weather.length > 0) {
      weather[0].innerHTML = weatherHTML;
    }
  });
  xhr.open('GET', `https://api.openweathermap.org/data/2.5/weather?q=${city},FI&appid=${apikey}&units=metric`);
  xhr.send();
}
loadWeather();
setInterval(loadWeather, 10 * 60 * 1000);
// Aika osio

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const tuntiMuotoilija = Intl.DateTimeFormat("fi-FI", {
  timeZone,
  timeStyle: 'medium'
});
const paivaMuotoilija = Intl.DateTimeFormat("fi-FI", {
  timeZone,
  dateStyle: 'full',
});
function paivitaKello() {
  const nyt = new Date();
  const nykyinenAika = tuntiMuotoilija.format(nyt);
  const nykyinenPaiva = paivaMuotoilija.format(nyt);
  if (aika) {
    aika.innerHTML = `
<div class="kellonAika">${nykyinenAika}</div>
<div class="paivamaara">${nykyinenPaiva}</div>
`}
};
if (aika) {
  paivitaKello();
  setInterval(paivitaKello, 1000);
}

// Kirjautumisloki 
const aikaRajat = {
  aloitusTunnit: 9,
  aloitusMinuutit: 0,
  ajoissaSallittuYlitys: 5,
  myöhässäMaxYlitys: 30,
  lopetusTunnit: 15,
  lopetusMinuutit: 0
};

function haePaivaAvain(date = new Date()) {
  return date.toLocaleDateString("sv-SE");
}

function laskeKirjautumisTila(date = new Date(), onPoissa = false) {
  console.trace("laskeKirjautumisTila", { date, onPoissa });
  if (onPoissa) return "Poissa";
  const tunnit = date.getHours();
  const minuutit = date.getMinutes();

  const nykyhetkiMinuutteina = tunnit * 60 + minuutit;
  const aloitusMinuutteina = aikaRajat.aloitusTunnit * 60 + aikaRajat.aloitusMinuutit;
  const ajoissaRaja = aloitusMinuutteina + aikaRajat.ajoissaSallittuYlitys;
  const myohassaRaja = aloitusMinuutteina + aikaRajat.myöhässäMaxYlitys;

  if (nykyhetkiMinuutteina <= ajoissaRaja) {
    return "Ajoissa"
  } else if (nykyhetkiMinuutteina <= myohassaRaja) {
    return "Myöhässä"
  } else {
    return "Poissa"
  }
}

function haeKuukaudenJakso(paivaAvain) {
  const [vuosi, kuukausi, paiva] = paivaAvain.split("-");
  const paivaNumero = Number(paiva);
  const kuunAlku = paivaNumero <= 15
    ? `1.-15.${vuosi}.${kuukausi}`
    : `16.-${vuosi}.${kuukausi}`;

  const ryhmaAvain = `${vuosi}-${kuukausi}-${kuunAlku ? "A" : "B"}`;
  const otsikko = kuunAlku
    ? `Kuun Alku (1.-15.${Number(kuukausi)}.${vuosi})`
    : `Kuun Loppu (16.- Kuun Loppu.${Number(kuukausi)}.${vuosi})`

  return { ryhmaAvain, otsikko };
}

function kirjaaEnsimmainenKirjautuminen(henkilo, tuntiMuotoilija) {
  const nyt = new Date();
  const paivaAvain = haePaivaAvain(nyt);
  const kellonAika = tuntiMuotoilija.format(nyt);
  const laskettuTila = laskeKirjautumisTila(nyt, false);

  if (!Array.isArray(henkilo.kirjautumisLoki)) {
    henkilo.kirjautumisLoki = [];
  }

  let tanaanMerkinta = henkilo.kirjautumisLoki.find((loki) => loki.paiva === paivaAvain);
  if (!tanaanMerkinta) {
    tanaanMerkinta = {
      paiva: paivaAvain,
      aika: kellonAika,
      tila: laskettuTila
    };
    henkilo.kirjautumisLoki.push(tanaanMerkinta);
  } else if (!tanaanMerkinta.tila) {
    tanaanMerkinta.tila = laskettuTila;
  }
  henkilo.tuloAika = tanaanMerkinta.aika;
  henkilo.tila = tanaanMerkinta.tila.toLowerCase();
  return {
    kellonAika: henkilo.tuloAika,
    tila: tanaanMerkinta.tila,
    uusiMerkinta: henkilo.kirjautumisLoki[henkilo.kirjautumisLoki.length - 1] === tanaanMerkinta
  };
}
function naytaKirjautumisLoki(henkilo, lokiListaElementti) {
  if (!lokiListaElementti || !henkilo) {
    return;
  }
  lokiListaElementti.innerHTML = "";
  const loki = Array.isArray(henkilo.kirjautumisLoki) ? henkilo.kirjautumisLoki : [];
  if (loki.length === 0) {
    lokiListaElementti.innerHTML = `
      <tr>
        <td colspan="3">Ei kirjautumismerkintöjä</td>
      </tr>
    `;
    return;
  }
  const kaannettyLoki = [...loki].reverse();

  for (const merkinta of kaannettyLoki) {
    const rivi = document.createElement("tr");
    const tilaTeksti = merkinta.tila || (merkinta.aika ? "Ajoissa" : "Poissa");

    const paivaSolu = document.createElement("td");
    paivaSolu.textContent = merkinta.paiva || "-";

    const aikaSolu = document.createElement("td");
    aikaSolu.textContent = merkinta.aika || "-";

    const tilaSolu = document.createElement("td");
    tilaSolu.textContent = tilaTeksti;

    if (tilaTeksti === "Ajoissa") {
      tilaSolu.classList.add("tila-ajoissa");
    } else if (tilaTeksti === "Myöhässä") {
      tilaSolu.classList.add("tila-myohassa");
    } else if (tilaTeksti === "Poissa") {
      tilaSolu.classList.add("tila-poissa");
    }

    rivi.append(paivaSolu, aikaSolu, tilaSolu);
    lokiListaElementti.appendChild(rivi);
  }

}
function asetaHistoriaModaaliTila(aktiivinen) {
  if (dialogi) {
    dialogi.classList.toggle("historia-tila", aktiivinen);
  } else if (historiaAdmin) {
    historiaAdmin.classList.toggle("historia-tila", aktiivinen)
  } else {
    return;
  };
}


//henkilökortit ja kirjautuminen etusivu


function avaaHenkiloModaali(henkilo) {
  valittuHenkiloId = henkilo.id;
  henkiloModaaliOtsikko.textContent = `Kirjaudu sisään`;
  henkiloKirjautumisSalasana.value = "";
  kirjautumisVirhe.textContent = "";
  kirjautumisOsa.hidden = false;
  kirjautumisModaaliAsetukset.hidden = true;
  salasanaOsa.hidden = true;
  kulkutunnisteOsa.hidden = true;
  lokiOsa.hidden = true;
  if (dialogi) {
    dialogi.showModal();
  }
}

function henkiloKortit() {
  if (tyontekijat && tyontekijat.length > 0) {
    tyontekijat[0].innerHTML = "";
  }
  henkilosto.forEach((henkilo) => {
    const henkiloLaatikko = document.createElement("button");
    henkiloLaatikko.type = "button";
    henkiloLaatikko.classList.add("henkilo-kortti", "henkiloKortti-modaali");
    henkiloLaatikko.innerHTML = `
<h3>${henkilo.nimi}</h3>
<div class="liput"></div>
`
    henkiloLaatikko.addEventListener("click", () => {
      if (dialogi) {
        avaaHenkiloModaali(henkilo);
      }
    })
    const lippuSailio = henkiloLaatikko.querySelector(".liput")
    const henkilonKieli = henkilo.kielet || [];
    const tyontekija = henkilo.nimi;
    henkilonKieli.forEach((kieliId) => {
      const lippu = saaLippu(kieliId, tyontekija)
      if (lippu) {
        lippuSailio.appendChild(lippu)
      }
    });
    if (tyontekijat[0]) {
      tyontekijat[0].appendChild(henkiloLaatikko)
    }
    paivitaLasnaolijat();
  })
}
if (sisaanKirjautuminen) {
  sisaanKirjautuminen.addEventListener("click", () => {
    const henkilo = henkilosto.find((henkilo) => String(henkilo.id) == String(valittuHenkiloId));
    if (!henkilo) {
      return;
    }
    const salasanaOk = !henkilo.salasana || henkiloKirjautumisSalasana.value == henkilo.salasana
    if (salasanaOk) {
      if (kirjautumisVirhe) { kirjautumisVirhe.textContent = ""; }
      kirjautumisModaaliAsetukset.hidden = false;
      kirjautumisOsa.hidden = true;
      const tulos = kirjaaEnsimmainenKirjautuminen(henkilo, tuntiMuotoilija);
      localStorage.setItem("henkilostoData", JSON.stringify(henkilosto));
      if (tulos && henkiloModaaliOtsikko) {
        henkiloModaaliOtsikko.innerHTML =
          `<span class="henkilon-oma-nimi">${henkilo.nimi}</span>
        <span class="henkilon-saapumis-aika">${tulos.kellonAika}</span>`;
      }
      if (henkiloKirjautumisSalasana) {
        henkiloKirjautumisSalasana.value = "";
      }
    } else {
      kirjautumisVirhe.textContent = "Väärä salasana"
    }
  })
}
if (tallennaSalasana) {
  tallennaSalasana.addEventListener("click", () => {
    const henkilo = henkilosto.find((henkilo) => String(henkilo.id) === String(valittuHenkiloId));
    if (!henkilo) {
      return;
    }
    const salasanaTallennus = document.querySelector("#uusi-salasana");
    const salasanaTallennus2 = document.querySelector("#uusi-salasana2");
    if (!salasanaTallennus || !salasanaTallennus2) return;
    if (!salasanaTallennus || salasanaTallennus.value !== salasanaTallennus2.value) {
      alert("Salasanat eivät täsmää!");
      return;
    }
    henkilo.salasana = salasanaTallennus.value;
    salasanaTallennus.value = "";
    salasanaTallennus2.value = "";
    dialogi.close();
  })
}
henkiloKortit();
if (dialogi && nappiKiini) {
  nappiKiini.addEventListener("click", () => {
    valittuHenkiloId = null;
    dialogi.close()
  });
}

// ohjaajien hallinta 

function alustaOhjaajat() {
  const sailio = document.querySelector(".ohjaajat");
  if (!sailio) return;
  const lomake = document.querySelector(".ohjaaja-form");
  const onAdminLomake = Boolean(lomake);
  let muokattavaOhjaajaId = "";
  const nimiKentta = lomake ? lomake.querySelector("#nimi") : null;
  const lisatiedotKentta = lomake ? lomake.querySelector("#lisatiedot") : null;
  const yhteystiedotKentta = lomake ? lomake.querySelector("#yhteystiedot") : null;
  const lahetysNappi = lomake ? lomake.querySelector("#hyvaksy") : null;
  const peruutaNappi = lomake ? lomake.querySelector(".ohjaaja-peruuta") : null;
  const ohjaajaLomakeOtsikko = lomake ? lomake.querySelector(".ohjaaja-lomake-otsikko") : null;
  function nollaaOhjaajaLomake() {
    if (!lomake) return;
    muokattavaOhjaajaId = "";
    lomake.reset();
    if (ohjaajaLomakeOtsikko) ohjaajaLomakeOtsikko.textContent = "Lisää Ohjaaja";
    if (lahetysNappi) lahetysNappi.textContent = "Tallenna Ohjaaja";
  }
  function naytaOhjaajat() {
    sailio.innerHTML = "";
    ohjaajatLista.forEach((ohjaaja) => {
      const kortti = document.createElement("div");
      kortti.classList.add("ohjaaja-kortti");
      const adminNapitHTML = onAdminLomake
        ? `<div class="nappi-joukko">
<button type="button" class="muokkaa-ohjaajaa">Muokkaa</button>
<button type="button" class="ohjaaja-poista">Poista</button>
</div>`
        : "";
      kortti.innerHTML = `
<h3>${ohjaaja.nimi}</h3>
<p>${ohjaaja.lisatiedot || ""}</p>
<p>${ohjaaja.yhteystiedot || ""}</p>
${adminNapitHTML}
`;
      if (onAdminLomake) {
        const muokkaaBtn = kortti.querySelector(".muokkaa-ohjaajaa");
        if (muokkaaBtn) {
          muokkaaBtn.addEventListener("click", () => {
            muokattavaOhjaajaId = ohjaaja.id;
            if (nimiKentta) nimiKentta.value = ohjaaja.nimi || "";
            if (lisatiedotKentta) lisatiedotKentta.value = ohjaaja.lisatiedot || "";
            if (yhteystiedotKentta) yhteystiedotKentta.value = ohjaaja.yhteystiedot || "";
            if (ohjaajaLomakeOtsikko) ohjaajaLomakeOtsikko.textContent = "Muokkaa Ohjaajaa";
            if (lahetysNappi) lahetysNappi.textContent = "Tallenna muutokset";
          });
        }
        const poistaNappi = kortti.querySelector(".ohjaaja-poista");
        if (poistaNappi) {
          poistaNappi.addEventListener("click", () => {
            const indeksi = ohjaajatLista.findIndex((o) => o.id === ohjaaja.id);
            if (indeksi !== -1) {
              ohjaajatLista.splice(indeksi, 1);
            }
            if (muokattavaOhjaajaId === ohjaaja.id) {
              nollaaOhjaajaLomake();
            }
            naytaOhjaajat();
          });
        }
      }
      sailio.appendChild(kortti);
    });
  }
  if (lomake) {
    if (peruutaNappi) {
      peruutaNappi.addEventListener("click", () => {
        nollaaOhjaajaLomake();
      });
    }
    lomake.addEventListener("submit", (event) => {
      event.preventDefault();
      const nimi = nimiKentta ? nimiKentta.value.trim() : "";
      const lisatiedot = lisatiedotKentta ? lisatiedotKentta.value.trim() : "";
      const yhteystiedot = yhteystiedotKentta ? yhteystiedotKentta.value.trim() : "";
      if (!nimi) return;
      if (muokattavaOhjaajaId) {
        const kohde = ohjaajatLista.find((ohjaaja) => ohjaaja.id === muokattavaOhjaajaId);
        if (kohde) {
          kohde.nimi = nimi;
          kohde.lisatiedot = lisatiedot;
          kohde.yhteystiedot = yhteystiedot;
        }
      } else {
        const uusiId = String(
          ohjaajatLista.reduce((max, ohjaaja) => Math.max(max, Number(ohjaaja.id) || 0), 0) + 1
        );
        ohjaajatLista.push({
          id: uusiId,
          nimi,
          lisatiedot,
          yhteystiedot
        });
      }
      nollaaOhjaajaLomake();
      naytaOhjaajat();
    });
  }
  naytaOhjaajat();
}
alustaOhjaajat();

// Työntekijöiden hallinta admin puoli
let muokattavaHenkiloId = "";
let tyontekijaLomakeOtsikko = null;
let tyontekijaLomake = null;
let peruutaNappi = null;
let lahetysNappi = null;
let salasanaTyontekijaNappi = null;
let luonnosSalasana = "";
let valittuPoissaoloHenkiloId = null;
let valittuHistoriaHenkilo = null;


function nollaaTyontekijaLomake() {
  if (!tyontekijaLomake) {
    return;
  }
  muokattavaHenkiloId = "";
  tyontekijaLomake.reset();
  if (tyontekijaLomakeOtsikko) tyontekijaLomakeOtsikko.textContent = "Lisää Työntekijä";
  if (lahetysNappi) lahetysNappi.textContent = "Tallenna työntekijä";
  if (salasanaTyontekijaNappi) salasanaTyontekijaNappi.textContent = "Lisää salasana";
}

function adminKayttajaLista() {
  if (tyontekijatAdmin && tyontekijatAdmin.length > 0) {
    tyontekijatAdmin[0].innerHTML = "";
  }
  for (let i = 0; i < henkilosto.length; i++) {
    const henkiloLaatikkoAdmin = document.createElement("div");
    const tamanHetkinenTila = henkilosto[i].tila;
    henkiloLaatikkoAdmin.classList.add("tyontekijat-admin");
    henkiloLaatikkoAdmin.innerHTML = `
<p>${henkilosto[i].nimi}</p>
<p class="liput"></p>
<div class="sisaanTuloAjat">
<span>${henkilosto[i].tuloAika}</span>
<button type="button" class="kayttaja-historia">Historia</button>
</div>
<div class="tila-kisko">
<span class="tila-palikka1">Paikalla</span>
<span class="tila-palikka2">Odottaa</span>
<span class="tila-palikka3">Poissa</span>
</div>
<div class="nappi-joukko">
<button type="button" class="muokkaa-kayttajaa">Muokkaa</button>
<button type="button" class="ilmoita-kayttajaa">Ilmoita tilasta</button>
</div>`
    const kayttajaMuokkaus = henkiloLaatikkoAdmin.querySelector(".muokkaa-kayttajaa");
    if (kayttajaMuokkaus) {
      kayttajaMuokkaus.addEventListener("click", function () {
        muokattavaHenkiloId = henkilosto[i].id;
        const nimiKentta = tyontekijaLomake.querySelector("#nimi");
        if (nimiKentta) nimiKentta.value = henkilosto[i].nimi || "";

        if (tyontekijaLomakeOtsikko) tyontekijaLomakeOtsikko.textContent = "Muokkaa työntekijää";
        if (lahetysNappi) lahetysNappi.textContent = "Tallenna muutokset";
        if (salasanaTyontekijaNappi) salasanaTyontekijaNappi.textContent = "Muokkaa salasanaa";
      });
    }
    const kayttajaHistoria = henkiloLaatikkoAdmin.querySelector(".kayttaja-historia");
    if (kayttajaHistoria) {
      kayttajaHistoria.addEventListener("click", () => {
        const henkilo = henkilosto[i];
        if (!henkilo) return;

        valittuHistoriaHenkilo = henkilo;

        lokiOsaHistoriaAdmin.hidden = false;
        poissaoloLokiHistoria.hidden = true;

        asetaHistoriaModaaliTila(true);
        naytaKirjautumisLoki(henkilo, lokiLista);

        historiaAdmin.showModal();
      });
    }
    const syyIlmoitus = henkiloLaatikkoAdmin.querySelector(".ilmoita-kayttajaa");
    if (syyIlmoitus) {
      syyIlmoitus.addEventListener("click", () => {
        valittuPoissaoloHenkiloId = henkilosto[i].id;
        poissaoloIlmoitusAdmin.showModal();
      });
    }
    const palikka1 = henkiloLaatikkoAdmin.querySelector(".tila-palikka1");
    const palikka2 = henkiloLaatikkoAdmin.querySelector(".tila-palikka2");
    const palikka3 = henkiloLaatikkoAdmin.querySelector(".tila-palikka3");
    if (tamanHetkinenTila == "paikalla") {
      palikka1.classList.remove("paikalla")
      palikka2.classList.remove("odottaa")
      palikka3.classList.remove("poissa")
      palikka1.classList.add("paikalla")
    }
    if (tamanHetkinenTila == "odottaa") {
      palikka1.classList.remove("paikalla")
      palikka2.classList.remove("odottaa")
      palikka3.classList.remove("poissa")
      palikka2.classList.add("odottaa")
    }
    if (tamanHetkinenTila == "poissa") {
      palikka1.classList.remove("paikalla")
      palikka2.classList.remove("odottaa")
      palikka3.classList.remove("poissa")
      palikka3.classList.add("poissa")
    }
    const lippuSailio = henkiloLaatikkoAdmin.querySelector(".liput")
    const henkilonKieli = henkilosto[i].kielet || [];
    const tyontekija = henkilosto[i].nimi;
    henkilonKieli.forEach((kieliId) => {
      const lippu = saaLippu(kieliId, tyontekija)
      if (lippu) {
        lippuSailio.appendChild(lippu)
      }
    });
    if (tyontekijatAdmin[0]) {
      tyontekijatAdmin[0].appendChild(henkiloLaatikkoAdmin)
    }
  }
}

function naytaPoissaoloLoki(henkilo) {
  const henkiloKohtaisetPoissaolot = haePoissaolot(henkilo.id);
  poissaoloLokiLista.innerHTML = "";
  henkiloKohtaisetPoissaolot.forEach((ilmoitus) => {
    const tr = document.createElement("tr");
    const paivaTd = document.createElement("td");
    const syyTd = document.createElement("td");
    const lisatiedotTd = document.createElement("td");
    paivaTd.textContent = ilmoitus.paiva;
    syyTd.textContent = ilmoitus.syy;
    lisatiedotTd.textContent = ilmoitus.lisatiedot;
    tr.appendChild(paivaTd);
    tr.appendChild(syyTd);
    tr.appendChild(lisatiedotTd);
    poissaoloLokiLista.appendChild(tr);
  })
}
if (historiaSyyt) {
  historiaSyyt.addEventListener("click", () => {
    if (!valittuHistoriaHenkilo) return;

    lokiOsaHistoriaAdmin.hidden = true;
    poissaoloLokiHistoria.hidden = false;

    naytaPoissaoloLoki(valittuHistoriaHenkilo);
  });
}

if (takaisinHistoria) {
  takaisinHistoria.addEventListener("click", () => {
    lokiOsaHistoriaAdmin.hidden = false;
    poissaoloLokiHistoria.hidden = true;
  });
}

if (suljePoissaoloIlmoitus) {
  suljePoissaoloIlmoitus.addEventListener("click", () => {
    poissaoloIlmoitusLomake.reset();
    poissaoloIlmoitusAdmin.close();
  });
}
if (poissaoloIlmoitusLomake) {
  poissaoloIlmoitusLomake.addEventListener("submit", (event) => {
    event.preventDefault();
    const valittuSyy = poissaoloSyy.value;
    const valittuPoissaoloPaiva = poissaoloPaiva.value;
    const valittuLisatiedot = poissaoloLisatiedot.value;
    const valittuId = valittuPoissaoloHenkiloId;
    const uusiPoissaoloIlmoitus = {
      id: crypto.randomUUID(),
      henkiloId: valittuId,
      paiva: valittuPoissaoloPaiva,
      syy: valittuSyy,
      lisatiedot: valittuLisatiedot
    }
    poissaoloIlmoitukset.push(uusiPoissaoloIlmoitus)
    poissaoloIlmoitusAdmin.close();
    poissaoloIlmoitusLomake.reset();
  })
}
paivitaLasnaolijat();
adminKayttajaLista();

//Dynaaminen työntekijän lisäys lomake ja kielivalinnat

const dropdown = kieliLista.map((kieli) => `<option value=${kieli.id}>${kieli.nimi}</option>`).join("")
const forms = document.createElement("div");
forms.classList.add("block", "tyontekija-form");
forms.innerHTML = `
<form class="tyontekija-form">
<h3 class="tyontekija-lomake-otsikko">Lisää Työntekijä</h3>
<label for="nimi">Nimi</label>
<br>
<input type="text" id="nimi"></input>
<br>
<label for="kielet">Kielet</label>
<br>
<select id="kielet" multiple size="1">
${dropdown}
</select>
<br>
<div class="nappi-joukko">
<button type="button" id="lue-kulkutunniste">Liitä kulkutunniste</button>
<p id="nfc-tila"></p>
<button type="button" id="lisaa-salasana">Lisää salasana</button>
</div>
<div class="nappi-joukko">
<button type="submit" id="hyvaksy">Lisää Työntekijä</button>
<button type="button" id="peruuta-muokkaus">Peruuta</button>
</div>
</form>
`
if (forms && tyontekijaLisaa[0]) {
  tyontekijaLisaa[0].appendChild(forms)
}
tyontekijaLomake = forms.querySelector('.tyontekija-form');
tyontekijaLomakeOtsikko = tyontekijaLomake ? tyontekijaLomake.querySelector(".tyontekija-lomake-otsikko") : null;
lahetysNappi = tyontekijaLomake ? tyontekijaLomake.querySelector("#hyvaksy") : null;
peruutaNappi = tyontekijaLomake ? tyontekijaLomake.querySelector("#peruuta-muokkaus") : null;
const nfcNappi = tyontekijaLomake ? tyontekijaLomake.querySelector("#lue-kulkutunniste") : null;
const nfcTila = tyontekijaLomake ? tyontekijaLomake.querySelector("#nfc-tila") : null;
salasanaTyontekijaNappi = tyontekijaLomake.querySelector("#lisaa-salasana");

function suljeAdminSalasanaModaali(tyhjennaLuonnos = false) {
  if (tyhjennaLuonnos) {
    luonnosSalasana = "";
  }
  if (salasanaTyontekijaAdmin) salasanaTyontekijaAdmin.value = "";
  if (salasanaTyontekijaAdmin2) salasanaTyontekijaAdmin2.value = "";
  if (dialogiAdminPuoliSalasana) dialogiAdminPuoliSalasana.hidden = true;
  if (dialogiAdminPuoli && typeof dialogiAdminPuoli.close === "function") {
    dialogiAdminPuoli.close();
  }
}
if (salasanaTyontekijaNappi) {
  salasanaTyontekijaNappi.addEventListener("click", () => {
    if (!dialogiAdminPuoli) {
      return;
    }
    const kohdeHenkilo = muokattavaHenkiloId ?
      henkilosto.find((henkilo) => String(henkilo.id) === String(muokattavaHenkiloId))
      : null;
    const alkuSalasana = luonnosSalasana || (kohdeHenkilo ? kohdeHenkilo.salasana || "" : "");
    if (dialogiAdminPuoliSalasana) dialogiAdminPuoliSalasana.hidden = false;
    if (salasanaTyontekijaAdmin) salasanaTyontekijaAdmin.value = alkuSalasana;
    if (salasanaTyontekijaAdmin) salasanaTyontekijaAdmin2.value = alkuSalasana;
    dialogiAdminPuoli.showModal();
  })
}
if (tyontekijaSalasanaPeruuta) {
  tyontekijaSalasanaPeruuta.addEventListener("click", () => {
    suljeAdminSalasanaModaali(false);
  })
}
if (tallennaSalasanaAdminPuoli) {
  tallennaSalasanaAdminPuoli.addEventListener("click", (event) => {
    event.preventDefault();
    if (!salasanaTyontekijaAdmin || !salasanaTyontekijaAdmin2) return;
    const salasana = salasanaTyontekijaAdmin.value;
    const salasana2 = salasanaTyontekijaAdmin2.value;
    if (!salasana || salasana !== salasana2) {
      alert("Salasanat eivät täsmää!");
      return;
    }
    luonnosSalasana = salasana;
    if (muokattavaHenkiloId) {
      const kohdeHenkilo = henkilosto.find((henkilo) => String(henkilo.id) === String(muokattavaHenkiloId))
      if (kohdeHenkilo) {
        kohdeHenkilo.salasana = salasana;
      }
    }
    if (salasanaTyontekijaNappi) {
      salasanaTyontekijaNappi.textContent = "Salasana asetettu";
    }
    suljeAdminSalasanaModaali(false);
  });
}

if (peruutaNappi) {
  peruutaNappi.addEventListener("click", nollaaTyontekijaLomake);
}
let tunnisteenLiittaminen = false;
if (nfcNappi) {
  nfcNappi.addEventListener("click", function () {
    tunnisteenLiittaminen = true;
    nfcTila.textContent = "Odota, luetaan kulkutunnistetta...";
    setTimeout(() => {
      nfcTila.textContent = "Lukeminen ei onnistunut koita uudelleen";
    }, 5000)
  })
}
if (tyontekijaLomake) {
  tyontekijaLomake.addEventListener("submit", function (event) {
    event.preventDefault()
    const nimi = tyontekijaLomake.querySelector('#nimi');
    const kielet = tyontekijaLomake.querySelector('#kielet');
    const kulkutunniste = tyontekijaLomake.querySelector("#kulkutunniste");
    const nimiArvo = nimi ? nimi.value.trim() : "";
    const kulkutunnisteArvo = kulkutunniste ? kulkutunniste.value.trim() : "";
    const kieliValinnat = kielet ? [...kielet.selectedOptions].map((kieli) => kieli.value) : [];
    if (!nimiArvo) {
      return;
    }
    const olemassaOlevaHenkilo = henkilosto.find(henkilo => henkilo.nimi === nimiArvo);
    if (olemassaOlevaHenkilo) {
      kieliValinnat.forEach((kieli) => valitseKieli(kieli, nimiArvo))
      if (kulkutunnisteArvo) {
        olemassaOlevaHenkilo.UID = kulkutunnisteArvo;
      }
    } else {
      const uusiId = String(
        henkilosto.reduce((max, henkilo) => Math.max(max, Number(henkilo.id) || 0), 0) + 1
      );
      const henkilo = {
        id: uusiId,
        nimi: nimiArvo,
        kielet: kieliValinnat,
        tuloAika: "",
        tila: "odottaa",
        UID: kulkutunnisteArvo
      }
      henkilosto.push(henkilo)
    }
    henkiloKortit();
    adminKayttajaLista();
    nollaaTyontekijaLomake();
  });
}

// Kulkutunniste
const muuntamatonId = "";
const leimakortinId = muuntamatonId.toUpperCase();
const kulkutunnisteLisaa = document.querySelector("#kulkutunnisteAsetus");
if (kulkutunnisteLisaa) {
  kulkutunnisteLisaa.addEventListener("click", function () {
    alert("Näytä kulkutunnistetta puhelimen päällä pari sekunttia.");
  })
}

// admin kirjautuminen ja sivun vaihdot

if (dialog) {
  openBtn.addEventListener("click", () => dialog.showModal());
  closeBtn.addEventListener("click", () => dialog.close());
  laheta.addEventListener("click", () => window.location.href = "admin.html");
}

if (etusivu) {
  etusivu.addEventListener("click", () => window.location.href = "index.html");
}
if (takaisinNappiAdmin) {
  takaisinNappiAdmin.addEventListener("click", () => historiaAdmin.close());
}
if (takaisinNappiAdmin && lokiOsaHistoriaAdmin) {
  takaisinNappiAdmin.addEventListener("click", () => {
    lokiOsaHistoriaAdmin.hidden = true;
    asetaHistoriaModaaliTila(false);
  })
}

//henkilökortti modaalin toiminnot

if (salasanaNappi && salasanaOsa && kulkutunnisteOsa) {
  salasanaNappi.addEventListener("click", () => {
    salasanaOsa.hidden = false;
    kulkutunnisteOsa.hidden = true;
  })
}

if (kulkutunnisteNappi && salasanaOsa && kulkutunnisteOsa) {
  kulkutunnisteNappi.addEventListener("click", () => {
    kulkutunnisteOsa.hidden = false;
    salasanaOsa.hidden = true;
  })
}

if (sisaanTuloLoki && lokiOsa && lokiLista) {
  sisaanTuloLoki.addEventListener("click", () => {
    const henkilo = henkilosto.find((tyontekija) => String(tyontekija.id) === String(valittuHenkiloId));
    if (!henkilo) return;

    if (kirjautumisOsa) kirjautumisOsa.hidden = true;
    if (kirjautumisModaaliAsetukset) kirjautumisModaaliAsetukset.hidden = true;
    if (salasanaOsa) salasanaOsa.hidden = true;
    if (kulkutunnisteOsa) kulkutunnisteOsa.hidden = true;

    lokiOsa.hidden = false;
    asetaHistoriaModaaliTila(true);
    naytaKirjautumisLoki(henkilo, lokiLista);
  });
}

if (takaisinNappi && lokiOsa) {
  takaisinNappi.addEventListener("click", () => {
    lokiOsa.hidden = true;
    asetaHistoriaModaaliTila(false);
    if (kirjautumisModaaliAsetukset) { kirjautumisModaaliAsetukset.hidden = false; }
  });
}

if (dialogi && nappiKiini) {
  nappiKiini.addEventListener("click", () => {
    valittuHenkiloId = null;
    asetaHistoriaModaaliTila(false);
    if (lokiOsa) lokiOsa.hidden = true;
    if (kirjautumisModaaliAsetukset) kirjautumisModaaliAsetukset.hidden = true;
    dialogi.close();
  });
}
