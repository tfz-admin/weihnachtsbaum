{
const FORM_URL = 'https://forms.gle/FK7N6pbpVsNDqpNTA'; // Link zum Google-Formular, sobald es steht
const PREVIEW = false; // Hinweis auf Beispielwünsche, vor dem Start auf false
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const KINDS = {
  gross:    {label:'Public Events', col:'#ff5a76', r:15},
  insights: {label:'tfz Cluster Insights', col:'#fff4e0', r:8},
  breakfast:{label:'tfz Network Breakfast', col:'#ffcf9e', r:8},
  mitglied: {label:'Neue Mitglieder und Partner', col:'#ffb8c8', r:8},
  mensch:   {label:"tfz'ler", col:'#a8c6ff', r:9},
  sponsor:  {label:'Sponsoren & Unterstützer', col:'#e9edff', r:11},
  wunsch:   {label:'Wünsche für 2027', col:'#ffd27a', r:9}
};
const MONATE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const dat = iso => { const [y,m,d] = iso.split('-').map(Number); return `${d}. ${MONATE[m-1]} ${y}`; };
const A = 'https://tfz.ch/de/artikel/';

// [Format, Thema, Datum, Artikel, Foto]
const EVENTS = [
  ['tfz ICT Cluster Insights','Deep Tech aus Zug: Wie KI endlich produktionsreife Software baut','2026-03-24','','e-deeptech'],
  ['tfz ICT Cluster Insights','KI und Cybersicherheit: Können wir mit den Angreifern Schritt halten?','2026-06-30','tfzictclusterinsightsq226?id=50149'],
  ['tfz ICT Cluster Insights','KI kann. Unternehmen nicht. Wie Menschen und KI-Agenten in Zukunft zusammenarbeiten werden','2026-10-01'],
  ['tfz ICT Cluster Insights','Physical AI: Von Daten zu Pfoten','2026-11-25'],
  ['tfz Medical Cluster Insights','«Kalt vernebelt, warm geprüft: H₂O₂ in der Aufbereitung»','2026-03-19','','e-h2o2'],
  ['tfz Medical Cluster Insights','Vom Datenschatz zum Zielpreis: Wertorientiertes Pricing in der Medtech-Supply-Chain','2026-06-23','tfzmedicalclusterinsightsq226?id=50044','e-pricing'],
  ['tfz Medical Cluster Insights','Die Zukunft der Medizinrobotik: vom OP-Saal bis in den Mikrokosmos','2026-09-24','tfzmedicalclusterinsightsq326?id=51757','e-medrobotik'],
  ['tfz Medical Cluster Insights','Wachsen statt abwarten: Warum KI nur so gut ist wie Deine Daten','2026-11-24','nov26-tfznews-medicalclusterinsights?id=52969','e-wachsen'],
  ['tfz Pharma Cluster Insights','Zusammenarbeit der Kantone mit Blick auf die künftige Gesundheitsversorgung','2026-03-12','','e-kantone'],
  ['tfz Pharma Cluster Insights','Die neue Realität der Pharma-Produktion: Mit Agilität und Smart Manufacturing in die Zukunft','2026-06-25','tfzpharmaclusterinsightsq226?id=50090','e-pharmaprod'],
  ['tfz Pharma Cluster Insights','Regional-HQ Zug: Wofür braucht es uns in fünf Jahren noch?','2026-11-18','nov26-tfznews-tfzpharmaclusterinsights?id=52757','e-regionalhq'],
  ['tfz Product & System Cluster Insights','Humanoide in der Produktion: Revolution oder Hype?','2026-03-05','','e-humanoide'],
  ['tfz Product & System Cluster Insights','Effizient und nachhaltig entwickeln: von der Idee bis zum Material','2026-06-16','tfzpsclusterinsightsq226?id=49875','e-effizient'],
  ['tfz Product & System Cluster Insights','Digitaler und automatisierter Materialfluss in der Produktion: Wie weit ist die Praxis wirklich?','2026-09-22','','e-materialfluss'],
  ['tfz Network Breakfast','Eigenverantwortung leben: zwischen Führung, Freiheit und digitalen «Kollegen»','2026-03-06','','e-eigenverantwortung'],
  ['tfz Network Breakfast','Bildung und Innovation: Erfolgsfaktoren für unseren Wirtschaftsraum','2026-04-10','','e-bildung'],
  ['tfz Network Breakfast','Quantum-Safe Cryptography: What You Need to Know and Do Today','2026-05-08','','e-quantum'],
  ['tfz Network Breakfast','Inspiration als Produktivitätsfaktor: Wie Du ein inspirierendes Arbeitsumfeld schaffst','2026-06-12','tfznetworkbreakfastjun26?id=49745','e-inspiration'],
  ['tfz Network Breakfast','Deine Daten arbeiten gerade. Aber vielleicht nicht nur für Dich.','2026-09-04','tfznetworkbreakfast_sep26?id=51550','e-daten'],
  ['tfz Network Breakfast','Klingt gut. Hält es auch, was es verspricht? Zwischen Buzzwords und echter Substanz.','2026-10-02','','e-klingtgut'],
  ['tfz Network Breakfast','Was bin ich noch wert, wenn die Maschine das kann?','2026-11-06','nov26-tfznews-tfznetworkbreakfast?id=52386','e-nb-nov'],
  ['tfz Network Breakfast','Marktausblick 2027 mit der Zuger Kantonalbank','2026-12-04']
];
// [Name, Kategorie, Artikel, Logo]
const MEM = [
  ['Coditive AG','Aktives Mitglied','tfzmitglied_coditive_jun26?id=49988','m-coditive.png'],
  ['Ongoing GmbH','Aktives Mitglied','','m-ongoing.svg'],
  ['Sanofi','Aktives Mitglied','oct26-tfznews-welcomesanofi?id=52222','m-sanofi.png'],
  ['Stemline','Aktives Mitglied','','m-stemline.png'],
  ['HSLU Technik & Architektur','Hochschulmitglied','','m-hslu.png'],
  ['Altorfer Engineering','Associate','nov26-tfznews-welcomealtorferengineering?id=52354','s-altorfer.png'],
  ['Sharp DX','Associate','newmember_sharp_sep26?id=51541','m-sharp.png'],
  ['Saphirion AG','Pre-Selected','newmember_saphirion_oct26?id=51885','m-saphirion.png'],
  ['Brandt.Codes','Pre-Selected','oct26-tfznews-welcomebrandtcodes?id=52099','m-brandt.png'],
  ['botts.ai','Pre-Selected','dec26-tfznews-welcomebotts.ai?id=53071','m-botts.png'],
  ['Fashion Genius','Pre-Selected','nov26_tfznews_welcomefashiongenius?id=52355','m-fashiongenius.png'],
  ['SymBio Vault','Pre-Selected','newmember_symbiovault_jul26?id=50727','m-symbiovault.png'],
  ['Voicy','Pre-Selected','','m-voicy.png'],
  ['Wealthior Group','Pre-Selected','','m-wealthior.png'],
  ['Coorpix','Start-Up','','m-coorpix.png'],
  ['Zug Alliance','Netzwerkpartner','https://zug-alliance.ch/','m-zugalliance.png'],
  ['VzDI, Verein zur Dekarbonisierung der Industrie','Netzwerkpartner','https://www.vzdi.ch/','m-vzdi.png'],
  ['Handelskammer Schweiz-Österreich-Liechtenstein','Netzwerkpartner','https://www.hk-schweiz.at/','m-hk-ch-at-li.png'],
  ['Handelskammer Finnland-Schweiz','Netzwerkpartner','https://handelskammer-fin.ch/','m-hk-fi-ch.png'],
  ['Hightech Zentrum Aargau','Netzwerkpartner','https://hightechzentrum.ch/','m-hightech.png'],
  ['Smart-Up HSLU','Netzwerkpartner','https://www.hslu.ch/de-ch/hochschule-luzern/campus/smart-up/','m-smartup.png'],
  ['Schwyz Next','Netzwerkpartner','https://schwyz-next.ch/','m-schwyznext.png']
];
// [Name, Firma, Zugang/Abgang, Funktion, Text, Link, Foto]
const PEOPLE = [
  ['Saskia Knoll','tfz Team','neu','Event- und Officemanagerin','Schön, dass Du da bist! Herzlich willkommen im tfz-Team. Wir freuen uns auf viele gemeinsame Events mit Dir.','','p-saskia'],
  ['Patrizia von Hettlingen','tfz Team','danke','Event- und Officemanagerin','Neun Jahre lang hast Du das tfz mit viel Herzblut mitgeprägt und unzählige Events möglich gemacht. Vielen Dank für Deinen grossartigen Einsatz und alles Gute für Deinen neuen Weg!','','patrizia'],
  ['Thomas Meier','InfoGuard','neu','Vorstandsmitglied','Herzlich willkommen im Vorstand! Danke, dass Du Deine Erfahrung ins tfz einbringst.',A+'tfzneuevorstandsmitglieder26?id=49914','p-thomas'],
  ['Beat Vanza','Siemens Smart Infrastructure','neu','Vorstandsmitglied','Herzlich willkommen im Vorstand! Danke, dass Du Deine Erfahrung ins tfz einbringst.',A+'tfzneuevorstandsmitglieder26?id=49914','p-beat'],
  ['Cornelia Gnädinger','Sanofi','neu','Clustermanagerin Pharma','Herzlich willkommen im Clustermanagement! Danke, dass Du das Pharma Cluster mitgestaltest.',A+'tfznews-neuecoclustermanagerinpharma?id=51980','p-cornelia'],
  ['Christian Keller','SHL Medical','neu','Clustermanager Medical','Herzlich willkommen im Clustermanagement! Danke, dass Du das Medical Cluster mitgestaltest.',A+'nov26-tfznews-neuerclustermanagermedical?id=52971','p-christian'],
  ['Anita Schnyder','Vertex Pharmaceuticals','danke','Clustermanagerin Pharma','Vielen Dank für Deinen sehr geschätzten Einsatz im Clustermanagement des Pharma Clusters. Du hast das tfz mit Deinem Engagement bereichert. Alles Gute!',A+'co_managerin_pharma?id=48495','p-anita-v2'],
  ['Sarah Käch','Bristol Myers Squibb','danke','Clustermanagerin Pharma','Vielen Dank für Deinen sehr geschätzten Einsatz im Clustermanagement des Pharma Clusters. Du hast das tfz mit Deinem Engagement bereichert. Alles Gute!',A+'tfznews-neuecoclustermanagerinpharma?id=51980','p-sarah'],
  ['Hilmar Ehlert','','danke','Clustermanager Medical','Vielen Dank für Deinen sehr geschätzten Einsatz im Clustermanagement des Medical Clusters. Du hast das tfz mit Deinem Engagement bereichert. Alles Gute!','https://www.linkedin.com/feed/update/urn:li:activity:7532103485404749840','p-hilmar'],
  ['Rico Jäggi','Siemens Smart Infrastructure','danke','Vorstandsmitglied','Vielen Dank für Deinen sehr geschätzten Einsatz im Vorstand des tfz. Du hast das tfz mit Deinem Engagement bereichert. Alles Gute!','','p-rico'],
  ['Peter Kammüller','Bossard','danke','Vorstandsmitglied','Vielen Dank für Deinen sehr geschätzten Einsatz im Vorstand des tfz. Du hast das tfz mit Deinem Engagement bereichert. Alles Gute!','','p-peter']
];
const SPONSORS = [
  {"t": "Zuger Kantonalbank", "img": "s-zugerkb.png", "d": "tfz Enabler", "txt": "Als tfz Enabler macht die Zuger Kantonalbank vieles erst möglich. Danke für Euer Vertrauen und die starke Partnerschaft.", "link": "https://www.zugerkb.ch/"},
  {"t": "Jörg Lienert AG", "img": "s-lienert.png", "d": "tfz Developer", "txt": "Danke, dass Ihr als tfz Developer die Weiterentwicklung des tfz begleitet und unterstützt.", "link": "https://joerg-lienert.ch/"},
  {"t": "CSEM", "img": "s-csem.png", "d": "tfz Technologiepartner", "txt": "Danke für Eure Expertise und die Begeisterung für Technologie, die Ihr als Technologiepartner ins Netzwerk tragt.", "link": "https://www.csem.ch/en/"},
  {"t": "Hegglin Group AG", "img": "s-hegglin.png", "d": "Ressourcensponsor", "txt": "Danke für Eure Unterstützung mit Ressourcen, die im Hintergrund vieles möglich macht.", "link": "https://hegglingroup.ch/de"},
  {"t": "ConSol", "img": "s-consol.png", "d": "Ressourcensponsor", "txt": "Danke für Eure Unterstützung, unter anderem für die Geschenke an unsere Referentinnen und Referenten.", "link": "https://consol.ch/"},
  {"t": "Siemens Schweiz AG", "img": "s-siemens.png", "d": "Eventsponsor", "txt": "Danke für die Gastfreundschaft im ICC beim Zuger Innovationstag und Eure Unterstützung als Eventsponsor.", "link": "https://www.siemens.com/de-ch/"},
  {"t": "Gemeinde Steinhausen", "img": "s-steinhausen.png", "d": "Eventsponsor", "txt": "Danke für die Unterstützung des Zuger JungUnternehmerpreises, der 2026 im Gemeindesaal Steinhausen über 300 Gäste begeistert hat.", "link": "https://www.zg.ch/behoerden/gemeinden/steinhausen"},
  {"t": "Gemeinde Cham", "img": "s-cham.png", "d": "Eventsponsor", "txt": "Danke für Eure Unterstützung als Eventsponsor. Ohne Euch wären unsere Events nicht in dieser Form möglich.", "link": "https://www.cham.ch/"},
  {"t": "WWZ AG", "img": "s-wwz.png", "d": "Eventsponsor", "txt": "Danke, dass Ihr 2026 an unserer Seite wart und unsere Events mitgetragen habt.", "link": "https://www.wwz.ch/de/"},
  {"t": "BusinessPark Zug", "img": "s-businesspark.png", "d": "Eventsponsor", "txt": "Danke für Euer Engagement als Eventsponsor und dafür, dass Ihr Begegnungen im Netzwerk möglich macht.", "link": "https://businessparkzug.ch/"},
  {"t": "Kanton Zug", "img": "s-kantonzug.png", "d": "Unterstützer", "txt": "Danke für die Unterstützung, die dem Wissens- und Technologietransfer im Kanton Rückenwind gibt.", "link": "https://zg.ch/de"},
  {"t": "ITZ Innovationstransfer Zentralschweiz", "img": "s-itz.png", "d": "Eventsponsor und neuer Netzwerkpartner", "txt": "Danke, dass Ihr 2026 an unserer Seite wart und unsere Events mitgetragen habt.", "link": "https://www.itz.ch/"},
  {"t": "Stadt Zug", "img": "s-stadtzug.png", "d": "Eventsponsor", "txt": "Danke für Eure Unterstützung als Eventsponsor. Ohne Euch wären unsere Events nicht in dieser Form möglich.", "link": "https://stadtzug.ch/de"},
  {"t": "Interpharma", "img": "s-interpharma.png", "d": "Eventpartner", "txt": "Danke für die Zusammenarbeit als Eventpartner und den gemeinsamen Einsatz für den Life-Science-Standort Schweiz.", "link": "https://www.interpharma.ch/"},
  {"t": "Altorfer Engineering", "img": "s-altorfer.png", "d": "Eventsponsor", "txt": "Neu im tfz und gleich als Eventsponsor dabei: Danke für Euer Engagement!", "link": "https://aengineering.ch/"},
  {"t": "Gemeinde Risch", "img": "s-risch.png", "d": "Eventsponsor", "txt": "Danke für Euer Engagement als Eventsponsor und dafür, dass Ihr Begegnungen im Netzwerk möglich macht.", "link": "https://onlineschalter.rischrotkreuz.ch/willkommen"},
  {"t": "Digital & AI Community", "img": "s-digitalai.png", "d": "Eventsponsor und neuer Netzwerkpartner", "txt": "Danke für Eure Unterstützung als Eventsponsor. Ohne Euch wären unsere Events nicht in dieser Form möglich.", "link": "https://www.ai-community.ch/"}
];

const BASE = [
  {k:'gross', t:'tfz Start-Up Insights 2026', d:'28. Januar 2026 · Fokus Robotik', txt:'Internationale Start-ups trafen auf etablierte Expertinnen und Experten und Gäste aus der Region, um den Technologietransfer aktiv voranzutreiben.', img:'sui-robotik', link:A+'start-up2026?id=48279'},
  {k:'gross', t:'Zuger JungUnternehmerpreis 2026', d:'31. März 2026 · Gemeindesaal Steinhausen', txt:'Über 300 Gäste machten den Abend zum Rekord und feierten acht mutige Start-ups. Gewonnen hat 3D Nexum.', img:'jup-sieger', link:A+'zugerjup2026?id=48673'},
  {k:'gross', t:'tfz Innovation Inside Pharma', d:'3. September 2026', txt:'«Life-Science Standort Schweiz: Exzellenz sichern oder Erosion zulassen?» Ein ungeschönter Blick auf globale Bedrohungen und auf das grosse Potenzial heimischer Innovationen.', img:'iip', link:A+'tfzinnovationinsidepharma26?id=51544'},
  {k:'gross', t:'Zuger Innovationstag 2026', d:'15. September 2026 · ICC von Siemens · ausverkauft', txt:'«Predictive World: the Impact». KI, die Ernten steuert, Bauteile, die vor ihrem eigenen Ausfall warnen, und Sprachmodelle mit überraschender emotionaler Intelligenz.', img:'zit-vr', link:A+'zugerinnovationstag2026?id=51688'},
  ...EVENTS.map(([f,t,iso,l,img]) => ({k: f==='tfz Network Breakfast' ? 'breakfast' : 'insights', t, d:f+' · '+dat(iso), img, link: l ? (/^https:/.test(l) ? l : A+l) : ''})),
  ...MEM.map(([t,c,l,img]) => ({k:'mitglied', t, d:(c==='Netzwerkpartner' ? 'Neuer Netzwerkpartner 2026' : 'Neues Mitglied 2026 · '+c), txt: c==='Netzwerkpartner' ? 'Schön, dass wir zusammenarbeiten!' : 'Herzlich willkommen im tfz!', img, logo:true, link: l ? (/^https:/.test(l) ? l : A+l) : ''})),
  ...PEOPLE.map(([t,f,z,fn,txt,link,img]) => ({k:'mensch', t, d:(z==='neu'?'Willkommen · ':'Abschied · ')+fn+(f?', '+f:''), txt, link, img})),
  ...SPONSORS.map(p => ({k:'sponsor', logo:true, ...p}))
];

const GAL = [
  ['sui-robotik','tfz Start-Up Insights','Robotik zum Anfassen, 28. Januar'],
  ['sui-buehne','tfz Start-Up Insights','Start-up-Pitch auf der Bühne'],
  ['jup-pitch','Zuger JungUnternehmerpreis','Pitch vor über 300 Gästen, 31. März'],
  ['jup-sieger','Zuger JungUnternehmerpreis','Die drei Erstplatzierten, Sieger 3D Nexum'],
  ['iip','tfz Innovation Inside Pharma','Life-Science Standort Schweiz, 3. September'],
  ['pharma-insights','Pharma Cluster Insights','Austausch nach dem Input'],
  ['kulissen-dreh','Hinter den Kulissen','Videodreh für den Zuger Innovationstag'],
  ['kulissen-team','Hinter den Kulissen','Vorbereitungen für den Zuger Innovationstag'],
  ['zit-saal','Zuger Innovationstag','Komplett ausverkauft, 15. September'],
  ['zit-referat','Zuger Innovationstag','«Alles fliesst»'],
  ['zit-vr','Zuger Innovationstag','Technologie zum Ausprobieren'],
  ['nb-referat','tfz Network Breakfast','«Was bin ich noch wert, wenn die Maschine das kann?»'],
  ['nb-apero','tfz Network Breakfast','Die Gespräche danach'],
  ['ict-insights','ICT Cluster Insights','Volles Haus beim Thema KI'],
  ['gv','Generalversammlung','Danke an unsere Clustermanager'],
  ['vorstand','Generalversammlung','Neue Vorstandsmitglieder'],
  ['patrizia','Abschied','Danke, Patrizia, für 9 Jahre tfz']
];

/* Formular */
const fb = document.getElementById('formbtn');
if (FORM_URL) { fb.href = FORM_URL; fb.target = '_blank'; fb.rel = 'noopener'; }
else fb.addEventListener('click', e => { e.preventDefault(); document.getElementById('formnote').textContent = 'Das Formular wird zum Start am 7. Dezember hier verlinkt.'; });

/* Baum */
const svg = document.getElementById('tree');
const card = document.getElementById('card');
const TIERS = [{y0:150,y1:400,w:190},{y0:310,y1:640,w:310},{y0:540,y1:880,w:430}];
const inside = (x,y,m=18) => TIERS.some(t => y>=t.y0+m && y<=t.y1-m*0.6 && Math.abs(x-500) <= t.w*(y-t.y0)/(t.y1-t.y0) - m);
function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function place(items){
  const R = rng(2026), pts = [];
  let md = Math.max(30, Math.min(80, 520/Math.sqrt(items.length)));
  for (const it of items){
    const need = it.k==='gross' ? md*1.5 : md;
    let tries = 0, ok = false, x, y;
    while(!ok){
      x = 80 + R()*840; y = 140 + R()*740;
      ok = inside(x,y) && pts.every(p => Math.hypot(p.x-x,p.y-y) >= Math.max(need, p.k==='gross'?md*1.3:0));
      if (++tries > 1500){ md *= 0.92; tries = 0; }
    }
    pts.push({...it, x, y});
  }
  return pts;
}

let nodes = [], selected = -1, filter = '';
function draw(wishes){
  const items = [...BASE, ...wishes.map(w => ({k:'wunsch', t:w.text, d:[w.name,w.firma].filter(Boolean).join(', '), txt:''}))];
  // grosse Momente zuerst, damit sie Platz haben; Wünsche zuletzt, damit neue Wünsche nichts verschieben
  const order = [...items.filter(i=>i.k==='gross'), ...items.filter(i=>i.k!=='gross'&&i.k!=='wunsch'), ...items.filter(i=>i.k==='wunsch')];
  nodes = place(order);
  const edges = new Set(), E = [];
  nodes.forEach((a,i) => {
    nodes.map((b,j) => [j, Math.hypot(a.x-b.x,a.y-b.y)]).filter(([j])=>j!==i).sort((p,q)=>p[1]-q[1]).slice(0,2)
      .forEach(([j]) => { const key = i<j?i+'-'+j:j+'-'+i; if(!edges.has(key)){ edges.add(key); E.push([a,nodes[j]]); } });
  });
  const R2 = rng(7); let deco = '';
  for (let n=0; n<170; n++){ const x=80+R2()*840, y=150+R2()*740; if(inside(x,y,8)) deco += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8+R2()*1.6).toFixed(1)}" fill="#fff" fill-opacity="${(0.15+R2()*0.35).toFixed(2)}"/>`; }
  const star = (cx,cy,r) => Array.from({length:10},(_,i)=>{ const a=Math.PI/5*i-Math.PI/2, rr=i%2?r*0.45:r; return (cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1); }).join(' ');
  const grads = Object.entries(KINDS).map(([k,v]) => `<radialGradient id="h-${k}"><stop offset="0" stop-color="${v.col}" stop-opacity=".9"/><stop offset="1" stop-color="${v.col}" stop-opacity="0"/></radialGradient>`).join('');
  const N = nodes.map((n,i) => {
    const v = KINDS[n.k], d = Math.round((880-n.y)*3 + 200), t = (R2()*3).toFixed(2);
    const core = (n.k==='wunsch'||n.k==='sponsor') ? `<polygon class="core" points="${star(n.x,n.y,v.r*1.25)}" fill="${v.col}"/>` : `<circle class="core" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${v.r}" fill="${v.col}"/>`;
    return `<g class="node k-${n.k}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(v.label+': '+n.t)}" style="--d:${d}ms;--t:-${t}s">
      <circle class="halo" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${v.r*3.2}" fill="url(#h-${n.k})"/>${core}
      <circle class="ring" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${v.r+7}"/></g>`;
  }).join('');
  svg.innerHTML = `<defs>${grads}<radialGradient id="g-star"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g-snow" cx=".5" cy=".5"><stop offset="0" stop-color="#e9ecff" stop-opacity=".22"/><stop offset="1" stop-color="#e9ecff" stop-opacity="0"/></radialGradient>
    <linearGradient id="g-trunk" x1="0" x2="1"><stop offset="0" stop-color="#3a2a33"/><stop offset=".5" stop-color="#5b3b3f"/><stop offset="1" stop-color="#2e2230"/></linearGradient></defs>
    <ellipse cx="500" cy="930" rx="470" ry="60" fill="url(#g-snow)"/>
    <g class="gifts" data-i="gift" tabindex="0" role="button" aria-label="Geschenke: Mach dem tfz ein Geschenk">
      ${[[372,906,62,52,'#af1333','#ffd27a'],[440,922,44,38,'#3b4290','#ffb8c8'],[548,912,56,48,'#ffd27a','#af1333'],[612,926,40,34,'#af1333','#fff4e0']].map(([x,y,w,h,c,r])=>`<g class="gift"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x-3}" y="${y-8}" width="${w+6}" height="12" rx="3" fill="${c}" stroke="rgba(0,0,0,.15)"/><rect x="${x+w/2-4}" y="${y-8}" width="8" height="${h+8}" fill="${r}"/><path d="M${x+w/2} ${y-8} q-14 -16 -20 -4 q4 8 20 4 q14 -16 20 -4 q-4 8 -20 4z" fill="none" stroke="${r}" stroke-width="3"/></g>`).join('')}
    </g>
    <g class="deco">${deco}</g>
    <g class="edges">${E.map(([a,b])=>`<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"/>`).join('')}</g>
    ${N}
    <g class="node" data-i="star" tabindex="0" role="button" aria-label="Stern: die tfz-Community" style="--d:3200ms;--t:0s">
      <circle class="halo" cx="500" cy="96" r="90" fill="url(#g-star)"/>
      <polygon class="core" points="${star(500,96,40)}" fill="#ffd27a" stroke="#fff4e0" stroke-width="2"/>
      <circle class="ring" cx="500" cy="96" r="50"/></g>`;
  requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('lit')));
  applyFilter();
}

const STAR = {k:'wunsch', t:'Die tfz-Community 2026', d:'', txt:'Dutzende tfz-Events und Partner-Events im tfz-Kalender, über tausend Teilnahmen, mehr als 140 Mitgliedunternehmen, viele neue Expertinnen und Experten sowie viele neue Mitglieder und Partner. Der Stern gehört allen, die 2026 dabei waren. Danke!'};

function show(n, idx){
  const v = KINDS[n.k];
  const src = n.img ? 'img/'+(n.img.includes('.')?n.img:n.img+'.jpg') : '';
  const lnk = /^https:\/\//.test(n.link||'') ? `<p><a class="btn" href="${esc(n.link)}" target="_blank" rel="noopener">${n.link.includes('linkedin')?'Zum Beitrag':n.link.includes('tfz.ch/de/artikel')?'Zum Artikel':'Zur Website'}</a></p>` : '';
  card.innerHTML = `<button class="x" aria-label="Schliessen">×</button>${src?`<img src="${esc(src)}" alt=""${n.logo?' class="logo-img"':''}>`:''}
    <div class="in">
    ${n.k==='wunsch'&&n!==STAR?'<p class="pre">Ich wünsche dem tfz-Netzwerk …</p>':''}<h3>${n.k==='wunsch'&&n!==STAR?'«'+esc(n.t)+'»':esc(n.t)}</h3>${n.d?`<p class="meta">${esc(n.d)}</p>`:''}${n.txt?`<p>${esc(n.txt)}</p>`:''}${lnk}</div>`;
  card.classList.add('open');
  svg.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  svg.querySelector(`[data-i="${idx}"]`)?.classList.add('sel');
  card.querySelector('.x').onclick = () => { card.classList.remove('open'); pinned = false; };
}
function showGift(){
  card.innerHTML = `<button class="x" aria-label="Schliessen">×</button><div class="in">
    <h3>Mach dem tfz ein Geschenk</h3><p>Kennst Du jemanden, der das tfz gerne als Sponsor unterstützen und seine Expertise im Netzwerk unter Beweis stellen möchte? Vernetze uns gerne.</p>
    <p><a class="btn" href="mailto:info@technologieforumzug.ch?subject=Sponsoring%20tfz" rel="noopener">Kontakt aufnehmen</a></p><p class="hint">info@technologieforumzug.ch<br><span style="white-space:nowrap">+41 41 710 99 39</span></p></div>`;
  card.classList.add('open'); svg.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  card.querySelector('.x').onclick = () => { card.classList.remove('open'); pinned = false; };
}
function intro(){
  card.innerHTML = `<img src="img/sui-robotik.jpg" alt="Roboter und Gäste an den tfz Start-Up Insights 2026"><div class="in">
    <h3>${nodes.length} Lichter, ein Netzwerk</h3><p>Die Linien verbinden, was 2026 zusammengekommen ist. Tippe auf ein Licht, um mehr zu erfahren, oder filtere oben nach Art.</p>
    <p class="hint">Goldene Sterne sind Wünsche aus dem Netzwerk für 2027.</p></div>`;
}
const pick = el => { const g = el.closest('[data-i]'); if(!g) return; const i = g.dataset.i; if(i==='gift') showGift(); else if(i==='star') show(STAR,'star'); else show(nodes[+i], i); };
let pinned = false;
svg.addEventListener('click', e => { if(e.target.closest('[data-i]')){ pinned = true; pick(e.target); } });
svg.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pinned = true; pick(e.target); } });
if (matchMedia('(hover:hover)').matches) svg.addEventListener('mouseover', e => { if(!pinned && e.target.closest('[data-i]')) pick(e.target); });

/* Legende als Filter */
const legend = document.getElementById('legend');
legend.innerHTML = Object.entries(KINDS).map(([k,v]) => `<button class="chip" data-k="${k}" aria-pressed="false"><i style="background:${v.col};color:${v.col}"></i>${esc(v.label)}</button>`).join('');
legend.addEventListener('click', e => { const b = e.target.closest('.chip'); if(!b) return; filter = filter===b.dataset.k ? '' : b.dataset.k; applyFilter(); });
function applyFilter(){
  legend.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k===filter)));
  svg.classList.toggle('dim', !!filter);
  svg.querySelectorAll('.node[data-i]').forEach(g => { const n = nodes[+g.dataset.i]; g.classList.toggle('on', !!n && n.k===filter); });
}

/* Wünsche laden */
function renderWishes(list){
  document.getElementById('wishpreview').innerHTML = PREVIEW ? '<span class="preview">Vorschau: Beispielwünsche, die vor dem Start durch echte Wünsche ersetzt werden</span>' : '';
  document.getElementById('wishes').innerHTML = list.map(w => `<div class="wish"><p class="pre">Ich wünsche dem tfz-Netzwerk …</p><q>${esc(w.text)}</q><span>${esc([w.name,w.firma].filter(Boolean).join(', ') || 'Ein Wunsch aus dem Netzwerk')}</span></div>`).join('');
}
fetch('wishes.json', {cache:'no-store'}).then(r => r.ok ? r.json() : []).catch(() => []).then(list => {
  list = Array.isArray(list) ? list.filter(w => w && w.text) : [];
  draw(list); intro(); renderWishes(list);
});

/* Schnee */
const cv = document.getElementById('snow');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const ctx = cv.getContext('2d'); let W, H, F = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  for (let i=0;i<80;i++) F.push({x:Math.random(), y:Math.random(), r:0.6+Math.random()*1.8, s:0.15+Math.random()*0.45, w:Math.random()*6});
  const tick = () => { ctx.clearRect(0,0,W,H); ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (const f of F){ f.y += f.s/H*2; f.w += 0.01; if(f.y>1){ f.y=0; f.x=Math.random(); }
      ctx.beginPath(); ctx.arc(f.x*W + Math.sin(f.w)*12, f.y*H, f.r, 0, 7); ctx.fill(); }
    requestAnimationFrame(tick); };
  tick();
}
}
