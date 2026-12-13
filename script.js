/* =====================================================================
   US TRAVEL NURSE DETAILS: fill these in and they appear on the site.
   Leave a field empty ("") to hide it. Use { en: "...", nl: "..." }
   when the text differs per language.
   ===================================================================== */
const US_DETAILS = {
  dates: { en: "Aug 2023 – May 2026", nl: "aug. 2023 – mei 2026" },
  facilities: { en: "JuliaSpace LLC · Self-employed", nl: "JuliaSpace LLC · Zelfstandige" }, // e.g. "Hospital name, City, State · Hospital name, City, State"
  specialties: { en: [], nl: [] }         // e.g. { en: ["Med-surg", "Telemetry"], nl: ["Med-surg", "Telemetrie"] }
};

/* ===================== Translations ===================== */
window.I18N = {
  en: {
    "nav.about": "About", "nav.experience": "Experience", "nav.education": "Education",
    "nav.skills": "Skills", "nav.contact": "Contact",
    "cta.cv": "CV", "cta.contact": "Contact me", "cta.experience": "See my experience ›",
    "cta.email": "Send an email", "cta.cvLong": "View CV (PDF)",

    "hero.badge": "Registered nurse · Open to opportunities in Belgium",
    "hero.title": "Registered nurse (HBO5).",
    "hero.sub": "Patient-centred, precise care in care homes, hospitals and as a travel nurse in the United States.",
    "hero.tagTitle": "HBO5 Nursing", "hero.tagSub": "Diploma 2020 · Vesalius Institute",

    "stats.diploma": "HBO5 nursing diploma",
    "stats.placements": "clinical placements in hospitals, home care and care homes",
    "stats.countries": "nursing experience in Belgium and the United States",
    "stats.languages": "languages: Dutch, English, Tagalog",

    "about.eyebrow": "About",
    "about.title": "Care that is careful, kind and safe.",
    "about.text": "I am a qualified HBO5 nurse with experience in several residential care centres, placements across many hospital departments and travel nursing in the United States. I work patient-centred and precisely, with close attention to quality and safety. I enjoy working with colleagues and I am motivated to keep developing my nursing knowledge and skills in healthcare.",
    "approach.1t": "Observe", "approach.1d": "Careful clinical observation: noticing small changes in a patient before they become big ones.",
    "approach.2t": "Care", "approach.2d": "Nursing procedures, medication care and personal support, carried out precisely and safely.",
    "approach.3t": "Protect", "approach.3d": "Hygiene and infection prevention as a habit, for patients, residents and colleagues.",
    "approach.4t": "Report", "approach.4d": "Clear, accurate reporting so the next shift and the whole team know exactly where things stand.",

    "exp.eyebrow": "Experience", "exp.title": "Where I have cared for people.",
    "exp.us.role": "Travel Nurse", "exp.us.place": "United States",
    "exp.us.desc": "Temporary nursing assignments at healthcare facilities across the United States. Quickly adapting to new teams, protocols and patient populations while delivering safe, high-quality bedside care: patient assessment, medication administration, care planning and accurate documentation.",
    "exp.home.t": "Back home in Belgium", "exp.home.date": "Dec 2026 · Now",
    "exp.home.d": "After more than three years of travel nursing in the United States, I moved back to Belgium with my family in December 2026. I am now looking for new opportunities as a nurse in Belgium.",
    "exp.baby1.t": "Welcome, Julia", "exp.baby1.d": "Born February 2024 · six-month break to welcome my first baby",
    "exp.baby2.t": "Welcome, June", "exp.baby2.d": "Born August 2025 · six-month break to welcome my second baby",
    "exp.t2.date": "Jul – Dec 2026", "exp.t2.desc": "A new series of travel nursing assignments in the United States, before moving back to Belgium.",
    "exp.hh.date": "May – July 2026", "exp.hh.role": "Nurse · Residential care centre",
    "exp.hh.desc": "Nursing care, clinical observation, medication care and reporting.",
    "exp.tw.date": "April 2022 – August 2023", "exp.tw.role": "Nurse · Residential care centre",
    "exp.sj.date": "2020 · 5 months", "exp.sj.role": "Nurse · Residential care centre",
    "exp.flex.role": "Flexible nursing assignments",

    "plc.title": "Nursing placements",
    "plc.rad.k": "5 weeks · March – April 2019", "plc.rad.t": "Medical imaging · STV Deinze",
    "plc.rad.d": "Introduction to the radiology department and supporting patients in a diagnostic care setting.",
    "plc.hosp.k": "Hospital placements", "plc.hosp.t": "Hospitals in Deinze, Tielt and Ghent",
    "plc.hosp.1": "STV Deinze · D5 internal medicine (Dec 2019 – Jan 2020)",
    "plc.hosp.2": "STV Deinze · surgery (May – June 2019)",
    "plc.hosp.3": "Sint-Andries Hospital Tielt · geriatrics 1 (Sept – Oct 2018)",
    "plc.hosp.4": "Maria Middelares Ghent · ortho-geriatrics (March – April 2017)",
    "plc.hosp.5": "Sint-Camillus Psychiatric Hospital Ghent (Dec 2017 – Jan 2018)",
    "plc.care.k": "Other care placements · 2016–2019", "plc.care.t": "Home care and residential care",
    "plc.care.1": "Wit-Gele Kruis, Deinze region · home nursing (2 placements)",

    "edu.eyebrow": "Education", "edu.title": "Trained in Flanders.",
    "edu.1t": "HBO5 Nursing", "edu.1o": "Vesalius Institute, Deinze", "edu.1d": "Diploma obtained in January 2020.",
    "edu.2t": "Social and Technical Sciences", "edu.2o": "Leiepoort, Sint-Theresia campus",

    "skills.eyebrow": "Skills", "skills.title": "What I bring to a care team.",
    "skills.c1t": "Clinical care", "skills.c2t": "People", "skills.c3t": "Safety and quality", "skills.c4t": "Languages",
    "skills.t1": "Clinical observation", "skills.t2": "Nursing procedures", "skills.t3": "Medication care",
    "skills.t4": "Patient support", "skills.t5": "Teamwork", "skills.t6": "Adaptability",
    "skills.t7": "Hygiene and infection prevention", "skills.t8": "Reporting",
    "sk.tech": "Technical", "sk.people": "People", "sk.comp": "Computer", "sk.t1": "Vital signs and clinical observation", "sk.t2": "Medication preparation and administration (oral, SC, IM)", "sk.t3": "IV therapy and infusion care", "sk.t4": "Venipuncture and blood sampling", "sk.t5": "Wound care and pressure ulcer prevention", "sk.t6": "Urinary catheterisation", "sk.t7": "Blood glucose monitoring and insulin", "sk.t8": "Enteral tube feeding", "sk.t9": "Aseptic technique and infection prevention", "sk.t10": "Pain, fall and risk assessment", "sk.p1": "Patient and family support", "sk.p2": "Teamwork", "sk.p3": "Clear handover and reporting", "sk.p4": "Adaptability", "sk.c1": "Electronic patient records",
    "nav.game": "Game", "game.eyebrow": "Play", "game.title": "Can you handle a night shift?", "game.lead": "Patients call for help. Pick the right tool, then tap the patient who needs it. You have 45 seconds.", "game.score": "Score", "game.time": "Time", "game.best": "Best", "game.start": "Start shift", "game.again": "New shift", "g.med": "Medication", "g.iv": "IV drip", "g.wound": "Wound care", "g.vitals": "Vitals check", "g.room": "Room", "g.ready": "Choose a tool, then tap a patient who is calling.", "g.good": "Well done! +10", "g.fast": "Quick response! +15", "g.wrong": "Wrong tool, −5", "g.miss": "A patient waited too long, −5", "g.pick": "First choose a tool below.", "g.end": "Shift over! You scored {s} points.", "g.record": "New best score! 🎉", "g.r1": "Ready for a real shift.", "g.r2": "Great teamwork!", "g.r3": "Grace would be proud!",
    "lang.nl": "Dutch", "lang.en": "English",

    "contact.eyebrow": "Contact", "contact.title": "Looking for a dedicated nurse?",
    "contact.text": "I would be happy to hear from you.", "contact.loc": "Nijlen, Belgium",

    "_title": "Mary Grace Acebutse · Registered Nurse"
  },

  nl: {
    "nav.about": "Over mij", "nav.experience": "Ervaring", "nav.education": "Opleiding",
    "nav.skills": "Competenties", "nav.contact": "Contact",
    "cta.cv": "CV", "cta.contact": "Contacteer mij", "cta.experience": "Bekijk mijn ervaring ›",
    "cta.email": "Stuur een e-mail", "cta.cvLong": "Bekijk cv (pdf)",

    "hero.badge": "Verpleegkundige · Op zoek naar kansen in België",
    "hero.title": "Gediplomeerd HBO5-verpleegkundige.",
    "hero.sub": "Patiëntgerichte, nauwkeurige zorg in woonzorgcentra, ziekenhuizen en als travel nurse in de Verenigde Staten.",
    "hero.tagTitle": "HBO5 Verpleegkunde", "hero.tagSub": "Diploma 2020 · Vesaliusinstituut",

    "stats.diploma": "diploma HBO5 Verpleegkunde",
    "stats.placements": "stages in ziekenhuizen, thuisverpleging en woonzorgcentra",
    "stats.countries": "verpleegkundige ervaring in België en de Verenigde Staten",
    "stats.languages": "talen: Nederlands, Engels, Tagalog",

    "about.eyebrow": "Over mij",
    "about.title": "Zorg die nauwkeurig, warm en veilig is.",
    "about.text": "Ik ben een gediplomeerde HBO5-verpleegkundige met ervaring in verschillende woonzorgcentra, stages binnen diverse zorgafdelingen en als travel nurse in de Verenigde Staten. Ik werk patiëntgericht, nauwkeurig en met aandacht voor kwaliteit en veiligheid. Ik werk graag samen met collega's en ben gemotiveerd om mijn verpleegkundige kennis en vaardigheden verder te ontwikkelen binnen de gezondheidszorg.",
    "approach.1t": "Observeren", "approach.1d": "Zorgvuldige klinische observatie: kleine veranderingen bij een patiënt opmerken voor ze groot worden.",
    "approach.2t": "Verzorgen", "approach.2d": "Verpleegtechnische handelingen, medicatiezorg en persoonlijke begeleiding, nauwkeurig en veilig uitgevoerd.",
    "approach.3t": "Beschermen", "approach.3d": "Hygiëne en infectiepreventie als gewoonte, voor patiënten, bewoners en collega's.",
    "approach.4t": "Rapporteren", "approach.4d": "Duidelijke, correcte rapportage, zodat de volgende shift en het hele team precies weten waar ze staan.",

    "exp.eyebrow": "Werkervaring", "exp.title": "Waar ik voor mensen heb gezorgd.",
    "exp.us.role": "Travel nurse", "exp.us.place": "Verenigde Staten",
    "exp.us.desc": "Tijdelijke verpleegkundige opdrachten in zorginstellingen in de Verenigde Staten. Snel inwerken in nieuwe teams, protocollen en patiëntengroepen, met veilige en kwaliteitsvolle zorg aan het bed: observatie en inschatting van patiënten, medicatietoediening, zorgplanning en nauwkeurige rapportage.",
    "exp.home.t": "Terug thuis in België", "exp.home.date": "dec. 2026 · Nu",
    "exp.home.d": "Na meer dan drie jaar als travel nurse in de Verenigde Staten ben ik in december 2026 met mijn gezin teruggekeerd naar België. Ik ben nu op zoek naar nieuwe kansen als verpleegkundige in België.",
    "exp.baby1.t": "Welkom, Julia", "exp.baby1.d": "Geboren in februari 2024 · zes maanden pauze om mijn eerste kindje te verwelkomen",
    "exp.baby2.t": "Welkom, June", "exp.baby2.d": "Geboren in augustus 2025 · zes maanden pauze om mijn tweede kindje te verwelkomen",
    "exp.t2.date": "juli – dec. 2026", "exp.t2.desc": "Een nieuwe reeks opdrachten als travel nurse in de Verenigde Staten, voor de terugkeer naar België.",
    "exp.hh.date": "mei – juli 2026", "exp.hh.role": "Verpleegkundige · Woonzorgcentrum",
    "exp.hh.desc": "Verpleegkundige zorg, klinische observatie, medicatiezorg en rapportage.",
    "exp.tw.date": "april 2022 – augustus 2023", "exp.tw.role": "Verpleegkundige · Woonzorgcentrum",
    "exp.sj.date": "2020 · 5 maanden", "exp.sj.role": "Verpleegkundige · Woonzorgcentrum",
    "exp.flex.role": "Flexibele verpleegkundige opdrachten",

    "plc.title": "Stages verpleegkunde",
    "plc.rad.k": "5 weken · maart – april 2019", "plc.rad.t": "Medische beeldvorming · STV Deinze",
    "plc.rad.d": "Kennismaking met de afdeling radiologie en begeleiding van patiënten in een diagnostische zorgomgeving.",
    "plc.hosp.k": "Ziekenhuisstages", "plc.hosp.t": "Ziekenhuizen in Deinze, Tielt en Gent",
    "plc.hosp.1": "STV Deinze · D5 interne (dec. 2019 – jan. 2020)",
    "plc.hosp.2": "STV Deinze · heelkunde (mei – juni 2019)",
    "plc.hosp.3": "Sint-Andriesziekenhuis Tielt · geriatrie 1 (sept. – okt. 2018)",
    "plc.hosp.4": "Maria Middelares Gent · ortho-geriatrie (maart – april 2017)",
    "plc.hosp.5": "Psychiatrisch Ziekenhuis Sint-Camillus Gent (dec. 2017 – jan. 2018)",
    "plc.care.k": "Overige zorgstages · 2016–2019", "plc.care.t": "Thuisverpleging en residentiële zorg",
    "plc.care.1": "Wit-Gele Kruis regio Deinze · thuisverpleegkunde (2 stages)",

    "edu.eyebrow": "Opleiding", "edu.title": "Opgeleid in Vlaanderen.",
    "edu.1t": "HBO5 Verpleegkunde", "edu.1o": "Vesaliusinstituut, Deinze", "edu.1d": "Diploma behaald in januari 2020.",
    "edu.2t": "Sociale en technische wetenschappen", "edu.2o": "Leiepoort campus Sint-Theresia",

    "skills.eyebrow": "Competenties", "skills.title": "Wat ik meebreng naar een zorgteam.",
    "skills.c1t": "Klinische zorg", "skills.c2t": "Mensen", "skills.c3t": "Veiligheid en kwaliteit", "skills.c4t": "Talen",
    "skills.t1": "Klinische observatie", "skills.t2": "Verpleegtechnische handelingen", "skills.t3": "Medicatiezorg",
    "skills.t4": "Patiëntenbegeleiding", "skills.t5": "Teamwork", "skills.t6": "Flexibiliteit",
    "skills.t7": "Hygiëne en infectiepreventie", "skills.t8": "Rapportage",
    "sk.tech": "Verpleegtechnisch", "sk.people": "Sociaal", "sk.comp": "Computer", "sk.t1": "Parameters en klinische observatie", "sk.t2": "Medicatie klaarzetten en toedienen (oraal, SC, IM)", "sk.t3": "Infuustherapie en -zorg", "sk.t4": "Bloedafname (venapunctie)", "sk.t5": "Wondzorg en decubituspreventie", "sk.t6": "Blaassondage", "sk.t7": "Glycemiecontrole en insuline", "sk.t8": "Sondevoeding", "sk.t9": "Aseptisch werken en infectiepreventie", "sk.t10": "Pijn-, val- en risico-inschatting", "sk.p1": "Begeleiding van patiënt en familie", "sk.p2": "Teamwork", "sk.p3": "Duidelijke overdracht en rapportage", "sk.p4": "Flexibiliteit", "sk.c1": "Elektronisch patiëntendossier",
    "nav.game": "Spel", "game.eyebrow": "Speel", "game.title": "Kan jij een nachtdienst aan?", "game.lead": "Patiënten bellen om hulp. Kies het juiste hulpmiddel en tik dan op de patiënt die het nodig heeft. Je hebt 45 seconden.", "game.score": "Score", "game.time": "Tijd", "game.best": "Record", "game.start": "Start dienst", "game.again": "Nieuwe dienst", "g.med": "Medicatie", "g.iv": "Infuus", "g.wound": "Wondzorg", "g.vitals": "Parameters", "g.room": "Kamer", "g.ready": "Kies een hulpmiddel en tik op een patiënt die belt.", "g.good": "Goed zo! +10", "g.fast": "Snel gereageerd! +15", "g.wrong": "Verkeerd hulpmiddel, −5", "g.miss": "Een patiënt wachtte te lang, −5", "g.pick": "Kies eerst een hulpmiddel hieronder.", "g.end": "Dienst voorbij! Je scoorde {s} punten.", "g.record": "Nieuw record! 🎉", "g.r1": "Klaar voor een echte dienst.", "g.r2": "Mooi teamwerk!", "g.r3": "Grace zou trots zijn!",
    "lang.nl": "Nederlands", "lang.en": "Engels",

    "contact.eyebrow": "Contact", "contact.title": "Op zoek naar een toegewijde verpleegkundige?",
    "contact.text": "Ik hoor graag van u.", "contact.loc": "Nijlen, België",

    "_title": "Mary Grace Acebutse · Verpleegkundige"
  }
};

/* ===================== Language switching ===================== */
function pick(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value[lang] ?? value.en;
  return value;
}

function renderUS(lang) {
  const dates = pick(US_DETAILS.dates, lang) || "";
  const fac = pick(US_DETAILS.facilities, lang) || "";
  const specs = pick(US_DETAILS.specialties, lang) || [];
  const d = document.querySelector('[data-us="dates"]');
  const f = document.querySelector('[data-us="facilities"]');
  const s = document.querySelector('[data-us="specialties"]');
  if (d) d.textContent = dates;
  if (f) f.textContent = fac;
  if (s) {
    s.innerHTML = "";
    specs.forEach(t => { const el = document.createElement("span"); el.textContent = t; s.appendChild(el); });
  }
}

function setLang(lang) {
  if (!I18N[lang]) lang = "en";
  const dict = window.I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.title = dict._title;
  document.querySelectorAll(".lang-toggle button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderUS(lang);
  document.querySelectorAll("[data-cv]").forEach(a =>
    a.setAttribute("href", `assets/CV_Mary_Grace_Acebutse_${lang.toUpperCase()}.pdf`));
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}

function initialLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && I18N[q]) return q;
  try { const s = localStorage.getItem("lang"); if (s && I18N[s]) return s; } catch (e) {}
  return (navigator.language || "en").toLowerCase().startsWith("nl") ? "nl" : "en";
}

document.querySelectorAll(".lang-toggle button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(initialLang());

/* ===================== Small extras ===================== */
document.getElementById("year").textContent = new Date().getFullYear();

const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

// Highlight current section in the desktop nav
const links = [...document.querySelectorAll(".nav-links a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = -1;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === current));
}, { passive: true });
