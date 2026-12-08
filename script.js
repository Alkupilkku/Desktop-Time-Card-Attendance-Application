
const henkilo = document.getElementsByClassName("henkilo")
const aika = document.querySelector(".aika")
const paikalla = document.getElementsByClassName("paikalla")
const poissa = document.getElementsByClassName("poissa")
const odottaa = document.getElementsByClassName("odottaa")
const tyontekijat = document.getElementsByClassName("tyontekijat-wrapper")
const tyontekijatAdmin = document.getElementsByClassName("tyontekijat-admin")
const tyontekijaLisaa = document.getElementsByClassName("side-wrapper-admin")
const ohjaajat = document.getElementsByClassName("ohjaajat")

//Sää osuus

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
            <div class="feel">${weather.name} · Ilmankosteus ${weather.main.humidity}%  · Tuuli ${weather.wind.speed} m/s</div>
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


//henkilö kortti testitoiminta
const henkilosto = [
  { nimi: "Matti Meikäläinen", kielet: [], tila: "paikalla", UID: "" },
  { nimi: "Seppo Selkeä", kielet: [], tila: "paikalla", UID: "" },
  { nimi: "Heimo Häikäsevä", kielet: [], tila: "odottaa", UID: "" },
  { nimi: "Laura Loistava", kielet: [], tila: "paikalla", UID: "" },
  { nimi: "Tanja Taitava", kielet: [], tila: "paikalla", UID: "" },
  { nimi: "Repe Reipas", kielet: [], tila: "poissa", UID: "" }
]

const kortti = document.getElementsByClassName("henkilo-kortti")
if (tyontekijat && tyontekijat.length > 0) {
  tyontekijat[0].innerHTML = "";
}

const closeButton = document.querySelector("#close-modal");
const dialogi = document.querySelector("#henkiloKortti-modaali");
for (let i = 0; i < henkilosto.length; i++) {
  const henkiloLaatikko = document.createElement("button");
  henkiloLaatikko.type = "button";
  henkiloLaatikko.classList.add("henkilo-kortti", "henkiloKortti-modaali");
  henkiloLaatikko.innerHTML = `
  <h3>${henkilosto[i].nimi}</h3>
  <div class="liput"></div>
  `
  const lippuSailio = henkiloLaatikko.querySelector(".liput")
  const henkilonKieli = henkilosto[i].kielet;
  const tyontekija = henkilosto[i].nimi;

  henkilonKieli.forEach((kieliId) => {
    const lippu = saaLippu(kieliId, tyontekija)
    if (lippu) {
      lippuSailio.appendChild(lippu)
    }
  });
  henkiloLaatikko.addEventListener("click", () => {
    if (dialogi) {
      dialogi.showModal();
    }
  });
  if (tyontekijat[0]) {
    tyontekijat[0].appendChild(henkiloLaatikko)
  }
}
if (dialogi) {
  closeButton.addEventListener("click", () => dialogi.close());
}



//Henkilö tiedot admin puoli testaus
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
  <p>${henkilosto[i].aika}</p>
  <div class="tila-kisko">
  <span class="tila-palikka1">Paikalla</span>
  <span class="tila-palikka2">Odottaa</span>
  <span class="tila-palikka3">Poissa</span>
  </div>
  <p>${henkilosto[i].UID}</p>
  `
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
  const henkilonKieli = henkilosto[i].kielet;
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



//ohjaaja kortti testitoiminta
const ohjaajatLista = [
  { nimi: "Katri Kätevä", lisatiedot: "Paikalla 10:00-18:00", kielet: [], rooli: "Admin" },
  { nimi: "Seppo Selkeä", lisatiedot: "Paikalla 10:00-16:00", kielet: [], rooli: "Admin" }
]

const ohjaajaKortti = document.getElementsByClassName("ohjaaja-kortti")
ohjaajat[0].innerHTML = "";

for (let i = 0; i < ohjaajatLista.length; i++) {
  const ohjaajaLaatikko = document.createElement("div");
  ohjaajaLaatikko.classList.add("ohjaaja-kortti");
  ohjaajaLaatikko.innerHTML = `
  <h3>${ohjaajatLista[i].nimi}</h3>
  <p>${ohjaajatLista[i].lisatiedot}</p>
  <p>${ohjaajatLista[i].kielet}</p>
  
  `
  if (ohjaajat) {
    ohjaajat[0].appendChild(ohjaajaLaatikko)
  }
}


//Kielien lippulista
const kieliLista = [
  { id: "fi", nimi: "Suomi", flagURL: "https://flagcdn.com/w80/fi.png" },
  { id: "de", nimi: "Saksa", flagURL: "https://flagcdn.com/w80/de.png" },
  { id: "fr", nimi: "Ranska", flagURL: "https://flagcdn.com/w80/fr.png" },
  { id: "jp", nimi: "Japani", flagURL: "https://flagcdn.com/w80/jp.png" },
  { id: "ee", nimi: "Viro", flagURL: "https://flagcdn.com/w80/ee.png" },
  { id: "dk", nimi: "Tanska", flagURL: "https://flagcdn.com/w80/dk.png" },
  { id: "gr", nimi: "Kreikka", flagURL: "https://flagcdn.com/w80/gr.png" },
  { id: "it", nimi: "Italia", flagURL: "https://flagcdn.com/w80/it.png" },
  { id: "no", nimi: "Norja", flagURL: "https://flagcdn.com/w80/no.png" },
  { id: "es", nimi: "Espanja", flagURL: "https://flagcdn.com/w80/es.png" },
  { id: "gb", nimi: "Iso-Britannia", flagURL: "https://flagcdn.com/w80/gb.png" },
  { id: "se", nimi: "Ruotsi", flagURL: "https://flagcdn.com/w80/se.png" },
  { id: "us", nimi: "Yhdysvallat", flagURL: "https://flagcdn.com/w80/us.png" },
  { id: "ca", nimi: "Kanada", flagURL: "https://flagcdn.com/w80/ca.png" },
  { id: "au", nimi: "Australia", flagURL: "https://flagcdn.com/w80/au.png" },
  { id: "nl", nimi: "Alankomaat", flagURL: "https://flagcdn.com/w80/nl.png" },
  { id: "pl", nimi: "Puola", flagURL: "https://flagcdn.com/w80/pl.png" },
  { id: "is", nimi: "Islanti", flagURL: "https://flagcdn.com/w80/is.png" },
  { id: "pt", nimi: "Portugali", flagURL: "https://flagcdn.com/w80/pt.png" },
  { id: "br", nimi: "Brasilia", flagURL: "https://flagcdn.com/w80/br.png" },
  { id: "mx", nimi: "Meksiko", flagURL: "https://flagcdn.com/w80/mx.png" }
]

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
  img.width = 100;
  img.classList.add('logo');

  return img

}


//Dynaaminen työntekijän lisäys lomake kielilistaa varten

const dropdown = kieliLista.map((kieli) => `<option value=${kieli.id}>${kieli.nimi}</option>`).join("")
const forms = document.createElement("div");
forms.classList.add("block", "tyontekija-form");
forms.innerHTML = `
 <form class="tyontekija-form">
  <h3>Lisää Työntekijä</h3 >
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
  <label for="yhteystiedot">Yhteystiedot</label>
  <br>
  <input type="text" id="yhteystiedot">
  <br> 
  <button type="submit" id="hyvaksy">Lisää Työntekijä</button>
  </form>
`
if (forms && tyontekijaLisaa[0]) {
  tyontekijaLisaa[0].appendChild(forms)
}

const form = document.querySelector('tyontekija-form');

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault()
    const nimi = document.querySelector('#nimi')
    const kielet = document.querySelector('#kielet')
    const yhteystiedot = document.querySelector('#yhteystiedot')
    const nimiArvo = (nimi.value);
    const yhteystietoArvo = (yhteystiedot.value);
    const kieliValinnat = [...kielet.selectedOptions].map((kieli) => kieli.value)
    if (henkilosto.find(henkilo => henkilo.nimi === nimiArvo)) {
      kieliValinnat.forEach((kieli) => valitseKieli(kieli, nimiArvo))
    }
    else {
      const henkilo = {
        nimi: nimiArvo,
        yhteystiedot: yhteystietoArvo,
        kielet: kieliValinnat
      }
      henkilosto.push(henkilo)
    }
  });
}


//Keytagin lukijan testaus
const muuntamatonId = "12:34:56:78:2b:12:fa";
const leimakortinId = muuntamatonId.toUpperCase();


//strict regex for desfire ^04[0-9A-F]{12}$ less strict ^[0-9A-F]{14}$

//admin kirjautuminen

const openBtn = document.querySelector("#open-admin-modal");
const dialog = document.querySelector("#kirjautumis-dialog");
const closeBtn = document.querySelector("#close-admin-modal");
const laheta = document.querySelector("#laheta");
const etusivu = document.querySelector("#etusivu");

if (dialog) {
  openBtn.addEventListener("click", () => dialog.showModal());
  closeBtn.addEventListener("click", () => dialog.close());

  laheta.addEventListener("click", () => window.location.href = "admin.html");
}
if (etusivu) {
  etusivu.addEventListener("click", () => window.location.href = "index.html");
}


//henkilökortti modaali ja sen toiminnot

const salasanaNappi = document.querySelector("#salasananAsetus");
const kulkutunnisteNappi = document.querySelector("#keytagAsetus");
const salasanaOsa = document.querySelector("#salasana-osa");
const kulkutunnisteOsa = document.querySelector("#kulkutunniste-osa");
const tallennaKulkutunniste = document.querySelector("#tallenna-kulkutunniste")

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
