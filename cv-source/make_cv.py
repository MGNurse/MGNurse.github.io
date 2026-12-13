import base64, sys
photo = base64.b64encode(open('/mnt/project-files/grace-site/assets/grace.jpg','rb').read()).decode()
T = {
 'en': dict(
  title='Registered Nurse (HBO5)', loc='Nijlen, Belgium',
  profile_h='Profile',
  profile='Qualified HBO5 nurse with experience in residential care centres in Belgium, more than three years as a travel nurse in the United States, and placements across many hospital departments. I work patient-centred and precisely, with close attention to quality and safety. Back in Belgium since December 2026 and looking for new opportunities as a nurse.',
  exp_h='Experience',
  exp=[
   ('Travel Nurse, United States','Travel nursing assignments','Jul – Dec 2026',None,None),
   ('WZC Heilig Hart, Nijlen','Nurse · Residential care centre','May – Jul 2026','Nursing care, clinical observation, medication care and reporting.',None),
   ('Travel Nurse, United States','JuliaSpace LLC · Self-employed','Aug 2023 – May 2026','Temporary assignments at US healthcare facilities: patient assessment, medication administration, care planning and documentation, adapting quickly to new teams and protocols.',
     ['Aug 2025 · Six-month maternity break (birth of June)','Feb 2024 · Six-month maternity break (birth of Julia)']),
   ('Huize Ter Walle, Menen','Nurse · Residential care centre','Apr 2022 – Aug 2023',None,None),
   ('Huize Sint-Jozef, Ieper','Nurse · Residential care centre','2020 · 5 months',None,None),
   ('Medical Express & X-Care','Flexible nursing assignments','',None,None),
  ],
  plc_h='Nursing placements',
  plc=[
   ('Medical imaging · STV Deinze','Mar – Apr 2019 · 5 weeks'),
   ('Internal medicine D5 · STV Deinze','Dec 2019 – Jan 2020'),
   ('Surgery · STV Deinze','May – Jun 2019'),
   ('Geriatrics 1 · Sint-Andries Hospital Tielt','Sep – Oct 2018'),
   ('Psychiatry · Sint-Camillus Ghent','Dec 2017 – Jan 2018'),
   ('Ortho-geriatrics · Maria Middelares Ghent','Mar – Apr 2017'),
  ],
  plc_other='Other care placements (2016–2019): Wit-Gele Kruis Deinze region (home nursing, 2 placements), DVC Heilig Hart Bachte-Maria-Leerne, Armonea Ter Venne, WZC Leiehome, WZC Zonnebloem.',
  edu_h='Education',
  edu=[('HBO5 Nursing','Vesalius Institute, Deinze','2016 – 2020','Diploma obtained January 2020'),
       ('Social and Technical Sciences','Leiepoort, Sint-Theresia campus','2013 – 2016',None)],
  contact_h='Contact', skills_h='Skills', lang_h='Languages',
  skills={'Technical':['Vital signs and clinical observation','Medication preparation and administration (oral, SC, IM)','IV therapy and infusion care','Venipuncture and blood sampling','Wound care and pressure ulcer prevention','Urinary catheterisation','Blood glucose monitoring and insulin','Enteral tube feeding','Aseptic technique and infection prevention','Pain, fall and risk assessment'],
   'People':['Patient and family support','Teamwork','Clear handover and reporting','Adaptability'],
   'Computer':['Electronic patient records','Word, Excel, PowerPoint']},
  langs=[('Dutch',''),('English',''),('Tagalog','')],
 ),
 'nl': dict(
  title='HBO5-verpleegkundige', loc='Nijlen, België',
  profile_h='Profiel',
  profile='Gediplomeerd HBO5-verpleegkundige met ervaring in woonzorgcentra in België, meer dan drie jaar als travel nurse in de Verenigde Staten en stages binnen diverse ziekenhuisafdelingen. Ik werk patiëntgericht, nauwkeurig en met aandacht voor kwaliteit en veiligheid. Sinds december 2026 terug in België en op zoek naar nieuwe kansen als verpleegkundige.',
  exp_h='Werkervaring',
  exp=[
   ('Travel nurse, Verenigde Staten','Opdrachten als travel nurse','juli – dec. 2026',None,None),
   ('WZC Heilig Hart, Nijlen','Verpleegkundige · Woonzorgcentrum','mei – juli 2026','Verpleegkundige zorg, klinische observatie, medicatiezorg en rapportage.',None),
   ('Travel nurse, Verenigde Staten','JuliaSpace LLC · Zelfstandige','aug. 2023 – mei 2026','Tijdelijke opdrachten in Amerikaanse zorginstellingen: observatie en inschatting van patiënten, medicatietoediening, zorgplanning en rapportage, met snelle aanpassing aan nieuwe teams en protocollen.',
     ['aug. 2025 · Zes maanden zwangerschapsverlof (geboorte van June)','feb. 2024 · Zes maanden zwangerschapsverlof (geboorte van Julia)']),
   ('Huize Ter Walle, Menen','Verpleegkundige · Woonzorgcentrum','april 2022 – aug. 2023',None,None),
   ('Huize Sint-Jozef, Ieper','Verpleegkundige · Woonzorgcentrum','2020 · 5 maanden',None,None),
   ('Medical Express en X-Care','Flexibele verpleegkundige opdrachten','',None,None),
  ],
  plc_h='Stages verpleegkunde',
  plc=[
   ('Medische beeldvorming · STV Deinze','maart – april 2019 · 5 weken'),
   ('D5 interne · STV Deinze','dec. 2019 – jan. 2020'),
   ('Heelkunde · STV Deinze','mei – juni 2019'),
   ('Geriatrie 1 · Sint-Andriesziekenhuis Tielt','sept. – okt. 2018'),
   ('Psychiatrie · PZ Sint-Camillus Gent','dec. 2017 – jan. 2018'),
   ('Ortho-geriatrie · Maria Middelares Gent','maart – april 2017'),
  ],
  plc_other='Overige zorgstages (2016–2019): Wit-Gele Kruis regio Deinze (thuisverpleegkunde, 2 stages), DVC Heilig Hart Bachte-Maria-Leerne, Armonea Ter Venne, WZC Leiehome, WZC Zonnebloem.',
  edu_h='Opleiding',
  edu=[('HBO5 Verpleegkunde','Vesaliusinstituut, Deinze','2016 – 2020','Diploma behaald in januari 2020'),
       ('Sociale en technische wetenschappen','Leiepoort campus Sint-Theresia','2013 – 2016',None)],
  contact_h='Contact', skills_h='Competenties', lang_h='Talen',
  skills={'Verpleegtechnisch':['Parameters en klinische observatie','Medicatie klaarzetten en toedienen (oraal, SC, IM)','Infuustherapie en -zorg','Bloedafname (venapunctie)','Wondzorg en decubituspreventie','Blaassondage','Glycemiecontrole en insuline','Sondevoeding','Aseptisch werken en infectiepreventie','Pijn-, val- en risico-inschatting'],
   'Sociaal':['Begeleiding van patiënt en familie','Teamwork','Duidelijke overdracht en rapportage','Flexibiliteit'],
   'Computer':['Elektronisch patiëntendossier','Word, Excel, PowerPoint']},
  langs=[('Nederlands',''),('Engels',''),('Tagalog','')],
 )}
heart='<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg>'
for lang,d in T.items():
    exp=''.join(f'''<div class="job"><div class="jh"><b>{a}</b>{f'<span>{dt}</span>' if dt else ''}</div><div class="org">{o}</div>{f'<p>{desc}</p>' if desc else ''}{''.join(f'<div class="baby">{heart}{x}</div>' for x in (b or []))}</div>''' for a,o,dt,desc,b in d['exp'])
    plc=''.join(f'<div class="pl"><span>{a}</span><em>{b}</em></div>' for a,b in d['plc'])
    edu=''.join(f'''<div class="job"><div class="jh"><b>{a}</b><span>{dt}</span></div><div class="org">{o}</div>{f'<p>{x}</p>' if x else ''}</div>''' for a,o,dt,x in d['edu'])
    skills=''.join(f'<h4>{k}</h4><ul class="sk">'+''.join(f'<li>{x}</li>' for x in v)+'</ul>' for k,v in d['skills'].items())
    langs=''.join(f'<div class="lg"><b>{a}</b><span>{b}</span></div>' for a,b in d['langs'])
    html=f'''<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page{{size:A4;margin:0}}*{{box-sizing:border-box}}
body{{margin:0;font-family:"Plus Jakarta Sans",sans-serif;color:#13203a;font-size:8.9pt;line-height:1.38;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.page{{width:210mm;height:297mm;display:grid;grid-template-columns:66mm 1fr;overflow:hidden}}
aside{{background:#eef3fb;padding:11mm 7mm 8mm;border-right:1px solid #d8e4f4}}
.ph{{width:40mm;height:47mm;border-radius:6mm;object-fit:cover;display:block;margin:0 auto 4mm;border:3px solid #fff;box-shadow:0 6px 18px -8px rgba(20,35,70,.4)}}
aside h3{{font-size:9pt;color:#2f6fd1;margin:4.5mm 0 1.5mm;letter-spacing:.02em}}
.ci{{margin-bottom:1.6mm;font-size:8.8pt;word-break:break-word}}.ci small{{display:block;color:#5b6578;font-size:7.6pt}}
.tags span{{display:inline-block;background:#fff;border:1px solid #d3e2f7;border-radius:99px;padding:1mm 2.6mm;margin:0 1.2mm 1.4mm 0;font-size:8pt;font-weight:600;color:#1f4f9e}}
aside h4{{font-size:8.2pt;margin:2.6mm 0 1.2mm;color:#13203a}}.sk{{list-style:none;margin:0;padding:0}}.sk li{{position:relative;padding-left:3.2mm;margin-bottom:.9mm;font-size:8.1pt;line-height:1.3;color:#3a4558}}.sk li::before{{content:"";position:absolute;left:0;top:1.5mm;width:1.4mm;height:1.4mm;border-radius:50%;background:#2f6fd1}}.lg{{display:flex;justify-content:space-between;margin-bottom:1.4mm;font-size:8.8pt}}.lg span{{color:#5b6578}}
main{{padding:11mm 12mm 6mm 11mm}}
h1{{font-size:27pt;line-height:1.02;letter-spacing:-.03em;margin:0;font-weight:800}}h1 i{{font-style:normal;color:#2f6fd1}}
.sub{{font-size:11.5pt;font-weight:700;color:#1f4f9e;margin:2.5mm 0 5mm}}
.ecg{{width:100%;height:7mm;margin:-2mm 0 0}}.ecg path{{fill:none;stroke:#2f6fd1;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}}
h2{{font-size:10.5pt;margin:3.8mm 0 2mm;display:flex;align-items:center;gap:3mm}}h2::after{{content:"";flex:1;height:1px;background:#d8e4f4}}
.lead{{margin:0;color:#3a4558}}
.job{{margin-bottom:2.3mm;padding-left:4mm;border-left:2px solid #d3e2f7}}
.jh{{display:flex;justify-content:space-between;gap:3mm;align-items:baseline}}.jh b{{font-size:10pt}}.jh span{{font-size:8pt;font-weight:700;color:#1f4f9e;background:#e7f0fc;border-radius:99px;padding:.4mm 2.4mm;white-space:nowrap}}
.org{{color:#5b6578;font-weight:600;font-size:8.8pt}}.job p{{margin:1mm 0 0;color:#3a4558;font-size:9pt}}
.baby{{display:flex;align-items:center;gap:2mm;margin-top:1mm;background:#fff1f4;border:1px solid #f7d9e1;border-radius:99px;padding:.8mm 3mm;font-size:8.3pt;color:#9b2c4a;font-weight:600;width:fit-content}}
.baby svg{{width:3.4mm;height:3.4mm;fill:#e8506b}}
.pls{{display:grid;grid-template-columns:1fr 1fr;column-gap:6mm}}.pl{{display:flex;flex-direction:column;gap:0;font-size:8.8pt;padding:.6mm 0;border-bottom:1px dashed #e3e9f2}}.pl em{{font-style:normal;color:#5b6578;white-space:nowrap}}
.other{{font-size:8.3pt;color:#5b6578;margin:1.8mm 0 0}}
</style></head><body><div class="page">
<aside><img class="ph" src="data:image/jpeg;base64,{photo}">
<h3>{d['contact_h']}</h3>
<div class="ci">m.acebutse@gmail.com</div><div class="ci">+32 487 76 36 15</div><div class="ci">{d['loc']}</div>
<h3>{d['skills_h']}</h3>{skills}
<h3>{d['lang_h']}</h3>{langs}
</aside>
<main><h1>Mary Grace<br><i>Acebutse</i></h1><div class="sub">{d['title']}</div>
<svg class="ecg" viewBox="0 0 600 40" preserveAspectRatio="none"><path d="M0 20 H200 l8 -6 l7 6 H240 l6 10 l9 -28 l9 32 l7 -14 H320 l9 -5 l8 5 H600"/></svg>
<h2>{d['profile_h']}</h2><p class="lead">{d['profile']}</p>
<h2>{d['exp_h']}</h2>{exp}
<h2>{d['edu_h']}</h2>{edu}
<h2>{d['plc_h']}</h2><div class="pls">{plc}</div><p class="other">{d['plc_other']}</p>
</main></div></body></html>'''
    open(f'/tmp/cvgen/cv_{lang}.html','w').write(html)
