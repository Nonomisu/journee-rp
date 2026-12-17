// Journée RP — logique de l'appli (générée depuis l'aperçu, voir dev/build.py).
const THEMES = {
  alamhigo: { cls: '', bg:'#1c1412', gold:'#c9a45c', text:'#e9dcc4', dim:'#a8977d', rule:'rgba(201,164,92,.35)', display:'"Cinzel", serif', glyph:'<svg class="eg-svg" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7.4" r="6.4" fill="none" stroke="currentColor" stroke-width=".8" stroke-opacity=".6"/><circle cx="10" cy="5" r="1.9" fill="currentColor"/><path fill="currentColor" d="M10 7.4c-1.7 0-2.6 1.2-2.8 2.8l-.4 3.2-2.6 1.6c-.6.4-.4 1.3.3 1.3h4.2L10 15l1.3 1.3h4.2c.7 0 .9-.9.3-1.3l-2.6-1.6-.4-3.2C12.6 8.6 11.7 7.4 10 7.4z"/><path d="M4 18.4h12" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-opacity=".7"/></svg>' },   // Eoor : méditant et halo
  khurdan:  { cls: 't-khurdan', bg:'#111a2a', gold:'#c9ae8f', text:'#ece3d6', dim:'#a2988c', rule:'rgba(201,174,143,.32)', display:'"Alegreya SC", serif', glyph:'▼' },
  viggo: { cls: 't-viggo', bg:'#17120e', gold:'#3fb8a8', text:'#f0e6d6', dim:'#a8977f', rule:'rgba(196,87,46,.32)', display:'"Josefin Sans", sans-serif', glyph:'<svg class="eg-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2.4c2.4 3.6 5 5.2 8 5.2s5.6-1.6 8-5.2" fill="none" stroke="currentColor" stroke-width=".9" stroke-opacity=".75"/><path fill="currentColor" d="M12 6.4l3.6 3.8L12 14l-3.6-3.8z"/><path fill="#fff" fill-opacity=".3" d="M12 6.4l1.8 1.9H10.2z"/><path fill="currentColor" fill-opacity=".85" d="M10.2 14.2c-.9 2.2-1 4.6-.3 7.4.9-1.8 1.4-4.3 1.2-7z"/><path fill="currentColor" fill-opacity=".85" d="M13.8 14.2c.9 2.2 1 4.6.3 7.4-.9-1.8-1.4-4.3-1.2-7z"/><path d="M9.8 16.4l.8.4M9.6 18.4l.9.3M14.2 16.4l-.8.4M14.4 18.4l-.9.3" stroke="#17120e" stroke-opacity=".6" stroke-width=".5"/></svg>' },   // Viggo : pendentif turquoise et plumes
  unegen: { cls: 't-unegen', bg:'#0b1118', gold:'#a9d4e6', text:'#e9e6df', dim:'#95a1ad', rule:'rgba(169,212,230,.22)', display:'"Germania One", serif', glyph:'ᚢ' },
  provisoire: { cls: 't-home', bg:'#1e1c24', gold:'#c8bba0', text:'#ebe6dc', dim:'#9d978c', rule:'rgba(200,187,160,.3)', display:'"Cinzel", serif', glyph:'◇' },
  neonCyan: { cls: 't-neon-cyan', bg:'#0a0e19', gold:'#2fe3d3', text:'#e6f4f6', dim:'#8aa0b2', rule:'rgba(47,227,211,.38)', display:'"Chakra Petch", sans-serif', glyph:'◈' },
  neonMagenta: { cls: 't-neon-magenta', bg:'#0d0a19', gold:'#f052b6', text:'#f6e9f3', dim:'#a395b2', rule:'rgba(240,82,182,.38)', display:'"Chakra Petch", sans-serif', glyph:'◈' },
  // Hokkyoku : glyphe onibi (feu follet japonais), petite flamme turquoise lumineuse.
  spectre:  { cls: 't-spectre', bg:'#0b1517', gold:'#8fe6de', text:'#e2f4f2', dim:'#8aa6a4', rule:'rgba(143,230,222,.34)', display:'"Cinzel", serif', glyph:'<svg class="onibi" viewBox="0 0 18 22" aria-hidden="true"><path fill="currentColor" fill-opacity=".32" d="M9 21.5c-4.4 0-7.3-3-7.3-6.7 0-3.6 2.9-5.5 4.9-8C8.3 4.6 8.7 2.6 8 .6c3.3 1.8 5.4 4.9 4.9 8.3 1.3-.4 2.2-1.3 2.6-2.5 1.2 2 1.9 4.2 1.9 6.9 0 4.6-3.7 8.2-8.4 8.2z"/><path fill="currentColor" d="M9 20c-3.3 0-5.4-2.3-5.4-5.1 0-2.8 2.2-4.2 3.8-6.1C8.6 7.3 9.2 5.6 8.8 3.4c2.4 1.5 3.6 3.9 3.2 6.4 1-.2 1.7-.8 2.1-1.7.8 1.4 1.2 3 1.2 4.9 0 3.9-2.8 7-6.3 7z"/><path d="M8.8 3.4C8 2.4 8.3 1.2 9.4 1.1" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/><ellipse cx="9" cy="15.4" rx="2.6" ry="3" fill="#f2fffd" fill-opacity=".85"/><circle cx="15.6" cy="3.4" r=".9" fill="currentColor" fill-opacity=".75"/><circle cx="2.6" cy="6.2" r=".6" fill="currentColor" fill-opacity=".55"/></svg>' },
  sorciere: { cls: 't-sorciere', bg:'#0d0f22', gold:'#c7b2ef', text:'#ebe7f5', dim:'#9d98b8', rule:'rgba(199,178,239,.3)', display:'"Almendra", serif', glyph:'☾' },
  rose:     { cls: 't-rose', bg:'#1f1418', gold:'#e3a3b5', text:'#f3e6ea', dim:'#b8979f', rule:'rgba(227,163,181,.34)', display:'"Cinzel", serif', glyph:'❀' },
  violet:   { cls: 't-violet', bg:'#16111e', gold:'#b9a2dc', text:'#ece6f3', dim:'#a097b0', rule:'rgba(212,175,106,.5)', display:'"Cinzel", serif', glyph:'❀' },
  kha:      { cls: 't-kha', bg:'#111012', gold:'#d0483d', text:'#eee7e2', dim:'#a39893', rule:'rgba(208,72,61,.32)', display:'"Alegreya SC", serif', glyph:'<svg class="eg-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.4" y="1.8" width="11.2" height="20.4" rx="5.6" fill="none" stroke="currentColor" stroke-width="1.8"/><g fill="none" stroke="#c9a27a" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="7" r="2.2"/><path d="M12 4.8v4.4M9.8 7h4.4"/><path d="M9.6 15l2.4-4 2.4 4z"/><path d="M10 18.6h4"/></g></svg>' },   // Davaajav : cartouche à glyphes
};
const CATS = { quotidien:'Quotidien', metier:'Charge & métier', liens:'Liens' };
// Catégories repliées (par personnage), gardées sur cet appareil.
const FOLDED = (() => { try { return new Set(JSON.parse(localStorage.getItem('rp-folded') || '[]')); } catch { return new Set(); } })();
const isFolded = (id, k) => FOLDED.has(id + ':' + k);
const setFolded = (id, k, on) => { on ? FOLDED.add(id + ':' + k) : FOLDED.delete(id + ':' + k); try { localStorage.setItem('rp-folded', JSON.stringify([...FOLDED])); } catch {} };
// Catégories propres à un personnage (c.customCats) et activités déplacées d'une catégorie à l'autre (c.actCat),
// enregistrées sur la fiche du personnage.
const catsOf = c => [...Object.keys(CATS), ...(c.customCats || []).map(x => x.key)];
const catLabel = (c, k) => c.catNames?.[k] || CATS[k] || c.customCats?.find(x => x.key === k)?.label || k;   // c.catNames : noms changés des catégories de base
const renameCat = (c, k, v) => { const x = c.customCats?.find(y => y.key === k); if (x) x.label = v; else if (v === CATS[k]) delete c.catNames?.[k]; else (c.catNames ||= {})[k] = v; };
const pullAct = (c, a) => Object.values(c.acts).forEach(l => { const i = l.indexOf(a); if (i >= 0) l.splice(i, 1); });
const moveAct = (c, a, k) => { pullAct(c, a); (c.acts[k] ||= []).push(a); (c.actCat ||= {})[a] = k; };
const applyActLayout = c => Object.entries(c.actCat || {}).forEach(([a, k]) => {
  if (!catsOf(c).includes(k) || !Object.values(c.acts).some(l => l.includes(a))) return;
  pullAct(c, a); (c.acts[k] ||= []).push(a);
});
const C = [
  { id:'eoor', name:'Eoor', surname:'Silvershard', groups:['Principaux'], theme:'alamhigo', player:'corentin', acts:{
    quotidien:['Méditation (tradition de Rhalgr)','Entraînement monial','Mécanique : entretien des motos','Balade à moto','Session hammam','Pique une tête dans sa piscine','Grosse session cuisine','Visite touristique'],
    metier:['Permanence au Grand Bazar','Traitement des ouvrages','Affaires diplomatiques de Werlyt','Action pour « Un vœu pour les enfants »','Rédige un rapport'],
    liens:['Temps avec Yasmeen','Moment avec Cillien','Soirée barbecue','Sexe avec Yasmeen'] } },
  { id:'unegen', name:'Unegen', surname:'Haragin', groups:['Principaux'], theme:'unegen', player:'corentin', acts:{
    quotidien:['Entraînement physique','Baignade dans la Steppe','Repos dans la clairière','Tourisme et Découverte'],
    metier:['Contrat de chasse','Troc au Ralliement','Commerce à Kugane','Navigation'],
    liens:['Drague à Kugane','Drague dans la Steppe','Sexe avec Hokkyoku'] } },
  { id:'yasmeen', name:'Yasmeen', surname:"Al'Iksir", groups:['Principaux'], theme:'sorciere', player:'elle', acts:{} },
  { id:'hokkyoku', name:'Hokkyoku', surname:'Asako', groups:['Principaux'], theme:'spectre', player:'elle', acts:{} },
  { id:'tamachag', name:'Tamachag', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'corentin', acts:{
    quotidien:["Tir à l'arc à cheval",'Chasse au vol avec Oyunchimeg','Soins et chevauchée avec Ayalal','Temps avec Duulakh','Travail du bois'],
    metier:['Conseil et affaires de la tribu','Arbitrer un différend','Diplomatie avec une autre tribu','Ronde sur les terres khurdanes',"Transmettre l'histoire des Khurdans",'Chasse solo','Chasse en groupe'],
    liens:['Temps avec Taiga','Nouvelles ou visite de Davaajav'] } },
  { id:'khokkutsai', name:'Khokkutsai', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'corentin', acts:{
    quotidien:['Entraînement guerrier'],
    metier:["Garde et défense de l'iloh","Administration de l'iloh",'Inventaire des réserves','Former les jeunes guerriers','Chasse solo','Chasse en groupe'],
    liens:['Temps avec Inkaraa','Chasse avec Bator','Entraînement et boisson avec Batbayar','Moment avec Ankhbayar'] } },
  { id:'ankhbayar', name:'Ankhbayar', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'corentin', acts:{
    quotidien:['Entretien des armes de chasse','Cuisine','Entraînement à l\'arc','Cours à la yourte des savoirs'],
    metier:['Pistage','Pose et relève des pièges','Dépeçage et tannage des peaux','Rapporter le gibier au camp','Prépare la viande issue de la chasse','Chasse solo','Chasse en groupe'],
    liens:['Temps avec Khubunjin','Moment avec Khokkutsai','Sexe avec Khubunjin'] } },
  { id:'tengis', name:'Tengis', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'corentin', acts:{ metier:['Chasse solo','Chasse en groupe'] } },
  { id:'taiga', name:'Taiga', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'elle', acts:{ metier:['Chasse solo','Chasse en groupe'] } },
  { id:'khubunjin', name:'Khubunjin', surname:'', groups:['Khurdans'], theme:'khurdan', player:'elle', acts:{ metier:['Chasse solo','Chasse en groupe'] } },
  { id:'inkaraa', name:'Inkaraa', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'elle', acts:{ metier:['Tatoue au Ralliement'] } },
  { id:'ogloo', name:'Ogloo', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'elle', acts:{} },
  { id:'javkhaanhun', name:'Javkhaanhun', surname:'Khurdan', groups:['Khurdans'], theme:'khurdan', player:'elle', acts:{ metier:['Chasse solo','Chasse en groupe'] } },
  { id:'davaajav', name:'Davaajav', surname:'Kha', groups:['Secondaires'], theme:'kha', player:'corentin', acts:{
    metier:['Fouilles sur un site','Exploration et repérage','Étude et catalogage des trouvailles','Recherches en archives, déchiffrage','Rencontre avec un client ou un marchand'],
    liens:['Temps avec Ushuaia','Retrouvailles avec Walha','Nouvelles de Tamachag et Taiga'] } },
  { id:'viggo', name:'Viggo', surname:'', groups:['Secondaires'], theme:'viggo', player:'corentin', acts:{
    quotidien:['Entraînement','Sport en extérieur'],
    metier:['Travail avec Maître Ironbeast','Ouvrage au Grand Bazar'],
    liens:['Verre au Grand Bazar','Sexe avec Khopses'] } },
  { id:'khopses', name:'Khopses', surname:'', groups:['Secondaires'], theme:'violet', player:'elle', acts:{ metier:['Rendez-vous client','Gala'], liens:['Rencontre Jais'] } },
  { id:'echo', name:'Echo', surname:'', groups:['S9'], theme:'neonCyan', player:'corentin', acts:{
    quotidien:['Va à la salle de muscu','Bidouille de drones perso\'','Commande de malbouffe'],
    metier:['Prépare le set à la maison','Compose à la maison','En studio avec la prod\'','Repérage d\'une future salle de set','Travail sur une commande de drones'],
    liens:['Soirée Piscine','Verre avec les copains','Sexe avec Prism','Plaisir en solo sur Moonstone'] } },
  { id:'prism', name:'Prism', surname:'', groups:['S9'], theme:'neonMagenta', player:'elle', acts:{ quotidien:['Commande de malbouffe'], metier:['Publication Moonstone'] } },
];
const SOON = [];
// Tranches horaires approximatives ; la journée RP commence à l'aube (5 h).
const SLOTS = [
  { id:'aube', label:'Aube', hint:'5 h – 8 h', icon:'aube' },
  { id:'matin', label:'Matin', hint:'8 h – 12 h', icon:'matin' },
  { id:'midi', label:'Midi', hint:'12 h – 14 h', icon:'midi' },
  { id:'aprem', label:'Après-midi', hint:'14 h – 18 h', icon:'aprem' },
  { id:'soir', label:'Soirée', hint:'18 h – 22 h', icon:'soir' },
  { id:'nuit', label:'Nuit', hint:'22 h – 5 h', icon:'nuit' },
];
// Petites icônes au trait, dessinées dans la couleur du thème.
const ICONS = {
  aube:  '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 6v3M5.6 9.6l2 2M18.4 9.6l-2 2"/>',
  matin: '<circle cx="12" cy="13" r="3.5"/><path d="M12 5v2.5M12 18.5V21M4 13h2.5M17.5 13H20M6.3 7.3l1.8 1.8M15.9 16.9l1.8 1.8M17.7 7.3l-1.8 1.8M8.1 16.9l-1.8 1.8"/>',
  midi:  '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  aprem: '<circle cx="9" cy="10" r="3.5"/><path d="M9 3v1.5M3 10h1.5M4.8 5.8l1 1M13.2 5.8l-1 1"/><path d="M10 19h8a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.3 1.6A2.2 2.2 0 0 0 10 19z"/>',
  soir:  '<path d="M3 17h18M7 21h10"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 3v5M9.8 6l2.2 2.2L14.2 6"/>',
  nuit:  '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/><path d="M17 4l.6 1.4L19 6l-1.4.6L17 8l-.6-1.4L15 6l1.4-.6z"/>',
};
Object.assign(ICONS, {
  clouds:  '<path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.4 1.8A3.2 3.2 0 0 0 7 18z"/>',
  fog:     '<path d="M4 9h16M6 13h12M4 17h16"/>',
  wind:    '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"/>',
  rain:    '<path d="M7 14h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.4 1.8A3.2 3.2 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  thunder: '<path d="M7 13h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.4 1.8A3.2 3.2 0 0 0 7 13z"/><path d="M12.5 13l-2 4h3l-2 4"/>',
});
ICONS.temp = '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7.5"/><circle cx="12" cy="17.5" r="1.2"/>';
ICONS.snow = '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.8 4.6 12 6.4l2.2-1.8M9.8 19.4 12 17.6l2.2 1.8"/>';
ICONS.ground = '<path d="M3 19c3-2.2 6-2.2 9 0s6 2.2 9 0"/><path d="M12 4v9M8.1 6.2l7.8 4.6M8.1 10.8l7.8-4.6"/>';
ICONS.lips = '<path style="fill:currentColor;stroke:none" d="M2 12c2.2-3.2 4.6-5 6.6-5 1.4 0 2.4.8 3.4 1.6 1-.8 2-1.6 3.4-1.6 2 0 4.4 1.8 6.6 5-2.6 3.6-6 5.6-10 5.6S4.6 15.6 2 12z"/><path style="stroke:var(--bg)" stroke-width="1.1" d="M4 12.1c2.6.9 5.3 1.1 8 .3 2.7.8 5.4.6 8-.3"/>';
ICONS.shield = '<path d="M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>';
ICONS.globe = '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.3-3.8-8.5s1.2-6.1 3.8-8.5z"/>';
ICONS.route = '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>';
ICONS.warn = '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6" style="fill:currentColor"/>';
ICONS.flag = '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>';
ICONS.zone = '<path d="M3 19 9.5 8l4 6.5 2.5-4L21 19z"/>';
ICONS.star = '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>';
ICONS.camera = '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';
ICONS.plus = '<path d="M12 5v14M5 12h14"/>';
ICONS.users = '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3"/><circle cx="16.8" cy="8.8" r="2.6"/><path d="M16.5 14.3c2.4.2 4 1.8 4.5 4.6"/>';
ICONS.minus = '<path d="M5 12h14"/>';
ICONS.gear = '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.2"/>';
ICONS.pencil = '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>';
ICONS.trash = '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>';
ICONS.check = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
ICONS.checks = '<path d="M2.5 12.5 6.5 16.5 14 8M10 15.5l1 1L21.5 6"/>';
ICONS.cross = '<path d="M6 6l12 12M18 6 6 18"/>';
ICONS.foldall = '<path d="M7 10l5-5 5 5M7 19l5-5 5 5"/>';
ICONS.unfoldall = '<path d="M7 5l5 5 5-5M7 14l5 5 5-5"/>';
ICONS.dice = '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" style="fill:currentColor"/><circle cx="15" cy="15" r="1" style="fill:currentColor"/><circle cx="15" cy="9" r="1" style="fill:currentColor"/><circle cx="9" cy="15" r="1" style="fill:currentColor"/>';
ICONS.heartbeat = '<path d="M3 12h4l2-4 3 8 2-5 1.5 1H21"/>';
ICONS.brain = '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4H9zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4h1z"/>';
ICONS.cake = '<path d="M4 20h16v-7H4z"/><path d="M4 15.5c2 1.3 4 1.3 6 0s4-1.3 6 0 3 1.3 4 0"/><path d="M12 13V9.5M12 7.5c-.9-.9-.9-2 0-3.5.9 1.5.9 2.6 0 3.5z"/>';
ICONS.ring = '<circle cx="12" cy="14.5" r="6"/><path d="M9.5 4.5h5L16 7l-4 2.5L8 7z"/>';
ICONS.lock = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>';
ICONS.target = '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>';
ICONS.eye = '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
ICONS.eyeoff = '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>';
// Icônes des états de nuit
ICONS.ghost = '<path d="M6 20V10a6 6 0 0 1 12 0v10l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z"/><circle cx="10" cy="10" r=".9" style="fill:currentColor"/><circle cx="14" cy="10" r=".9" style="fill:currentColor"/>';
ICONS.wakeful = '<path d="M2 13s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 13 2 13z"/><circle cx="12" cy="13" r="2.6"/><path d="M12 2v2.5M5.5 4.5l1.3 2M18.5 4.5l-1.3 2"/>';
ICONS.zigzag = '<path d="M3 8l3-3 3 3 3-3 3 3 3-3 3 3M3 16l3-3 3 3 3-3 3 3 3-3 3 3"/>';
ICONS.cuddle = '<circle cx="8" cy="7" r="2.6"/><circle cx="16" cy="7" r="2.6"/><path d="M3.5 20c0-4 2-7 4.5-7 1.6 0 2.8.9 4 2.6 1.2-1.7 2.4-2.6 4-2.6 2.5 0 4.5 3 4.5 7"/>';
ICONS.feather = '<path d="M20 4c-7 0-12 5-12 12v4M8 16h6M10 12h7c2-2 3-5 3-8"/>';
ICONS.clock = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>';
ICONS.bell = '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>';
ICONS.phone = '<path d="M7 3h4l1.5 5-2.5 1.5a11 11 0 0 0 4.5 4.5L16 11.5l5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2z"/>';
ICONS.pacifier = '<path d=\"M10.3 8.6V5.4a1.7 1.7 0 0 1 3.4 0v3.2\"/><path d=\"M4.5 10.6c0-1.6 2.6-2.2 7.5-2.2s7.5.6 7.5 2.2-2.6 2.6-7.5 2.6-7.5-1-7.5-2.6z\"/><circle cx=\"8.3\" cy=\"10.8\" r=\".5\" style=\"fill:currentColor\"/><circle cx=\"15.7\" cy=\"10.8\" r=\".5\" style=\"fill:currentColor\"/><path d=\"M12 13.2v1.4\"/><circle cx=\"12\" cy=\"17.8\" r=\"3.2\"/>';
ICONS.pin = '<path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>';
ICONS.disc = '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 6.2a5.8 5.8 0 0 1 5.8 5.8"/>';
ICONS.delivery = '<path d="M3 7.5h10v8.5H3z"/><path d="M13 10.5h4l3 3v2.5h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>';
ICONS.shell = '<path d="M12 20c-4.5 0-8-3.4-8-8.2C4 7.6 7.5 4 12 4s8 3.6 8 7.8c0 4.8-3.5 8.2-8 8.2z"/><path d="M12 20V4M12 20 7.2 6M12 20l4.8-14M12 20 4.6 9.6M12 20l7.4-10.4"/>';
ICONS.cloth = '<path d="M9 3.5 4 6l1.6 4.2L8 9.4V20h8V9.4l2.4.8L20 6l-5-2.5c-.5 1.4-1.6 2.2-3 2.2s-2.5-.8-3-2.2z"/>';
const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
// Tranche proposée par défaut : celle choisie la dernière fois, sinon un indice du libellé.
const lastSlot = {};
const guessSlot = label => lastSlot[label] || (/nuit/i.test(label) ? ['nuit'] : /méditation/i.test(label) ? ['aube'] : null);
// Une activité peut couvrir plusieurs périodes : on les regroupe en une plage pour le résumé.
const spanOf = ids => {
  const idx = SLOTS.map((x, i) => ids.includes(x.id) ? i : -1).filter(i => i >= 0);
  if (!idx.length) return { key:'none', order:99, label:'Sans heure', hint:'', icon:'' };
  const first = SLOTS[idx[0]], last = SLOTS[idx[idx.length - 1]];
  const contiguous = idx[idx.length - 1] - idx[0] === idx.length - 1;
  if (idx.length === 1) return { key:first.id, order:idx[0], label:first.label, hint:first.hint, icon:first.icon };
  return contiguous
    ? { key:idx.join('-'), order:idx[0], label:`${first.label} → ${last.label}`, hint:`${first.hint.split(' – ')[0]} – ${last.hint.split(' – ')[1]}`, icon:first.icon }
    : { key:idx.join('-'), order:idx[0], label:idx.map(i => SLOTS[i].label).join(' + '), hint:'', icon:first.icon };
};
const GROUPS = ['Principaux','Khurdans','Secondaires','S9'];

// État local de l'aperçu (non enregistré)
// Lieux du jour proposés par personnage (on peut en ajouter depuis la fiche).
const KHURDAN_PLACES = ['Khurdan Iloh', 'Le Ralliement', 'Liujia', 'Mer de Rubis'];
const EOOR_PLACES = ['Grand Bazar', 'Chez Eoor', 'Chez Yasmeen', 'Thavnair'];
const PLACES = {
  echo:['S9','Tuliyollal'], prism:['S9','Tuliyollal'],
  tamachag:KHURDAN_PLACES, khokkutsai:KHURDAN_PLACES, ankhbayar:KHURDAN_PLACES, taiga:KHURDAN_PLACES, khubunjin:KHURDAN_PLACES,
  inkaraa:KHURDAN_PLACES, ogloo:KHURDAN_PLACES, javkhaanhun:KHURDAN_PLACES, tengis:KHURDAN_PLACES, davaajav:[...KHURDAN_PLACES, 'La Coupe', "Ul'dah"],
  khopses:['Lavandière','Brumée'],
  eoor:[...EOOR_PLACES, 'Gridania', 'Ala Mhigo', 'Rocasternes', 'Tuliyollal', "Yak'Tel"], yasmeen:[...EOOR_PLACES, 'Tuliyollal', "Yak'Tel"],
  unegen:['Shirogane','Eorzea','Grand Bazar'], hokkyoku:['Shirogane','Eorzea','Grand Bazar'],
  viggo:['Lavandière','Brumée'],
};
const initPlaces = () => C.forEach(c => {
  const list = PLACES[c.id] || [];
  c.places = list.filter(pl => PLACE_REGION[pl]);
  const regs = list.map(pl => PLACE_REGION[pl] || REGION_NAME[pl]).filter(Boolean);
  // Régions masquées par défaut sur certaines fiches ; elles restent ajoutables depuis « Autres ».
  const hidden = HIDDEN_REGIONS[c.id] || [];
  c.regions = REGION_ORDER.filter(r => !hidden.includes(r));
});
const state = {}; C.forEach(c => state[c.id] = { mood:'', checked:new Set(), specials:[], slots:{}, places:new Set(), done:false });
let current = 'home', filter = 'all', groupFilter = 'all';
// Droits : chacun modifie ses personnages, et ne fait que lire ceux de l'autre.
// « me » vient du compte Google connecté (fixé par sync.js avant le premier affichage).
let me = 'corentin';
const PLAYER_NAME = { corentin:'Nono', elle:'Jynette' };
// ---------- Nouvelles : ce que l'autre joueur a ajouté sur vos personnages ----------
const NEWS = [];   // { to, text, charId, key, read, at (heure de création) }
let newsDayOpen = false;   // menu « Nouvelles du jour » ouvert ou replié (garde l'état entre deux affichages)
const playerOf = id => C.find(c => c.id === id)?.player;
// Type de nouvelle (couleur) : nuit chaude, grossesse possible ou vie intime → rose ; activité commune → vert.
const newsKind = n => /^(night|risk|intime|film|iact|door):/.test(n.key || '') ? 'k-hot' : /^with:/.test(n.key || '') ? 'k-with' : 'k-other';
const notify = (from, to, text, key) => {
  if (!isChar(to) || playerOf(from) === playerOf(to)) return;          // seulement d'un joueur à l'autre
  if (NEWS.some(n => n.key === key)) return;
  NEWS.unshift({ to: playerOf(to), text, charId: to, key, read: false, src: from, at: Date.now() });
};
// Phrases tirées au sort (la même pour une même nuit).
const queName = n => (/^[aeiouéèh]/i.test(n) ? "qu'" : 'que ') + n;
const deName = n => (/^[aeiouéèh]/i.test(n) ? "d'" : 'de ') + n;
const pickLine = (list, key) => list[Math.floor(seeded(key) * list.length)];
const NIGHT_LINES = [
  a => `${a} l'assure, la nuit a été chaude !`,
  a => `${a} a passé une nuit brûlante…`,
  a => `Les draps ${deName(a)} s'en souviennent encore.`,
  a => `${a} n'a pas beaucoup dormi cette nuit.`,
  a => `Nuit agitée pour ${a} : personne ne s'en plaindra.`,
  (a, b) => `${a} et ${b} ont fait grimper la température cette nuit.`,
  a => `Le feu de camp s'est éteint, pas celui de ${a}.`,
  a => `${a} affiche ce matin un sourire très satisfait.`,
  (a, b) => `${a} et ${b} n'ont pas vu passer la nuit.`,
  a => `Il paraît que ${a} a encore les joues rouges.`,
  (a, b) => `Nuit de braise pour ${a} et ${b}.`,
];
// Réservées aux couples khurdans (les deux personnages dans la catégorie Khurdans).
const NIGHT_LINES_KHURDAN = [
  (a, b) => `${a} et ${b} ont réveillé les voisins… et peut-être les chevaux.`,
];
// Nuits de Khopses avec un client : Viggo reçoit une nouvelle, et une autre si elle l'appelle.
const CLIENT_PARTNER = { khopses:'viggo' };
const pushNews = (to, text, key, src) => { if (!NEWS.some(n => n.key === key)) NEWS.unshift({ to: playerOf(to), text, charId: to, key, read: false, src, at: Date.now() }); };
const CLIENT_LINES = [
  (f, m) => `${f} a passé la nuit avec son client.`,
  (f, m) => `Nuit de travail pour ${f} : son client a réservé ses charmes.`,
  (f, m) => `${m}, ta belle était occupée cette nuit : avec son client.`,
  (f, m) => `${f} a fait des heures supplémentaires cette nuit.`,
  (f, m) => `Son client a eu droit aux talents de ${f} cette nuit.`,
  (f, m) => `Le lit de ${f} n'était pas vide cette nuit… mais ce n'était pas ${m}.`,
  (f, m) => `${f} rentrera plus riche et plus fatiguée : nuit avec son client.`,
  (f, m) => `Rendez-vous professionnel nocturne pour ${f}.`,
  (f, m) => `${m} a dormi seul : ${f} recevait son client.`,
  (f, m) => `La bourse de ${f} s'est remplie cette nuit. Celle de son client s'est vidée… en ${f}.`,
  (f, m) => `Nuit lucrative pour ${f} : sa bourse déborde. Celle de son client s'est vidée, et pas seulement de ses gils.`,
  (f, m) => `${f} a encaissé le prix fort cette nuit. Son client, lui, est reparti les bourses vides.`,
  (f, m) => `${f} a fait parler sa langue cette nuit… mais pas pour bavarder.`,
  (f, m) => `Son client est reparti en titubant : ${f} a de sacrés talents de bouche.`,
  (f, m) => `Ce soir, ${f} n'a pas dit grand-chose. Elle avait mieux à faire de sa bouche.`,
  (f, m) => `Retour discret pour ${f} : robe froissée, coiffure à refaire, sourire en coin.`,
  (f, m) => `${f} a passé la nuit face au mur. Son client, derrière, ne s'en est pas plaint.`,
  (f, m) => `Position de la nuit pour ${f} : à quatre pattes. Son client a apprécié la vue.`,
  (f, m) => `Son client a voulu en avoir pour son argent : ${f} a fait des heures sup' jusqu'à l'aube.`,
  (f, m) => `${f} a chevauché son client toute la nuit. Elle n'a pas voulu en descendre.`,
  (f, m) => `${f} a laissé des marques de griffes dans le dos de son client. Il a payé un supplément pour ça.`,
  (f, m) => `Nuit sans répit pour ${f} : son client n'a jamais voulu faire de pause.`,
  (f, m) => `Son client a pris ${f} contre le mur, sur la table, puis dans le lit. Elle a encaissé chaque coup de reins… et chaque gil.`,
  (f, m) => `${f} a fini la nuit trempée de sueur, les cuisses tremblantes et la gorge enrouée d'avoir trop crié.`,
  (f, m) => `Son client a joui trois fois. ${f} a compté, et facturé en conséquence.`,
  (f, m) => `${f} a écarté les cuisses, son client a plongé : ils n'ont refait surface qu'à l'aube.`,
  (f, m) => `Son client aimait la prendre fort et longtemps. ${f} n'a pas dit non.`,
  (f, m) => `Son client l'a prise sans ménagement jusqu'au petit jour. ${f} en garde les marques, et le sourire.`,
  (f, m) => `${f} a passé la nuit à califourchon sur son client, à lui faire perdre la tête coup de hanches après coup de hanches.`,
  (f, m) => `Penchée sur le lit, les mains agrippées aux draps, ${f} a fait hurler son client de plaisir.`,
  (f, m) => `Son client a exploré chaque recoin de ${f}. Elle l'a laissé faire, et en a redemandé.`,
  (f, m) => `${f} est repartie les jambes en coton et les reins en feu. Son client, lui, ne se relèvera pas avant midi.`,
  (f, m) => `Les fesses de ${f} portent encore les marques des mains de son client. Il a tenu à bien s'agripper.`,
  (f, m) => `Ce soir, son client n'a eu d'yeux que pour la croupe de ${f}. Et pas seulement des yeux.`,
  (f, m) => `Claques sur les fesses, reins cambrés, cris étouffés dans l'oreiller : son client en a eu pour son argent.`,
  (f, m) => `Son client a passé la nuit le visage enfoui entre les seins de ${f}. Elle a compté ça comme du repos.`,
  (f, m) => `${f} a fait jouir son client à la main, sans se presser, en le regardant droit dans les yeux.`,
  (f, m) => `Son client a glissé son sexe entre les seins de ${f}. Elle l'a laissé faire jusqu'au bout.`,
  (f, m) => `Une main experte, un rythme lent puis rapide : son client n'a pas tenu longtemps entre les doigts de ${f}.`,
  (f, m) => `${f} a offert sa poitrine aux mains et à la bouche de son client toute la nuit. Il en rêvera longtemps.`,
  (f, m) => `Son client a pris ${f} sur le bord du lit, les chevilles sur ses épaules, jusqu'à ce qu'elle crie grâce.`,
  (f, m) => `${f} a ondulé sur son client jusqu'à le vider complètement. Deux fois.`,
  (f, m) => `Son client a goûté ${f} du cou jusqu'à l'entrejambe, sans en oublier un centimètre.`,
  (f, m) => `${f} s'est agenouillée, a pris son temps, et a avalé jusqu'à la dernière goutte. Son client a payé double.`,
  (f, m) => `Son client a attaché les poignets de ${f} à la tête de lit. Elle a joué la captive… et y a pris goût.`,
  (f, m) => `Sous la douche, contre la porte, puis sur le tapis : son client a pris ${f} partout où il le pouvait.`,
  (f, m) => `${f} a fini la nuit le corps luisant, la peau marquée de suçons, et son client à bout de souffle.`,
  (f, m) => `Son client a voulu la regarder jouir. ${f} lui a offert le spectacle, les doigts entre les cuisses.`,
  (f, m) => `${f} a enfourché son client à l'envers, pour qu'il profite de la vue sur sa croupe en pleine action.`,
  (f, m) => `Au petit matin, son client réclamait encore. ${f} l'a achevé d'un dernier coup de reins, et d'une facture salée.`,
  (f, m) => `Au petit matin, ${f} a laissé tomber sa robe sans un mot devant ${m}. Il a suivi des yeux chaque marque laissée par la nuit, et n'a plus rien dit pendant un long moment.`,
  (f, m) => `${m} attendait, éveillé. Quand ${f} s'est dénudée lentement devant lui, il a compté les traces sur sa peau une à une, du bout des doigts. Le café a refroidi sur la table.`,
  (f, m) => `${f} est rentrée encore chaude de la nuit. Elle s'est déshabillée face à ${m}, les yeux dans les siens, pour qu'il voie tout. Il a vu. Et il l'a attirée contre lui sans attendre.`,
  (f, m) => `Le jour se levait quand ${f} a fait glisser ses bas devant ${m}. Les marques sur ses cuisses racontaient la nuit mieux que n'importe quel récit. Il s'est agenouillé pour les regarder de plus près.`,
  (f, m) => `${m} a constaté les dégâts au petit matin : sa femme nue devant lui, la peau marquée, la voix encore enrouée, et ce sourire insolent. Il a fermé la porte de la chambre à clé.`,
  (f, m) => `${m} s'est réveillé au bruit de la porte. ${f} s'est déshabillée au pied du lit, lentement, en le laissant découvrir chaque trace de la nuit. Il l'a tirée sous les draps avant qu'elle ait fini.`,
  (f, m) => `Au petit matin, ${f} a dégrafé sa robe devant ${m} et l'a laissée glisser au sol. Il a vu les suçons dans son cou, les traces de doigts sur ses hanches… et a décidé d'effacer tout ça à sa façon.`,
  (f, m) => `${m} a fait couler le bain. ${f} s'est dévêtue devant lui sans pudeur, morceau par morceau, en lui racontant la nuit à voix basse. L'eau a débordé.`,
  (f, m) => `En cuillère, son client collé dans son dos : ${f} s'est fait prendre lentement jusqu'à l'aube, cambrée contre lui.`,
  (f, m) => `Portée debout, les jambes nouées autour de la taille de son client, ${f} a crié à chaque coup de reins.`,
];
const CALL_LINES = [
  (f, m) => `Et avec le son et l'image !`,
  (f, m) => `${f} a eu l'air d'aimer… ${m} confirme !`,
  (f, m) => `Le plaisir aura été solitaire pour ${m}… Pas pour ${f} !`,
  (f, m) => `${f} a appelé ${m} : il n'a pas raté une seconde du spectacle.`,
  (f, m) => `Au bout du fil, ${m} a tout entendu. Absolument tout.`,
  (f, m) => `${f} travaillait, ${m} écoutait. Chacun son rôle.`,
  (f, m) => `Un appel de ${f} en pleine nuit : ${m} a eu droit au direct.`,
  (f, m) => `${m} a profité de la retransmission en exclusivité.`,
  (f, m) => `${f} était payée par son client, mais c'est ${m} qui a eu le meilleur siège.`,
  (f, m) => `${f} a pensé à ${m}… à sa façon.`,
  (f, m) => `${f} a joui… Trois fois.`,
  (f, m) => `Au téléphone, ${m} n'a entendu qu'une chose : des claquements de bassin, encore et encore. ${f} n'a pas été ménagée par son client.`,
  (f, m) => `Clap, clap, clap… ${m} a vite compris que ce n'étaient pas des applaudissements.`,
  (f, m) => `Le lit a tapé contre le mur toute la nuit, et ${f} a réveillé tout le quartier. ${m}, lui, n'a rien raté.`,
  (f, m) => `Peau contre peau, souffles courts, cris étouffés : ${m} a eu droit au concert complet.`,
  (f, m) => `Les jambes de ${f} ont passé plus de temps en l'air qu'au sol cette nuit. ${m} peut en témoigner.`,
  (f, m) => `Jambes en l'air, voix dans la linkperle : ${m} n'a pas perdu une miette.`,
  (f, m) => `Pendant un long moment, ${m} n'a plus entendu ${f} parler. Elle avait visiblement la bouche pleine.`,
  (f, m) => `Au bout du fil, des bruits de succion : ${f} faisait supplier son client. ${m} n'a pas eu besoin d'images.`,
  (f, m) => `${f} a mis un moment à répondre à ${m}… Elle était occupée à autre chose de la bouche.`,
  (f, m) => `${m} a entendu ${f} faire gémir son client, qui répétait son prénom. Elle, elle ne pouvait pas répondre : on ne parle pas la bouche pleine.`,
  (f, m) => `Au téléphone, ${m} a reconnu le rythme : ${f} se faisait prendre par-derrière par son client, sans protester.`,
  (f, m) => `${f} à quatre pattes, son client derrière elle : ${m} n'a pas eu besoin de dessin.`,
  (f, m) => `D'après les bruits, ${f} a passé une bonne partie de la nuit à genoux… et pas pour prier.`,
  (f, m) => `${m} a entendu ${f} supplier son client de ne pas s'arrêter. Il a obéi.`,
  (f, m) => `D'après ce que ${m} a entendu, ${f} était au-dessus, et c'est elle qui menait la danse.`,
  (f, m) => `Un dernier cri, puis plus rien : ${m} a compris que ${f} et son client avaient fini.`,
  (f, m) => `${m} a tout entendu, jusqu'au grincement du lit qui demandait grâce.`,
  (f, m) => `${m} a entendu ${f} gémir à chaque coup de reins de son client, et en redemander.`,
  (f, m) => `${f} haletait dans la linkperle pendant que son client la pilonnait. ${m} n'a pas raccroché.`,
  (f, m) => `Au téléphone, ${f} a décrit à ${m} ce que son client lui faisait, en détail, entre deux cris.`,
  (f, m) => `${m} a entendu ${f} jouir si fort que son client a dû lui plaquer une main sur la bouche.`,
  (f, m) => `Les claquements, les râles, le lit qui cogne : ${f} a offert à ${m} une nuit en son pleine puissance.`,
  (f, m) => `${f} a gardé la linkperle contre sa joue tout du long. ${m} a profité de chaque souffle et de chaque cri.`,
  (f, m) => `${f} a laissé ${m} l'écouter jouir encore et encore sous les assauts de son client. Il n'a pas perdu une note.`,
  (f, m) => `Au téléphone, ${m} a compté les claques sur les fesses de ${f}. Il a perdu le compte.`,
  (f, m) => `${m} a entendu ${f} supplier son client d'aller plus loin, plus fort, par-derrière.`,
  (f, m) => `D'après ce que ${m} a entendu, la croupe de ${f} a été la vraie vedette de la nuit.`,
  (f, m) => `${m} a entendu ${f} caresser son client lentement, puis de plus en plus vite, jusqu'à le faire gémir.`,
  (f, m) => `${f} a mis la linkperle tout près pour que ${m} l'entende se faire prendre par son client, plus fort, plus vite, jusqu'à ce qu'ils jouissent ensemble dans un dernier râle.`,
];
// « Faire garder Lahja » : garde du soir de la fille de Khopses et Viggo.
const BABYSIT = { parents: ['khopses', 'viggo'], sitter: 'Jais', child: 'Lahja' };
const babysitLine = () => {
  const [a, b] = BABYSIT.parents, asked = BABYSIT.parents.filter(x => state[x].jais);
  if (asked.length === 2) return `${BABYSIT.sitter} a fait la nounou pour ${BABYSIT.child}.`;
  const home = BABYSIT.parents.filter(x => !state[x].jais).map(nameOf);
  return `Garde du soir de ${BABYSIT.child} : ${home.join(' et ')}.`;
};
const babysitBlock = (id, editable) => !BABYSIT.parents.includes(id) ? '' : `<div class="babysit">
  ${editable ? `<label class="act"><input type="checkbox" id="jais-${id}" ${state[id].jais ? 'checked' : ''}>${icon('pacifier')}<span>Faire garder ${BABYSIT.child}</span></label>` : ''}
  <p class="where">${icon('pacifier')}<span>${esc(babysitLine())}</span></p></div>`;
// Sets d'Echo : retour tardif → Prism attend, râle ou se fait livrer.
const DJ = { dj:'echo', partner:'prism' };
const RALE_LINES = [
  (p, e) => `${p} a râlé ce soir : ${e} est rentré bien trop tard après son set.`,
  (p, e) => `${p} fait la tête. Le set ${deName(e)} a duré un peu trop longtemps à son goût.`,
  (p, e) => `Accueil glacial pour ${e} : ${p} l'attendait, bras croisés.`,
  (p, e) => `${e}, prépare tes excuses : ${p} a boudé toute la soirée.`,
  (p, e) => `${p} a soupiré très fort quand ${e} a enfin passé la porte.`,
  (p, e) => `Le set était peut-être génial, mais ${p}, elle, n'a pas applaudi.`,
  (p, e) => `${p} a fait la tête ce soir. ${e} dormira-t-il sur le canapé ?`,
  (p, e) => `${e} est rentré tard. ${p} a monté le son… de sa mauvaise humeur.`,
  (p, e) => `${e} a tenté un « Chérie, je suis rentré ! ». ${p} a répondu d'un silence assourdissant.`,
  (p, e) => `${p} a éteint la lumière en entendant ${e} arriver. Message reçu : pas ce soir.`,
  (p, e) => `${e} a eu droit au remix version longue des reproches de ${p}. Pas de quoi faire danser une salle.`,
  (p, e) => `${p} a mis ses écouteurs en entendant ${e} rentrer. Lui aussi sait ce que c'est, ne plus rien entendre…`,
];
const WAIT_OPTS = { attend:'Prism attend', rale:'Prism râle', livre:'Prism se fait livrer' };
const DOOR_OPTS = {
  merci:    '« Merci pour la pizza, bonne soirée. »',
  lingerie: '« En espérant que cette avant-première de mon partenariat lingerie vous a plu. »',
  occupee:  "Le livreur livrera autre chose qu'une pizza. Echo n'avait qu'à être à l'heure. Il peut attendre un peu devant la porte. Prism est occupée.",
};
const DOOR_RECAP = {
  merci:    'Prism a pris la pizza et souhaité bonne soirée au livreur',
  lingerie: 'Prism a ouvert au livreur en avant-première lingerie',
  occupee:  "Prism s'est occupée du livreur, Echo a attendu devant la porte",
};
// Notifications pour Echo selon l'accueil réservé au livreur.
const DELIVERY_GUY = 'Le livreur';
const DOOR_LINES = {
  lingerie: [
    (p, e) => `Le livreur est arrivé avant ${e}. ${p} lui a ouvert en lingerie… pour l'avant-première de son partenariat.`,
    (p, e) => `${e}, tu étais en retard : c'est le livreur qui a eu la primeur de la nouvelle lingerie de ${p}.`,
    (p, e) => `Le livreur a failli lâcher la pizza : ${p} a ouvert la porte en dentelle.`,
    (p, e) => `${p} a testé sa lingerie de partenariat sur le livreur. Verdict : il a oublié de rendre la monnaie.`,
    (p, e) => `Pourboire de luxe pour le livreur ce soir : une avant-première lingerie signée ${p}.`,
    (p, e) => `Pendant ${queName(e)} rangeait ses platines, le livreur découvrait la nouvelle collection de ${p}. En exclusivité.`,
    (p, e) => `Le livreur est reparti sans demander de signature. Il avait vu bien assez de ${p} comme ça.`,
    (p, e) => `${p} a ouvert en nuisette transparente. Le livreur notera cette adresse en favori.`,
    (p, e) => `Le livreur est reparti les joues en feu. ${p}, elle, a jugé la séance photo du partenariat très réussie.`,
    (p, e) => `${e} n'aura vu que le carton de pizza. Le livreur, lui, a vu tout le reste.`,
    (p, e) => `${p} a signé le bon de livraison en se penchant bien bas. Le livreur n'a pas regardé le stylo.`,
    (p, e) => `Bas résille, porte-jarretelles, sourire en coin : ${p} a fait de la livraison de ce soir un défilé privé.`,
    (p, e) => `${p} a demandé au livreur son avis sur sa tenue, en tournant lentement sur elle-même. Il n'a pas trouvé ses mots.`,
    (p, e) => `Le livreur a mis trois tentatives à rendre la monnaie. ${p} n'avait presque rien sur elle, et ça l'a déconcentré.`,
    (p, e) => `Quand ${e} est enfin arrivé, le livreur croisait dans l'escalier, l'air hagard. Il venait de voir l'avant-première.`,
  ],
  occupee: [
    (p, e) => `${e} est rentré trop tard. Porte close : ${p} est occupée avec le livreur. Patience…`,
    (p, e) => `${e} attend devant la porte. Derrière, le livreur livre autre chose qu'une pizza à ${p}.`,
    (p, e) => `La pizza refroidit, ${e} aussi, sur le palier. ${p} et le livreur, eux, ont chaud.`,
    (p, e) => `${e}, tu n'avais qu'à être à l'heure. ${p} a décidé de se faire livrer… autrement.`,
    (p, e) => `Sur le palier, ${e} entend tout. Le livreur ne se presse pas, et ${p} ne lui demande pas de le faire.`,
    (p, e) => `${p} a gardé le livreur un peu plus longtemps que prévu. ${e} a fait le pied de grue devant chez lui.`,
    (p, e) => `${e} a frappé. Derrière la porte, seuls des gémissements lui ont répondu. Il s'est assis sur les marches.`,
    (p, e) => `Le scooter du livreur est toujours garé en bas. ${e} l'a regardé longtemps en attendant que la porte s'ouvre.`,
    (p, e) => `La porte s'est enfin ouverte : le livreur est sorti, chemise de travers, et a salué ${e} d'un signe de tête.`,
    (p, e) => `${e} a eu tout le temps de regretter son dernier morceau. Derrière la porte, ${p} ne regrettait rien.`,
    (p, e) => `${e} a reconnu le rythme à travers la porte. Ce n'était pas un de ses sets, mais ça montait aussi fort.`,
    (p, e) => `La pizza est posée par terre dans l'entrée. Le livreur, lui, a été invité bien plus loin.`,
    (p, e) => `${e} a envoyé un message : « Je suis devant. » Réponse de ${p} vingt minutes plus tard : « Encore un peu. »`,
    (p, e) => `Le livreur avait promis d'être rapide. Pour une fois, il a pris tout son temps avec ${p}.`,
    (p, e) => `Quand ${p} a enfin ouvert à ${e}, elle était décoiffée, essoufflée, et parfaitement satisfaite. La pizza était froide.`,
    (p, e) => `${p} était si serrée que le livreur n'a pas tenu longtemps. Il a joui en elle.`,
    (p, e) => `${e}, la féminité de ${p} a eu raison du livreur : trop étroite, il s'est laissé aller en elle.`,
    (p, e) => `Le livreur a juré qu'il n'avait jamais connu une cliente aussi étroite. Il a joui en ${p} dans la foulée.`,
    (p, e) => `${p} a contracté au bon moment. Le livreur a tout donné en elle.`,
    (p, e) => `Livraison spéciale à Solution Nine : ${p} a tout reçu, jusqu'à la dernière goutte.`,
    (p, e) => `Cambrée sur le carton de pizza, ${p} s'est fait prendre en levrette par le livreur jusqu'à ce qu'il jouisse au fond d'elle.`,
    (p, e) => `Livraison terminée… en ${p}. Le livreur n'a pas pris la peine de se retirer.`,
    (p, e) => `${e}, le livreur est reparti groggy. ${p} ne l'a pas lâché avant qu'il jouisse en elle.`,
    (p, e) => `${e}, ta copine a été remplie ce soir. Et pas de pizza.`,
    (p, e) => `Le livreur a terminé sa course en ${p}. ${e}, tu trouveras la preuve en rentrant.`,
  ],
};
const mins = m => m < 60 ? `${m} min` : `1 h ${String(m - 60).padStart(2, '0')}`;
const djSalt = 0;
const djTimes = () => { const k = 'dj:' + keyOf(rpDay) + (djSalt ? ':' + djSalt : ''); const r = x => 20 + Math.floor(seeded(k + x) * 61);   // 20 min … 1 h 20
  let del = r(':livreur'), dj = r(':echo'); if (del === dj) del = Math.min(80, del + 5) === dj ? del - 5 : Math.min(80, del + 5);
  return { del, dj, djFirst: dj < del }; };
// Prism ne voit le retour tardif que si elle n'avait pas déjà validé sa journée quand Echo l'a coché.
const djLate = () => { const e = state[DJ.dj], p = state[DJ.partner];
  return !!(e.set && e.setLate && !(p.doneAt && p.doneAt < e.lateAt)); };
const djLine = id => {
  if (id === DJ.dj && state[id].set) return `<p class="where">${icon('disc')}<span>Set ce soir${state[id].setLate ? ' · retour tardif' : ''}</span></p>`;
  if (id !== DJ.partner || !djLate()) return '';
  const p = state[id], bits = [`${nameOf(DJ.dj)} est rentré tard après son set`];
  if (p.wait === 'attend') bits.push(`${nameOf(id)} l'a attendu`);
  if (p.wait === 'rale') bits.push(`${nameOf(id)} a râlé`);
  if (p.wait === 'livre') { const t = djTimes();
    bits.push(t.djFirst ? `${nameOf(DJ.dj)} est arrivé en premier, la livraison a suivi` : `le livreur est arrivé avant ${nameOf(DJ.dj)}`);
    if (!t.djFirst && p.door) bits.push(DOOR_RECAP[p.door]); }
  return `<p class="where">${icon(p.wait === 'livre' ? 'delivery' : 'disc')}<span>${esc(bits.join(' · '))}</span></p>`;
};
// Porte ouverte au livreur : Echo est prévenu (lingerie, ou attente sur le palier) ; « occupée » = nuit chaude avec le livreur.
const setDoor = (id, door) => {
  const d = keyOf(rpDay), s = state[id];
  dropNews(['door:' + d + ':lingerie', 'door:' + d + ':occupee']);
  if (s.door === 'occupee' && door !== 'occupee' && nightOf(id).with === DELIVERY_GUY) setNight(id, false);
  s.door = door;
  if (DOOR_LINES[door]) { const k = 'door:' + d + ':' + door; pushNews(DJ.dj, pickLine(DOOR_LINES[door], k)(nameOf(id), nameOf(DJ.dj)), k, id); }
  if (door === 'occupee') setNight(id, true, DELIVERY_GUY);
};
const djBlock = id => {
  const s = state[id];
  if (id === DJ.dj) return `<section><h2>Set du soir</h2>
    <label class="act"><input type="checkbox" id="dj-set-${id}" ${s.set ? 'checked' : ''}>${icon('disc')}<span>${nameOf(id)} mixe ce soir</span></label>
    ${s.set ? `<label class="act"><input type="checkbox" id="dj-late-${id}" ${s.setLate ? 'checked' : ''}>${icon('nuit')}<span>Rentre tard après le set</span></label>` : ''}</section>`;
  if (id !== DJ.partner || !djLate()) return '';
  const t = djTimes();
  return `<section><h2>${nameOf(DJ.dj)} rentre tard</h2>
    <p class="reserved">${nameOf(DJ.dj)} a fait un set ce soir et rentre tard. Que fait ${nameOf(id)} ?</p>
    ${Object.entries(WAIT_OPTS).map(([k, l]) => `<label class="act"><input type="radio" name="dj-wait-${id}" data-wait="${k}" ${s.wait === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}
    ${s.wait === 'livre' ? `<div class="delivery">
      <p class="where">${icon('delivery')}<span>Livreur : ${mins(t.del)} · ${nameOf(DJ.dj)} : ${mins(t.dj)}</span></p>
      ${t.djFirst ? `<p class="reserved">${nameOf(DJ.dj)} arrive en premier. Votre livraison suivra après.</p>`
        : `<p class="reserved">Le livreur arrive en premier ! ${nameOf(id)} lui ouvre…</p>
          ${Object.entries(DOOR_OPTS).map(([k, l]) => `<label class="act"><input type="radio" name="dj-door-${id}" data-door="${k}" ${s.door === k ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}`}
    </div>` : ''}</section>`;
};
// Jours de travail récurrents de Khopses : ces soirs-là, Viggo ne peut pas cocher une nuit avec elle.
const WORKDAYS = { khopses: new Set() };   // 1 = lundi … 7 = dimanche
const DAY_NAMES = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const weekday = d => (d.getDay() + 6) % 7 + 1;
const worksTonight = id => !!WORKDAYS[id]?.has(weekday(rpDay));
// Un jour de travail de Khopses, ni Viggo ni Khopses ne peuvent cocher leur nuit ensemble (dans les deux sens).
const busyOf = (id, w) => !w || !isChar(w) ? null : CLIENT_PARTNER[w] === id && worksTonight(w) ? w : CLIENT_PARTNER[id] === w && worksTonight(id) ? id : null;
const blockedWith = (id, w) => !!busyOf(id, w);
// Personnage dont la nuit chaude est déjà notée avec un client ou un PNJ : on ne la lui retire pas depuis une autre fiche
// (Viggo qui coche sa nuit alors que Khopses est avec un client effaçait la nuit de Khopses).
const takenBy = (id, w) => { const t = w && isChar(w) ? nightsBy[w] : null; return t?.hot && t.with && t.with !== id && !isChar(t.with) ? t.with : null; };
// Partenaire proposé d'office : seulement s'il est libre ce soir-là.
const freePartner = id => { const p = partnerOf(id); return p && !blockedWith(id, p) && !takenBy(id, p) && !(nightsBy[p]?.hot && nightsBy[p].with && nightsBy[p].with !== id) ? p : null; };
const workdaysBlock = id => !WORKDAYS[id] ? '' : `<section><h2>Jours de travail</h2>
  <div class="place-list" role="group" aria-label="Jours de travail récurrents">${DAY_NAMES.map((d, i) => `<button type="button" data-workday="${i + 1}" aria-pressed="${WORKDAYS[id].has(i + 1)}">${d}</button>`).join('')}</div>
  <p class="reserved">${worksTonight(id) ? `${nameOf(id)} travaille ce soir : pas de nuit possible avec ${nameOf(CLIENT_PARTNER[id])}.` : `Ces soirs-là, pas de nuit possible avec ${nameOf(CLIENT_PARTNER[id])}.`}</p>
</section>`;
const isKhurdan = id => isChar(id) && C.find(c => c.id === id).groups.includes('Khurdans');
const nightLinesFor = (a, b) => [...NIGHT_LINES, ...(isKhurdan(a) && isKhurdan(b) ? NIGHT_LINES_KHURDAN : [])];
// Nuit sans protection : Jynette en est toujours avertie, quel que soit le joueur qui l'a cochée.
const RISK_LINES = [
  (f, m) => `${f} a-t-elle rencontré un champion parmi les compétiteurs de ${m} ?`,
  (f, m) => `${m} ne s'est pas protégé : la course est lancée chez ${f}…`,
  (f, m) => `Les petits nageurs de ${m} ont tenté leur chance chez ${f} cette nuit.`,
  (f, m) => `Faut-il prévoir un berceau pour ${f} ? ${m} ne s'est pas protégé.`,
  (f, m) => `Loterie de la nuit : ${f} a-t-elle tiré le bon numéro avec ${m} ?`,
  (f, m) => `${m} a joué sans filet avec ${f}. Réponse dans neuf lunes ?`,
  (f, m) => `Un petit ${m} est-il en route chez ${f} ?`,
  (f, m) => `Pas de bouclier pour ${m} cette nuit : ${f} gardera-t-elle un souvenir durable ?`,
  (f, m) => `${m} a semé sans compter chez ${f}. La récolte sera-t-elle bonne ?`,
];
const JYNETTE = 'elle';
// Retire les nouvelles du jour devenues fausses (nuit annulée, partenaire changé, protection cochée).
const dropNews = keys => { for (let i = NEWS.length - 1; i >= 0; i--) if (keys.includes(NEWS[i].key)) NEWS.splice(i, 1); window.RP_SYNC?.dropNews(keys); };
// ---------- Activités communes : d'autres personnages cochés sur une activité (withActs[activité] = [ids]) ----------
// Le joueur de l'autre personnage reçoit une nouvelle (verte) ; sur la fiche mentionnée, l'activité peut être reprise
// d'un geste, avant comme après la validation (comme dans Iloh Khurdan).
// Personnages propres à Iloh Khurdan (sans fiche ici) : proposés sur les fiches recopiées dans Iloh.
// Liste tenue à jour par le service du VPS (iloh/_noms/months/liste) ; celle-ci sert en attendant.
const ILOH_ONLY = { shiruun:'Shiruun', djokhodthai:'Djokhodthai', buyan:'Buyan', cheyenne:'Cheyenne', taivan:'Taivan',
  altan:'Altan', henbilee:'Henbilee', boroo:'Boroo', reaksa:'Reaksa', tsewang:'Tsewang', sheyen:'Sheyen', qaikagan:'Qaikagan', uranchimeg:'Uranchimeg' };
const setIlohOnly = chars => { if (!chars || typeof chars !== 'object' || !Object.keys(chars).length) return;
  Object.keys(ILOH_ONLY).forEach(k => delete ILOH_ONLY[k]);
  Object.entries(chars).forEach(([k, v]) => { if (!isChar(k) && typeof v?.name === 'string') ILOH_ONLY[k] = v.name; }); };
// Personnages propres à S9 Interact' (Joy, Tala, Aaron, Yololo) : proposés sur les fiches d'Echo et Prism.
// Liste tenue à jour par le service s9-miroir (s9/_noms/months/liste) ; celle-ci sert en attendant.
const S9_ONLY = { joy:'Joy', tala:'Tala', aaron:'Aaron', yololo:'Yololo' };
const setS9Only = chars => { if (!chars || typeof chars !== 'object' || !Object.keys(chars).length) return;
  Object.keys(S9_ONLY).forEach(k => delete S9_ONLY[k]);
  Object.entries(chars).forEach(([k, v]) => { if (!isChar(k) && typeof v?.name === 'string') S9_ONLY[k] = v.name; }); };
const isIlohOnly = x => typeof x === 'string' && !isChar(x) && (Object.hasOwn(ILOH_ONLY, x) || Object.hasOwn(S9_ONLY, x));
const withOf = (wa, l) => (wa?.[l] || []).filter(x => isChar(x) || isIlohOnly(x));
const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
const withTxt = (wa, l) => (w => w.length ? ' avec ' + andList(w.map(nameOf)) : '')(withOf(wa, l));
const withKey = (id, other, l) => 'with:' + keyOf(rpDay) + ':' + id + ':' + other + ':' + l;
const canShareAct = l => l !== 'Voyage' && !isPrivateAct(l);
// Mots qui font cocher d'office « Activité intime » quand on crée une activité (la case reste modifiable à la main).
const INTIME_WORDS = /(?<!\p{L})(sexe|sexuel|coquin|coquine|câlin|calin|ébats|ebats|faire l'amour|fait l'amour|nuit d'amour|érotique|erotique|intime|caresses?|galipettes?|gâterie|gaterie|luxure|charnel|charnelle|orgasme|déshabill|deshabill|préliminaires|preliminaires|strip|nu|nue|nus|nues|sensuel|sensuelle|libertin|plaisir)(?!\p{L})/iu;
const looksIntime = v => INTIME_WORDS.test(v);
// Marque (ou démarque) une activité comme intime ; les personnages notés dessus sont retirés.
const setPrivAct = (l, on) => { if (on) { PRIV_ACTS.add(l); C.forEach(c => { if (state[c.id]?.withActs?.[l]) clearWith(c.id, l); }); }
  else { PRIV_ACTS.delete(l); C.forEach(c => { if (state[c.id]?.privWith?.[l]) clearPrivWith(c.id, l); }); } };
// ---------- Activité intime « avec » : comme la nuit chaude, le personnage lié (et les amants), ou un autre personnage / PNJ ----------
// s.privWith[activité] = [identifiants ou noms]. Reste dans Journée RP (jamais recopié dans Iloh). Nouvelle rose pour l'autre joueur.
const canPrivWith = l => isPrivateAct(l) && !/^Sexe avec /.test(l) && l !== 'Plaisir en solo sur Moonstone';
const privOf = (pw, l) => (pw?.[l] || []).filter(x => typeof x === 'string' && x);
const privTxt = (pw, l) => (w => w.length ? ' avec ' + andList(w.map(whoLabel)) : '')(privOf(pw, l));
const privKey = (id, other, l) => 'iact:' + keyOf(rpDay) + ':' + id + ':' + other + ':' + l;
const privOtherOpen = new Set();   // champ « Autre » ouvert (le temps de la session)
const privExtra = {};   // 'id:activité' → noms ajoutés par « Autre… » (restent proposés le temps de la session)
const setPrivWith = (id, l, other, on, quiet = false) => {
  const s = state[id], cur = privOf(s.privWith, l).filter(x => x !== other);
  if (on) cur.push(other);
  s.privWith ||= {};
  if (cur.length) s.privWith[l] = cur; else delete s.privWith[l];
  if (on && !quiet && isChar(other)) notify(id, other, `${nameOf(id)} a noté « ${l} » avec ${nameOf(other)}.`, privKey(id, other, l));
  else if (!on) dropNews([privKey(id, other, l)]);
};
const clearPrivWith = (id, l) => { const s = state[id]; privOf(s.privWith, l).forEach(o => dropNews([privKey(id, o, l)])); if (s.privWith) delete s.privWith[l]; };
const privChoices = id => [...new Set([partnerOf(id), ...loversOf(id)].filter(Boolean))];
const privPickHtml = (id, label) => { const sel = privOf(state[id].privWith, label), opts = [...new Set([...privChoices(id), ...(privExtra[id + ':' + label] || []), ...sel])], k = id + ':' + label;
  return `<details class="with-pick priv-pick" data-with-fold="${esc(label)}" ${withOpen.has(k) ? 'open' : ''}>
    <summary>${icon('lips')}<span>${sel.length ? 'Avec ' + esc(andList(sel.map(whoLabel))) : 'Avec d\'autres personnages ?'}</span></summary>
    <div class="place-list subs" role="group" aria-label="Avec qui ?">${opts.map(x => `<button type="button" data-priv-act="${esc(label)}" data-priv-with="${esc(x)}" aria-pressed="${sel.includes(x)}">${esc(whoLabel(x))}</button>`).join('')}
      <button type="button" data-priv-other="${esc(label)}" aria-pressed="${privOtherOpen.has(k)}">Autre…</button></div>
    ${privOtherOpen.has(k) ? `<div class="special-row"><input type="text" data-priv-name="${esc(label)}" enterkeyhint="done" autocapitalize="words" placeholder="Nom d'un personnage ou d'un PNJ"><button type="button" class="btn" data-priv-add="${esc(label)}">Ajouter</button></div>` : ''}</details>`; };
const privToggle = a => /^Sexe avec /.test(a) || a === 'Plaisir en solo sur Moonstone' ? '' : `<button type="button" class="link small ico-btn priv-btn" data-priv="${esc(a)}" aria-pressed="${PRIV_ACTS.has(a)}" title="${PRIV_ACTS.has(a) ? 'Intime : la rendre ordinaire' : 'Marquer comme intime'}" aria-label="${PRIV_ACTS.has(a) ? 'Ne plus marquer' : 'Marquer'} ${esc(a)} comme intime">${icon('lips')}</button>`;
const withOpen = new Set();   // sélecteurs « Avec d'autres personnages ? » ouverts (le temps de la session)
const setWith = (id, l, other, on, quiet = false) => {
  const s = state[id], cur = new Set(withOf(s.withActs, l));
  on ? cur.add(other) : cur.delete(other);
  s.withActs ||= {};
  if (cur.size) s.withActs[l] = [...cur]; else delete s.withActs[l];
  if (on && !quiet) notify(id, other, `${nameOf(id)} a noté « ${l} » avec ${nameOf(other)}.`, withKey(id, other, l));
  else if (!on) dropNews([withKey(id, other, l)]);
};
const clearWith = (id, l) => { const s = state[id]; withOf(s.withActs, l).forEach(o => dropNews([withKey(id, o, l)])); if (s.withActs) delete s.withActs[l]; if (s.withFrom) delete s.withFrom[l]; };
const withPickHtml = (id, label) => { const ids = withOf(state[id].withActs, label);
  return `<details class="with-pick" data-with-fold="${esc(label)}" ${withOpen.has(id + ':' + label) ? 'open' : ''}>
    <summary>${icon('users')}<span>${ids.length ? 'Avec ' + esc(andList(ids.map(nameOf))) : 'Avec d\'autres personnages ?'}</span></summary>
    ${withGroups(id).map(g => `${g.h ? `<p class="with-h">${g.h}</p>` : ''}<div class="place-list subs" role="group" aria-label="${g.h || 'Personnages présents'}">${g.list
      .map(x => `<button type="button" data-share-act="${esc(label)}" data-share="${x.id}" aria-pressed="${ids.includes(x.id)}">${esc(x.name)}</button>`).join('')}</div>`).join('')}</details>`; };
// Choix proposés, par cercle : les personnages recopiés dans Iloh (Khurdans et Davaajav) entre eux, plus ceux propres à Iloh ;
// Echo et Prism ensemble, plus ceux propres à S9 Interact' ; Viggo et Khopses ensemble ; les personnages principaux entre eux.
const WITH_CIRCLES = () => [ILOH_MIRROR, ['echo', 'prism'], ['viggo', 'khopses'], ['eoor', 'yasmeen'], ['unegen', 'hokkyoku']];
const withGroups = id => {
  const byName = (a, b) => a.name.localeCompare(b.name, 'fr'), circle = WITH_CIRCLES().find(k => k.includes(id));
  const here = C.filter(x => x.id !== id && (!circle || circle.includes(x.id))).sort(byName);
  const dst = destOf(id), iloh = dst ? Object.entries(dst.only).map(([k, name]) => ({ id: k, name })).sort(byName) : [];
  return iloh.length ? [{ h: '', list: here }, { h: dst.group, list: iloh }] : [{ h: '', list: here }];
};
// Activités où un autre personnage (fiche validée) a mentionné celui-ci aujourd'hui.
const sharedActsOf = id => C.filter(x => x.id !== id && state[x.id]?.done).flatMap(x => [
  ...Object.entries(state[x.id].withActs || {}).filter(([l, ids]) => ids.includes(id) && state[x.id].checked?.has(l) && !state[x.id].withFrom?.[l])
    .map(([l, ids]) => ({ from: x.id, act: l, others: ids.filter(o => o !== id && isChar(o)) })),
  ...Object.entries(state[x.id].privWith || {}).filter(([l, ids]) => Array.isArray(ids) && ids.includes(id) && state[x.id].checked?.has(l) && !state[x.id].withFrom?.[l])
    .map(([l, ids]) => ({ from: x.id, act: l, priv: true, others: ids.filter(o => o !== id) }))]);
const sharedActsHtml = (id, canJoin) => {
  const L = sharedActsOf(id); if (!L.length) return '';
  return `<div class="shared-acts"><p class="shared-h">${icon('users')}Activités communes du jour</p>${L.map(a => `<div class="shared-item"><span>${esc(nameOf(a.from))} a noté « ${esc(a.act)} » avec ${esc(andList([nameOf(id), ...a.others.map(whoLabel)]))}.</span>
    ${canJoin ? state[id].checked.has(a.act) ? '<small class="joined">✓ Sur la fiche</small>' : `${joinPickHtml(id, a)}<button type="button" class="join-btn" data-join-from="${a.from}" data-join-act="${esc(a.act)}">${icon('plus')}L'ajouter à la fiche ${deName(nameOf(id))}</button>` : ''}</div>`).join('')}</div>`;
};
// Reprend l'activité d'un autre personnage : cochée (en activité spéciale si elle n'est pas dans la liste), mêmes moments, mêmes personnages.
// Avant de reprendre une activité commune, on peut retirer des personnages proposés (l'auteur reste toujours).
const joinSkip = {};   // 'personnage|auteur|activité' → personnages retirés
const joinSkipOf = (id, from, l) => joinSkip[id + '|' + from + '|' + l] ||= new Set();
const joinPickHtml = (id, a) => { if (!a.others.length) return ''; const skip = joinSkipOf(id, a.from, a.act);
  return `<div class="join-pick" role="group" aria-label="Avec qui ?"><small>Avec :</small><span class="join-fixed">${esc(nameOf(a.from))}</span>${a.others.map(o =>
    `<button type="button" data-jp-who="${esc(o)}" data-jp-from="${a.from}" data-jp-act="${esc(a.act)}" aria-pressed="${!skip.has(o)}">${esc(whoLabel(o))}</button>`).join('')}</div>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-jp-who]'); if (!b || !isChar(current)) return;
  const skip = joinSkipOf(current, b.dataset.jpFrom, b.dataset.jpAct), w = b.dataset.jpWho; skip.has(w) ? skip.delete(w) : skip.add(w);
  const y = window.scrollY; renderChar(current); window.scrollTo({ top: y }); });
const joinAct = (id, from, l) => {
  const skip = joinSkipOf(id, from, l);
  const s = state[id], c = C.find(x => x.id === id);
  if (!allActs(c).includes(l) && !s.specials.includes(l)) s.specials.push(l);
  s.checked.add(l);
  if (!s.slots[l] && state[from].slots?.[l]?.length) s.slots[l] = [...state[from].slots[l]];
  if (isPrivateAct(l)) {   // activité intime : seulement le personnage qui l'a notée (et ses autres partenaires)
    const told = new Set([playerOf(id)]);
    (s.withFrom ||= {})[l] = from;
    [from, ...privOf(state[from].privWith, l).filter(o => o !== id && !skip.has(o))].forEach(o => { setPrivWith(id, l, o, true, o !== from || told.has(playerOf(o))); if (isChar(o)) told.add(playerOf(o)); });
    window.RP_SYNC?.save?.(); return;
  }
  const told = new Set([playerOf(id)]);   // une seule nouvelle par joueur
  // Reprise : seul l'auteur est prévenu ; les autres personnages ont déjà eu la proposition de l'auteur (pas de nouvelle proposition).
  (s.withFrom ||= {})[l] = from;
  [from, ...withOf(state[from].withActs, l).filter(o => o !== id && !skip.has(o))].forEach(o => { setWith(id, l, o, true, o !== from || told.has(playerOf(o))); told.add(playerOf(o)); });
  window.RP_SYNC?.save?.();
};
const pairKeys = (a, b) => { const d = keyOf(rpDay); return ['night:' + d + ':' + [a, b].sort().join('+'), 'risk:' + d + ':' + a + ':' + b, 'risk:' + d + ':' + b + ':' + a]; };
const checkRisk = id => {
  const n = nightOf(id); if (!n.hot || !n.with) return;
  const pair = [id, n.with], woman = pair.find(x => isChar(x) && isFem(x)), man = pair.find(x => x !== woman);
  if (!woman || !man) return;
  const unsafe = isChar(man) ? !isFem(man) && !state[man].protect : man !== 'client' && !pnjProtect(woman, man);
  if (!unsafe) return;
  const key = 'risk:' + keyOf(rpDay) + ':' + woman + ':' + man;
  if (NEWS.some(x => x.key === key)) return;
  // Pour Jynette, une seule phrase, claire : « X ne s'est pas protégé. Y est-elle enceinte ? »
  const text = `${whoLabel(man)} ne s'est pas protégé. ${nameOf(woman)} est-elle enceinte ?`;
  NEWS.unshift({ to: JYNETTE, text, charId: woman, key, read: false, src: id });
};
const MS_NEWS = {
  'Rencontre':   (a, b) => `${a} et ${b} se sont rencontrés !`,
  'Fiançailles': (a, b) => `${a} et ${b} sont fiancés !`,
  'Mariage':     (a, b) => `${a} et ${b} se sont mariés !`,
  'Grossesse':   (a, b) => `${a} et ${b} attendent un enfant !`,
  'Naissance':   (a, b) => `Une naissance chez ${a} et ${b} !`,
  'Séparation':  (a, b) => `${a} et ${b} se sont séparés…`,
};
// Toutes les nouvelles ne partent qu'une fois validée la fiche qui les a déclenchées.
// Au moment de partir, une nouvelle doit encore correspondre à la fiche : la nuit a pu changer entre-temps,
// y compris depuis la fiche de l'autre joueur (Viggo qui coche sa nuit avec Khopses, par exemple).
const newsStillTrue = n => {
  const [kind, d, who] = String(n.key).split(':');
  if (d !== keyOf(rpDay) || !who) return true;
  if (kind === 'client') return nightOf(who).hot && nightOf(who).with === 'client';
  if (kind === 'call') return nightOf(who).hot && nightOf(who).with === 'client' && !!state[who]?.callPartner;
  if (kind === 'night') { const [a, b] = who.split('+'); return !!b && nightOf(a).hot && nightOf(a).with === b; }
  return true;
};
const newsReady = n => !n.src || (!!state[n.src]?.done && newsStillTrue(n));
const myNews = () => NEWS.filter(n => n.to === me && newsReady(n));
// Nouvelles reçues pendant la journée RP en cours (elle commence à 5 h), lues ou non : historique du jour.
const newsOfToday = () => myNews().filter(n => n.at && sameDay(new Date(n.at - 5 * 3600e3), rpDay)).sort((a, b) => b.at - a.at);
const newsHour = n => new Date(n.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const canEdit = id => C.find(c => c.id === id)?.player === me;
const shown = c => (filter === 'all' || c.player === filter) && (groupFilter === 'all' || c.groups.includes(groupFilter));
const root = document.documentElement;
// ---------- Boutons flèches : remonter tout en haut, descendre tout en bas (au-dessus du menu sur téléphone) ----------
const initScrollBtns = () => {
  if (document.querySelector('.scroll-btns')) return;
  const box = document.createElement('div'); box.className = 'scroll-btns';
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  box.innerHTML = `<button type="button" id="scroll-top" title="Tout en haut" aria-label="Remonter tout en haut">${arrow('M12 19V5M5 12l7-7 7 7')}</button>
    <button type="button" id="scroll-bottom" title="Tout en bas" aria-label="Descendre tout en bas">${arrow('M12 5v14M5 12l7 7 7-7')}</button>`;
  document.body.appendChild(box);
  const up = box.querySelector('#scroll-top'), down = box.querySelector('#scroll-bottom');
  const fast = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: fast }));
  down.addEventListener('click', () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: fast }));
  let t = 0;
  const update = () => { cancelAnimationFrame(t); t = requestAnimationFrame(() => {
    const nav = document.querySelector('.nav'), r = nav?.getBoundingClientRect();
    const atBottom = r && r.height && r.bottom >= innerHeight - 2 && r.width >= innerWidth * .9;   // menu en bas (téléphone)
    box.style.setProperty('--fab-bottom', `${(atBottom ? r.height : 0) + 12}px`);
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    up.hidden = y < 300; down.hidden = max - y < 300;
  }); };
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
  new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
  update();
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', initScrollBtns) : initScrollBtns();
const esc = s => s.replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const vars = t => `--c-bg:${t.bg};--c-gold:${t.gold};--c-text:${t.text};--c-dim:${t.dim};--c-rule:${t.rule};--c-display:${t.display}`;
// La journée RP bascule à 5 h : avant 5 h, on est encore « hier ».
const rpDay = new Date(Date.now() - 5 * 3600e3);
const today = rpDay.toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' });
const dayKey = `${rpDay.getFullYear()}-${rpDay.getMonth() + 1}-${rpDay.getDate()}`;

// Calendrier éorzéen : une lune par mois réel, en alternance astrale / ombrale.
const moonIndex = rpDay.getMonth() + 1;                 // 1 à 12
const moonNum = Math.ceil(moonIndex / 2);
const moonKind = moonIndex % 2 ? 'astrale' : 'ombrale';
const ord = (n, fem) => n === 1 ? (fem ? '1re' : '1er') : n + 'e';
const eorzeaDate = `${ord(rpDay.getDate())} soleil de la ${ord(moonNum, true)} lune ${moonKind}`;
// Lunes khurdanes, une par mois réel.
// Silhouettes pleines dans l'esprit des icônes des fiches (couleur d'accent, détails évidés).
const MOON_ICONS = {
 "brebis": "<circle cx=\"8.6\" cy=\"12.2\" r=\"3.4\"/><circle cx=\"12\" cy=\"10.4\" r=\"3.6\"/><circle cx=\"15\" cy=\"12.6\" r=\"3.2\"/><circle cx=\"11.2\" cy=\"14.2\" r=\"3.2\"/><ellipse cx=\"18.6\" cy=\"10.6\" rx=\"2.4\" ry=\"2.9\" transform=\"rotate(25 18.6 10.6)\"/><path d=\"M16.9 9.2l-1.7-1.4 2.2-.3z\"/><path d=\"M8 15.5h1.6v5H8zM14 15.5h1.6v5H14z\"/><circle cx=\"19.2\" cy=\"10\" r=\".55\" style=\"fill:var(--bg)\"/>",
 "louve": "<path d=\"M4.5 21 6.3 13.4 5.2 5l3.6 3.6L10.6 3.6l1.8 5.6 6.4 2.6 2.7 1.4-1.2 1.8-5.8.8-1.6 2.2.4 3z\"/><circle cx=\"13.3\" cy=\"10.6\" r=\".7\" style=\"fill:var(--bg)\"/><path d=\"M7.6 14.2c1 .9 2 1.3 3.2 1.4M7.3 17c1.1.8 2.2 1.1 3.4 1.1\" fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\".8\" stroke-linecap=\"round\"/>",
 "irbis": "<ellipse cx=\"11\" cy=\"12.6\" rx=\"6.2\" ry=\"3.2\"/><circle cx=\"18.2\" cy=\"10.4\" r=\"2.7\"/><path d=\"M16.6 8.3l.4-1.9 1.4 1.2zM19 8l1.2-1.4.3 1.9z\"/><path d=\"M6.6 14h1.8v5.6H6.6zM13.6 14h1.8v5.6h-1.8z\"/><path d=\"M5.2 12.6C2 13.5 1.4 17 3.4 19.2c1.6 1.7 4 1.4 4.6.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"19.2\" cy=\"10\" r=\".55\" style=\"fill:var(--bg)\"/><g style=\"fill:var(--bg)\"><circle cx=\"9\" cy=\"11.6\" r=\".75\"/><circle cx=\"11.6\" cy=\"13.2\" r=\".75\"/><circle cx=\"13.6\" cy=\"11.4\" r=\".75\"/><circle cx=\"7.4\" cy=\"13.4\" r=\".6\"/></g>",
 "aigle": "<circle cx=\"12\" cy=\"5.4\" r=\"2\"/><path d=\"M13.7 5l1.7.7-1.5.9z\"/><path d=\"M10.2 7.4h3.6l.6 7.2L12 16.4l-2.4-1.8z\"/><path d=\"M10.4 8.4C7.6 6.6 4.4 6.2 1.2 7.4l1.4 1.2-1 1 1.8.6-.8 1.2 2.2.2-.4 1.2c2.2-.6 4.2-1.2 6 -1zM13.6 8.4c2.8-1.8 6-2.2 9.2-1l-1.4 1.2 1 1-1.8.6.8 1.2-2.2.2.4 1.2c-2.2-.6-4.2-1.2-6-1z\"/><path d=\"M10 15l-1.2 4.4 3.2-1 3.2 1L14 15z\"/><circle cx=\"12.6\" cy=\"5\" r=\".5\" style=\"fill:var(--bg)\"/>",
 "jument": "<path d=\"M8.2 21.6c-.2-3.6.6-6.4 2-8.6l-4.4.5C4.3 13.6 3.2 12.8 3.3 11.5c0-.8.5-1.4 1.1-1.8l5.9-4.6.5-2.6 2.1 1.9c3.9.3 6.9 3.6 6.9 8.4 0 3.4-.9 6.3-1.6 8.8Z\"/><circle cx=\"10.4\" cy=\"8.6\" r=\".9\" style=\"fill:var(--bg)\"/><path d=\"M13.6 4.6c2 .6 3.6 2.4 4.2 4.8M15 4.2c2.4.9 3.9 3.1 4.2 5.6\" fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\".8\" stroke-linecap=\"round\"/>",
 "luciole": "<circle cx=\"12\" cy=\"5.4\" r=\"1.7\"/><path d=\"M11.2 4 9.4 1.6M12.8 4l1.8-2.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-linecap=\"round\"/><ellipse cx=\"12\" cy=\"10.4\" rx=\"2.4\" ry=\"3.4\"/><ellipse cx=\"7.6\" cy=\"10.4\" rx=\"3.6\" ry=\"1.7\" transform=\"rotate(-25 7.6 10.4)\"/><ellipse cx=\"16.4\" cy=\"10.4\" rx=\"3.6\" ry=\"1.7\" transform=\"rotate(25 16.4 10.4)\"/><circle cx=\"12\" cy=\"16.6\" r=\"2.7\"/><path d=\"M12 20.6v1.8M8.4 19.4l-1.2 1.2M15.6 19.4l1.2 1.2M7.6 16.6H6M16.4 16.6H18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-linecap=\"round\"/><path d=\"M12 7.6v5.6\" fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\".7\"/>",
 "abeille": "<ellipse cx=\"9.4\" cy=\"7.4\" rx=\"3\" ry=\"4\" transform=\"rotate(-20 9.4 7.4)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><ellipse cx=\"13.6\" cy=\"7\" rx=\"2.6\" ry=\"3.6\" transform=\"rotate(20 13.6 7)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><ellipse cx=\"11.6\" cy=\"14.4\" rx=\"6.4\" ry=\"4\"/><circle cx=\"18.6\" cy=\"13.8\" r=\"2.4\"/><path d=\"M4.6 14.4 2.4 15l2.4.8z\"/><g fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\"1.3\"><path d=\"M9 10.6v7.6M12.4 10.4v8M15.4 11v6.8\"/></g><circle cx=\"19.4\" cy=\"13.2\" r=\".55\" style=\"fill:var(--bg)\"/>",
 "loutre": "<circle cx=\"18\" cy=\"9.4\" r=\"2.8\"/><circle cx=\"16.4\" cy=\"7\" r=\".9\"/><path d=\"M17.2 11C14 12.6 8.4 13.4 4.2 14.6L1.8 16.4c4.2.7 8.4.6 12.4-.4 2.6-.6 4.4-2.2 5.4-4.4z\"/><circle cx=\"19.2\" cy=\"8.8\" r=\".55\" style=\"fill:var(--bg)\"/><path d=\"M20.4 10.2l2-.4M20.4 10.8l2 .4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".6\" stroke-linecap=\"round\"/><path d=\"M2.5 19.4c1.5-.9 3-.9 4.5 0s3 .9 4.5 0 3-.9 4.5 0 3 .9 4.5 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>",
 "ours": "<path d=\"M3 18.6V13c0-2.5 2-4 5-4 2-.8 5-1 7-.4l2.2-1.4c.8-.6 2.2-.4 2.8.4l1.6 2c.4.6 0 1.2-.6 1.2l-1.4.2c-.2 1.4-.8 2.6-1.6 3.4v4.2h-2.2v-3.2c-2.2.4-4.8.4-6.8 0v3.2H6.8v-3.6c-.8.2-1.4.6-1.6 1.2v2.4z\"/><circle cx=\"17.4\" cy=\"6.8\" r=\"1.2\"/><circle cx=\"19\" cy=\"8.7\" r=\".55\" style=\"fill:var(--bg)\"/>",
 "ecureuil": "<path d=\"M9.6 20.4C3.6 19.6 1.6 13.8 3.4 9.4 5.2 5 10.2 4.4 11.8 7.6 9.2 7.2 7.2 9.2 7.8 12.2c.6 2.6 2.8 3.8 2.4 7z\"/><path d=\"M10.4 20.4c-.4-4 1-7.2 3.4-8.2-.6-1.6 0-3.6 2-4.2l.4-1.8 1.2 1.6c1.8.6 2.8 2 2.4 3.2l-1.6.4c.6 1.6.2 3.6-1 5 .8 1 1.6 2.2 1.4 4z\"/><circle cx=\"17.4\" cy=\"9.6\" r=\".55\" style=\"fill:var(--bg)\"/><path d=\"M6 9.6c.6-1.4 2-2.4 3.4-2.4M5 13c-.2-1 0-2 .4-2.8\" fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\".7\" stroke-linecap=\"round\"/>",
 "mesange": "<circle cx=\"11\" cy=\"12.4\" r=\"5.2\"/><circle cx=\"15.4\" cy=\"8.6\" r=\"3.2\"/><path d=\"M18.3 8.2l2.4.5-2.4.9z\"/><path d=\"M6.8 14.2 2 17.6l1 1.1 5.2-2.4z\"/><ellipse cx=\"15.6\" cy=\"9.6\" rx=\"1.6\" ry=\"1.1\" style=\"fill:var(--bg)\"/><circle cx=\"16.4\" cy=\"7.8\" r=\".5\" style=\"fill:var(--bg)\"/><path d=\"M3 20.4h18M10 17.4l-.6 3M12.6 17.4l.4 3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-linecap=\"round\"/>",
 "chouette": "<path d=\"M6 7 7.8 3.4l2.2 2.6c1.3-.3 2.7-.3 4 0l2.2-2.6L18 7c1.5 2 1.6 5 1 7-.6 4-3.5 7-7 7s-6.4-3-7-7c-.6-2-.5-5 1-7z\"/><circle cx=\"9.4\" cy=\"10.4\" r=\"2.3\" style=\"fill:var(--bg)\"/><circle cx=\"14.6\" cy=\"10.4\" r=\"2.3\" style=\"fill:var(--bg)\"/><circle cx=\"9.4\" cy=\"10.4\" r=\"1\"/><circle cx=\"14.6\" cy=\"10.4\" r=\"1\"/><path d=\"M11.2 12.2h1.6L12 14z\" style=\"fill:var(--bg)\"/><path d=\"M9.6 16.4l1 .8 1-.8M12.4 16.4l1 .8 1-.8M11 18.6l1 .8 1-.8\" fill=\"none\" style=\"stroke:var(--bg)\" stroke-width=\".7\" stroke-linecap=\"round\"/>"
};
const KHURDAN_MOONS = {
  1:["brebis", "Lune de la brebis"],
  2:["louve", "Lune de la louve"],
  3:["irbis", "Lune de l'irbis"],
  4:["aigle", "Lune de l'aigle"],
  5:["jument", "Lune de la jument"],
  6:["luciole", "Lune de la luciole"],
  7:["abeille", "Lune de l'abeille"],
  8:["loutre", "Lune de la loutre"],
  9:["ours", "Lune de l'ours"],
  10:["ecureuil", "Lune de l'écureuil"],
  11:["mesange", "Lune de la mésange"],
  12:["chouette", "Lune de la chouette"],
};
const khurdanMoon = KHURDAN_MOONS[moonIndex];

// Météo du jour : tirage pondéré, identique pour tous les personnages d'un même foyer
// et pour vous deux (graine = date RP + foyer, pas de hasard propre à l'appareil).
const W = {
  clear:  { label:'Temps clair', icon:'midi' },
  fair:   { label:'Beau temps', icon:'aprem' },
  clouds: { label:'Nuageux', icon:'clouds' },
  fog:    { label:'Brouillard', icon:'fog' },
  wind:   { label:'Venteux', icon:'wind' },
  gales:  { label:'Bourrasques', icon:'wind' },
  rain:   { label:'Pluie', icon:'rain' },
  thunder:{ label:'Orages', icon:'thunder' },
  snow:   { label:'Neige', icon:'snow' },
  blizzard:{ label:'Blizzard', icon:'snow' },
};
// Météo « classique » de FFXIV, pour les foyers sans zone précise.
const CLASSIC = { clear:15, fair:35, clouds:20, fog:10, rain:10, wind:5, thunder:5 };
const HOMES = {
  khurdans: { label:"Steppe d'Azim", table:{ clear:25, fair:40, clouds:10, fog:8, rain:7, wind:5, gales:5 } },
  // Solution Nine : temps clair en permanence, entre 20 et 30 degrés.
  s9:       { label:'Solution Nine', table:CLASSIC, fixed:'clear', temp:[20, 30] },
  eoor:     { label:'Noscea', table:CLASSIC },          // climat de base : Noscea (Lisbonne)
  viggo:    { label:'Sombrelinceul', table:CLASSIC },   // climat de base : Sombrelinceul (Paris)
  unegen:   { label:'Hingashi', table:CLASSIC },        // climat de base : Hingashi (Pékin)
};
const weatherOn = {};

// Température du jour, calée sur une ville réelle de référence.
// Dans l'aperçu : normales mensuelles + variation du jour (pas d'accès réseau ici).
// Dans l'appli : relevé réel du jour via Open-Meteo, mis en cache une fois par jour.
const CLIMATE = { // [maxima mensuels], [minima mensuels], °C
  compiegne:   [[6,8,12,15,19,22,24,24,20,15,10,7],        [1,1,3,5,9,12,14,14,11,8,4,2]],
  marrakech:   [[18,20,23,25,29,33,37,37,33,28,23,19],     [6,8,10,12,15,18,21,21,19,15,10,7]],
  varna:       [[6,7,11,16,21,26,29,29,25,19,13,8],         [-1,0,3,8,13,17,20,20,16,11,6,1]],
  erzurum:     [[-4,-2,4,13,18,24,29,29,24,16,7,-1],        [-16,-14,-8,1,5,9,13,13,8,3,-4,-12]],
  arizona:     [[19,21,24,29,34,39,38,37,35,30,23,18],     [5,6,9,12,17,22,25,24,21,15,8,4]],   // Shaaloani (type Tucson)
  cancun:      [[28,28,30,31,32,33,33,33,32,31,29,28],      [20,20,21,23,24,25,25,25,24,23,22,21]],
  jungle:      [[28,30,32,35,35,33,32,32,32,31,29,28],      [18,18,20,22,23,23,22,22,22,21,20,18]],
  kyoto:       [[9,10,14,20,25,28,32,33,29,23,17,12],        [1,1,4,9,14,19,23,24,20,13,7,3]],
  tehran:      [[8,11,16,22,28,34,37,35,31,24,16,10],       [1,3,7,12,17,22,25,24,20,14,7,3]],
  kerala:      [[32,33,34,34,33,29,28,28,29,30,31,31],     [22,23,24,25,25,23,23,23,23,23,23,22]], // forêt tropicale indienne
  pondy:       [[29,30,32,34,37,37,36,35,34,32,30,29],     [21,22,24,26,28,28,27,26,26,25,23,22]], // Pondichéry
  alps:        [[-1,0,4,8,13,17,20,19,15,10,4,0],           [-10,-10,-6,-2,2,6,8,8,4,0,-5,-9]],   // Alpes (Ishgard)
  tahiti:      [[31,31,31,31,30,29,28,28,29,29,30,31],     [23,23,23,23,22,21,20,20,21,22,22,23]],
  vietnam:     [[25,26,29,31,33,34,34,34,32,29,27,25],     [19,20,22,24,25,26,26,25,24,23,22,20]], // centre du Vietnam
  moscow:      [[-4,-3,3,12,19,22,24,22,16,8,1,-3],        [-10,-10,-5,2,8,12,14,12,7,2,-3,-8]],
  liujia:      [[-2,0,4,7,11,15,15,14,12,6,1,-1],           [-18,-16,-11,-6,-1,3,5,4,1,-6,-13,-17]],
  rubis:       [[1,4,10,17,23,27,29,29,25,18,9,3],         [-9,-6,0,7,13,18,22,22,16,9,0,-6]],  // côte proche de Pékin
  ulaanbaatar: [[-16,-11,-2,8,16,21,23,21,15,6,-5,-14], [-27,-24,-15,-6,1,7,11,9,2,-6,-16,-24]],
  beijing:     [[2,5,12,21,27,30,31,30,26,19,10,3],      [-9,-6,0,7,13,18,22,21,15,8,0,-7]],
  lisbon:      [[15,16,19,20,23,27,29,29,27,23,18,15],   [8,9,11,12,14,17,18,19,18,15,11,9]],
  paris:       [[7,9,13,16,20,23,25,25,21,16,11,8],        [3,3,5,7,11,14,16,16,13,10,6,4]],
  mumbai:      [[31,32,33,33,34,32,30,30,31,33,34,33],   [17,18,21,24,27,26,25,25,25,24,22,19]],
};
// Grandes régions, chacune avec son climat par défaut et ses lieux. On choisit une région par jour,
// puis un ou plusieurs lieux à l'intérieur (on y voyage facilement dans la journée).
const REGIONS = {
  eorzea:   { label:'Eorzea', city:'compiegne', zones:{
    noscea:        { label:'Noscea', city:'lisbon', places:['Limsa Lominsa', 'Brumée', 'Grand Bazar', 'Chez Yasmeen', 'Boudoir intime de Khopses'] },
    sombrelinceul: { label:'Sombrelinceul', city:'compiegne', places:['Gridania', 'Lavandière', 'Chez Eoor', 'Chez Khopses & Viggo'] },
    thanalan:      { label:'Thanalan', city:'marrakech', places:["Ul'dah", 'La Coupe', 'Chez Davaajav & Ushuaia'] },
    coerthas:      { label:'Coerthas', city:'alps', places:['Ishgard'] },                 // Alpes, neiges éternelles
    gyr:           { label:'Gyr Abania', city:'erzurum', places:['Ala Mhigo'] },          // Turquie montagneuse
  } },
  ilsabard: { label:'Ilsabard', city:'moscow', zones:{
    garlemald:     { label:'Garlemald', city:'moscow', places:[] },                       // Moscou
    werlyt:        { label:'Werlyt', city:'varna', places:['Rocasternes'] },              // mer Noire bulgare
    corvos:        { label:'Corvos', city:'tehran', places:[] },                          // Téhéran
  } },
  othard:   { label:'Othard', city:'beijing', zones:{
    steppe:        { label:"Steppe d'Azim", city:'ulaanbaatar', places:['Khurdan Iloh', 'Yourte commune', 'Yourte des savoirs', 'Yourte mammouth', "Yourte d'Ankhbayar", "Yourte d'Inkaraa & Khokkutsai", 'Yourte de Javkhaanhun', 'Yourte de Taiga & Tamachag', "Yourte d'Ogloo", 'Le Ralliement', 'Yourte Unegen'] },
    yanxia:        { label:'Yanxia', city:'liujia', places:['Liujia', 'Doma', 'Porte des Cieux : Temple des Héritiers des Dosojins'] },
    rubis:         { label:'Mer de Rubis', city:'rubis', places:[] },
    hingashi:      { label:'Hingashi', city:'beijing', places:['Shirogane', 'Chez Unegen', 'Chez Hokkyoku'] },
    nagxia:        { label:'Nagxia', city:'vietnam', places:[] },                         // centre du Vietnam
  } },
  thavnair: { label:'Thavnair', city:'mumbai', zones:{
    ile:           { label:'Île de Thavnair', city:'mumbai', places:['Radz-at-Han', 'Yedlihmad', 'Jungle des Sangha', 'Appartement Yasmeen', 'Chez les parents de Yasmeen'] },
    mersdusud:     { label:'Îles des Mers du Sud', city:'tahiti', places:[] },            // Tahiti
  } },
  tural:    { label:'Tural', city:'cancun', places:['S9', "Elek'Trique", 'Les Faubourgs', 'Chez Prism & Echo', 'Tuliyollal', "Yak'Tel", 'Shaaloani'] },
  autres:   { label:'Autres', city:null, places:[] },   // lieux libres : climat du foyer
};
// Ordre d'affichage, identique sur toutes les fiches.
const REGION_ORDER = ['eorzea', 'ilsabard', 'othard', 'thavnair', 'tural', 'autres'];
const EOOR_HIDDEN = ['othard'], KHURDAN_HIDDEN = ['eorzea', 'ilsabard', 'thavnair', 'tural'];
const S9_HIDDEN = ['eorzea', 'ilsabard', 'othard', 'thavnair'];
const HIDDEN_REGIONS = { eoor:EOOR_HIDDEN, yasmeen:EOOR_HIDDEN, echo:S9_HIDDEN, prism:S9_HIDDEN,
  tamachag:KHURDAN_HIDDEN, khokkutsai:KHURDAN_HIDDEN, ankhbayar:KHURDAN_HIDDEN, taiga:KHURDAN_HIDDEN,
  khubunjin:KHURDAN_HIDDEN, inkaraa:KHURDAN_HIDDEN, ogloo:KHURDAN_HIDDEN, javkhaanhun:KHURDAN_HIDDEN, tengis:KHURDAN_HIDDEN };
// Zones masquées sur certaines fiches (Hingashi, Nagxia et les Mers du Sud pour les Khurdans).
const KHURDAN_HIDDEN_ZONES = ['hingashi', 'nagxia', 'mersdusud'];
const HIDDEN_ZONES = { tamachag:KHURDAN_HIDDEN_ZONES, khokkutsai:KHURDAN_HIDDEN_ZONES, ankhbayar:KHURDAN_HIDDEN_ZONES, taiga:KHURDAN_HIDDEN_ZONES,
  khubunjin:KHURDAN_HIDDEN_ZONES, inkaraa:KHURDAN_HIDDEN_ZONES, ogloo:KHURDAN_HIDDEN_ZONES, javkhaanhun:KHURDAN_HIDDEN_ZONES, tengis:KHURDAN_HIDDEN_ZONES };
// Lieux visibles seulement par certains personnages.
const EY = ['eoor', 'yasmeen'], UH = ['unegen', 'hokkyoku'], KV = ['khopses', 'viggo'], PE = ['prism', 'echo'];
const PRIVATE_PLACES = {
  'Chez Eoor':EY, 'Chez Yasmeen':EY, 'Appartement Yasmeen':EY, 'Chez les parents de Yasmeen':EY,
  'Chez Unegen':UH, 'Chez Hokkyoku':UH, 'Yourte Unegen':UH,
  'Chez Khopses & Viggo':KV, 'Boudoir intime de Khopses':KV,
  'Chez Prism & Echo':PE,
  'Chez Davaajav & Ushuaia':['davaajav'],
  "Yourte d'Ankhbayar":['ankhbayar', 'khubunjin', 'taiga'],
  "Yourte d'Inkaraa & Khokkutsai":['inkaraa', 'khokkutsai'],
  'Yourte de Javkhaanhun':['javkhaanhun'],
  'Yourte de Taiga & Tamachag':['taiga', 'tamachag'],
  "Yourte d'Ogloo":['taiga', 'ogloo'],
};
const canSee = (id, pl) => !PRIVATE_PLACES[pl] || PRIVATE_PLACES[pl].includes(id);
const PLACE_REGION = {}, ZONE_OF = {};
Object.entries(REGIONS).forEach(([r, x]) => {
  if (x.zones) x.places = Object.entries(x.zones).flatMap(([z, zone]) => zone.places.map(pl => (ZONE_OF[pl] = z, pl)));
  x.places.forEach(pl => PLACE_REGION[pl] = r);
});
const REGION_NAME = {};
// Climat propre de certains lieux (ville réelle de référence).
const PLACE_CLIMATE = {
  'Grand Bazar':'lisbon', 'Limsa Lominsa':'lisbon', 'Brumée':'lisbon',     // Noscea : Portugal
  'Gridania':'compiegne', 'Lavandière':'compiegne',                  // Gridania : forêt de Compiègne
  "Ul'dah":'marrakech',                                             // Ul'dah : Maroc
  'Rocasternes':'varna', 'Ala Mhigo':'erzurum',                     // Gyr Abania : mer Noire / Turquie montagneuse
  'Shaaloani':'arizona',                                             // Shaaloani : plaines arides type Arizona
  'Tuliyollal':'cancun', "Yak'Tel":'jungle',                        // Tural : côte caraïbe / jungle mexicaine
  'Liujia':'liujia', 'Shirogane':'beijing', 'Doma':'kyoto',   // Doma : plaines tempérées et humides (type Kyoto)
  'Jungle des Sangha':'kerala', 'Yedlihmad':'pondy', 'Radz-at-Han':'mumbai',
  'Ishgard':'alps',
  'La Coupe':'marrakech', 'Chez Davaajav & Ushuaia':'marrakech',                                           // Thanalan, comme Ul'dah
  'Khurdan Iloh':'ulaanbaatar', 'Le Ralliement':'ulaanbaatar', 'Yourte Unegen':'ulaanbaatar',
  'Yourte commune':'ulaanbaatar', 'Yourte des savoirs':'ulaanbaatar', 'Yourte mammouth':'ulaanbaatar',
  "Yourte d'Ankhbayar":'ulaanbaatar', "Yourte d'Inkaraa & Khokkutsai":'ulaanbaatar', 'Yourte de Javkhaanhun':'ulaanbaatar',
  'Yourte de Taiga & Tamachag':'ulaanbaatar', "Yourte d'Ogloo":'ulaanbaatar',
  // Chez-soi : climat de la zone où se trouve la maison.
  'Chez Yasmeen':'lisbon', 'Boudoir intime de Khopses':'lisbon',     // Noscea
  'Chez Eoor':'compiegne', 'Chez Khopses & Viggo':'compiegne',      // Gridania
  'Appartement Yasmeen':'mumbai',                                   // Thavnair
  'Chez Unegen':'beijing', 'Chez Hokkyoku':'beijing',               // Hingashi
  // Chez Prism & Echo (Solution Nine) : pas de climat réel, comme S9.
};
const HOME_REGION = { khurdans:'othard', unegen:'othard', eoor:'eorzea', viggo:'eorzea', s9:'tural' };
const DEFAULT_CITY = { khurdans:'ulaanbaatar', unegen:'beijing', eoor:'lisbon', viggo:'paris' };
// Exceptions individuelles : Davaajav vit à La Coupe (Thanalan) ; la steppe prime quand il s'y rend.
// Eoor, Viggo et Khopses vivent à Lavandière (Sombrelinceul, côté Gridania) : même météo pour les trois.
// Yasmeen vit à Brumée (Noscea).
const DEFAULT_CITY_OF = { davaajav:'marrakech', eoor:'compiegne', viggo:'compiegne', khopses:'compiegne' }, HOME_REGION_OF = { davaajav:'eorzea' },
  HOME_LABEL_OF = { davaajav:'La Coupe', eoor:'Lavandière', yasmeen:'Brumée', viggo:'Lavandière', khopses:'Lavandière' };
const defaultCity = id => DEFAULT_CITY_OF[id] || DEFAULT_CITY[HOME_OF[id]] || null;
const homeRegion = id => HOME_REGION_OF[id] || HOME_REGION[HOME_OF[id]] || null;
const regionOf = id => state[id].region || homeRegion(id);
const climatesFor = id => {
  const t = state[id].trip;
  if (!t) return climatesAt(id, regionOf(id), state[id].places, state[id].zone);
  // Mode voyage : météo du départ, puis de l'arrivée.
  const leg = (l, tag) => !l.region ? [] : climatesAt(id, l.region, l.places, l.zone)
    .map(x => ({ ...x, where: `${tag} · ${x.where || REGIONS[l.region].label}` }));
  return [...leg(t.from, 'Départ'), ...leg(t.to, 'Arrivée')];
};
const TRAVEL_MODES = ['Éthérite', 'Aéronef', 'Monture', 'Bateau'];
// Durée d'un voyage (en minutes) : « 2 h 30 », « 45 min », « 3 j 4 h ».
const fmtDur = m => { m = Math.round(m || 0); const j = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mn = m % 60;
  return j ? `${j} j${h ? ' ' + h + ' h' : ''}` : h ? `${h} h${mn ? ' ' + String(mn).padStart(2, '0') : ''}` : `${mn} min`; };
const tripBits = t => [t.minutes ? fmtDur(t.minutes) : '', [...(t.modes || [])].join(', '), t.reason ? 'motif : ' + t.reason : ''].filter(Boolean).join(' · ');
const zoneOf = T => T.zone && REGIONS[T.region]?.zones?.[T.zone];
// Régions où l'on peut cocher des lieux de plusieurs zones le même jour (ex. Sombrelinceul et La Noscea).
const MULTI_ZONE = ['eorzea'];
const legLabel = l => !l || !l.region ? '…' : l.places.size ? [...l.places].join(', ') : zoneOf(l)?.label || REGIONS[l.region].label;
const climatesAt = (id, R, places, zone) => {
  const reg = REGIONS[R];
  if (!reg) return defaultCity(id) ? [{ city: defaultCity(id), where: HOME_LABEL_OF[id] || null }] : [];
  const byCity = {};
  [...places].filter(pl => PLACE_CLIMATE[pl]).forEach(pl => (byCity[PLACE_CLIMATE[pl]] ||= []).push(pl));
  const list = Object.entries(byCity).map(([city, pls]) => ({ city, where: pls.join(', ') }));
  if (list.length) return list;
  const z = zone && reg.zones?.[zone];
  if (z) return [{ city: z.city, where: z.label }];
  if (R === homeRegion(id) || !reg.city) return defaultCity(id) ? [{ city: defaultCity(id), where: reg.city ? (HOME_LABEL_OF[id] || null) : reg.label }] : [];
  return [{ city: reg.city, where: reg.label }];
};
const TEMP_CITY = id => climatesFor(id)[0]?.city || null;
const keyOf = day => `${day.getFullYear()}-${day.getMonth() + 1}-${day.getDate()}`;
const tempAt = (city, day) => {
  const m = day.getMonth(), d = Math.round((seeded(keyOf(day) + ':t:' + city) - .5) * 6);
  return { max: CLIMATE[city][0][m] + d, min: CLIMATE[city][1][m] + d };
};
const deg = n => (n < 0 ? '−' + (-n) : n) + '°';
const HOME_OF = { tamachag:'khurdans', khokkutsai:'khurdans', ankhbayar:'khurdans', taiga:'khurdans', khubunjin:'khurdans',
  inkaraa:'khurdans', ogloo:'khurdans', javkhaanhun:'khurdans', tengis:'khurdans', davaajav:'khurdans',
  viggo:'viggo', khopses:'viggo', echo:'s9', prism:'s9', eoor:'eoor', yasmeen:'eoor', unegen:'unegen', hokkyoku:'unegen' };
const seeded = str => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 100000) / 100000; };
// Météo cohérente avec la température : pour les personnages rattachés à une ville réelle,
// on part du climat du mois (fréquence des jours de pluie, vent, brouillard) et de l'écart
// du jour à la normale (plus chaud → plus dégagé, plus froid → plus couvert ou neigeux).
const WET = { // probabilité d'un jour de précipitations, par mois
  compiegne:   [.4,.35,.36,.34,.35,.3,.27,.26,.3,.36,.4,.42],
  marrakech:   [.1,.1,.1,.1,.06,.02,.01,.02,.04,.08,.1,.1],
  varna:       [.35,.3,.3,.3,.3,.25,.15,.12,.15,.25,.3,.35],
  erzurum:     [.3,.3,.35,.4,.45,.25,.1,.08,.1,.25,.25,.3],
  arizona:     [.08,.08,.06,.03,.02,.05,.3,.3,.15,.07,.05,.1],   // mousson d'été
  cancun:      [.2,.12,.1,.08,.15,.35,.3,.35,.5,.45,.3,.25],
  jungle:      [.4,.3,.25,.2,.35,.7,.75,.75,.8,.7,.55,.45],
  kyoto:       [.25,.28,.35,.35,.35,.5,.45,.3,.4,.3,.25,.22],
  tehran:      [.2,.2,.25,.2,.12,.03,.02,.02,.02,.1,.15,.2],
  kerala:      [.05,.05,.1,.25,.45,.85,.85,.8,.6,.6,.4,.1],
  pondy:       [.1,.05,.03,.05,.1,.15,.2,.25,.3,.5,.55,.3],
  alps:        [.4,.38,.42,.45,.5,.5,.48,.48,.42,.4,.42,.42],
  tahiti:      [.6,.55,.55,.45,.35,.25,.2,.2,.25,.35,.45,.55],
  vietnam:     [.3,.2,.15,.15,.25,.25,.25,.3,.5,.65,.6,.45],
  moscow:      [.45,.4,.35,.35,.35,.4,.4,.4,.4,.45,.5,.5],
  liujia:      [.2,.25,.3,.35,.3,.45,.6,.6,.4,.25,.2,.2],
  rubis:       [.06,.07,.1,.15,.2,.35,.5,.45,.25,.15,.1,.06],
  ulaanbaatar: [.08,.07,.08,.12,.2,.35,.45,.42,.25,.1,.08,.08],
  beijing:     [.05,.06,.1,.15,.2,.32,.48,.4,.22,.14,.08,.05],
  lisbon:      [.4,.36,.3,.34,.25,.1,.04,.05,.15,.32,.4,.42],
  paris:       [.38,.33,.34,.32,.34,.28,.25,.24,.27,.33,.37,.4],
  mumbai:      [.01,.01,.01,.01,.05,.6,.85,.8,.55,.12,.04,.01],
};
// Neige sur les terres khurdanes. Pour chaque lieu : mois de neige renforcée et fréquence,
// fenêtre de tirage de l'enneigement [mois, jour, durée], fenêtre du dégel, date limite du dégel,
// seuil de maximale sous lequel les précipitations tombent en neige, et seuil de redoux pour le dégel.
const SNOW = {
  // Steppe (Oulan-Bator) : sol enneigé de fin novembre / début décembre à mars.
  ulaanbaatar: { season:[10,11,0,1,2], boost:.28, start:[10,20,21], thaw:[2,1,31], latest:[3,15], line:1, melt:0 },
  // Liujia (haut plateau tibétain) : hivers très neigeux, neige au sol de fin octobre à avril.
  // Ala Mhigo (Turquie montagneuse) : sol enneigé de fin novembre / mi-décembre à mars.
  erzurum:     { season:[11,0,1,2], boost:.35, start:[10,25,21], thaw:[2,5,25], latest:[3,15], line:1, melt:2 },
  // Ishgard : neiges éternelles, la neige ne quitte jamais le sol.
  alps:        { eternal:true, season:[0,1,2,3,4,9,10,11], boost:.45, line:3 },
  // Garlemald (Moscou) : sol enneigé de mi-novembre à fin mars / avril.
  moscow:      { season:[10,11,0,1,2], boost:.45, start:[10,10,25], thaw:[2,15,25], latest:[3,20], line:1, melt:1 },
  liujia:      { season:[9,10,11,0,1,2,3], boost:.5, start:[9,15,21], thaw:[3,1,30], latest:[4,20], line:4, melt:4 },
};
// Premier jour de fonte de l'hiver qui se termine l'année y.
const thawDay = (city, y) => {
  const cfg = SNOW[city];
  const thawFrom = new Date(y, cfg.thaw[0], cfg.thaw[1] + Math.floor(seeded(city + ':thaw:' + (y - 1)) * cfg.thaw[2]));
  const latest = new Date(y, cfg.latest[0], cfg.latest[1]);
  for (let d = new Date(thawFrom); d < latest; d.setDate(d.getDate() + 1)) if (tempAt(city, d).max > cfg.melt) return new Date(d);
  return latest;
};
const snowCoverOn = (city, day) => {
  const cfg = SNOW[city]; if (!cfg) return false;
  if (cfg.eternal) return true;
  const y = day.getMonth() >= 6 ? day.getFullYear() : day.getFullYear() - 1;   // année de début de l'hiver
  const end = thawDay(city, y + 1);
  const start = new Date(y, cfg.start[0], cfg.start[1] + Math.floor(seeded(city + ':cover:' + y) * cfg.start[2]));
  if (day < start || day >= end) return false;
  for (let d = new Date(start); d <= day; d.setDate(d.getDate() + 1)) {
    const w = cityWeather(city, tempAt(city, d), d);
    if (w === W.snow || w === W.blizzard) return true;
  }
  return false;
};
const WINDY = { tehran:[2,3,4],  alps:[0,1,2,11], tahiti:[5,6,7],  varna:[0,1,11],  cancun:[8,9],  marrakech:[2,3,4], ulaanbaatar:[2,3,4,5], liujia:[0,1,2,3,11], rubis:[2,3,4,10], beijing:[3,4] };        // mois venteux (index 0 à 11)
const FOGGY = { kyoto:[5,10],  kerala:[11,0,1],  moscow:[9,10], vietnam:[0,1], alps:[9,10],  varna:[10,11,0,1],  jungle:[0,1,10,11],  compiegne:[9,10,11,0,1], rubis:[3,4,5,6,11,0], beijing:[0,1,10,11], lisbon:[9,10,11,0], paris:[9,10,11,0,1] };
const STORMY = { kyoto:[6,7,8],  tehran:[3,4],  kerala:[3,4,9,10], pondy:[9,10,11],  tahiti:[11,0,1,2], vietnam:[8,9,10], alps:[5,6,7], moscow:[5,6,7],  varna:[5,6], erzurum:[4,5],  cancun:[5,6,7,8,9], jungle:[4,5,6,7,8,9],  compiegne:[5,6,7], marrakech:[7,8], rubis:[5,6,7], mumbai:[5,9], beijing:[5,6,7], paris:[5,6,7], ulaanbaatar:[6,7] }; // pluies orageuses
// Blizzards de la steppe : seulement en décembre et janvier, par épisodes de 1 à 3 jours,
// environ 5 à 6 jours par mois (10 à 12 par an) ; une année sur dix environ est exceptionnelle (8 à 10 par mois).
const BLIZZARD = { ulaanbaatar: { months: [11, 0], perMonth: [5, 6], wild: [8, 10], wildOdds: .1 } };
const blizzCache = {};
const blizzardDays = (city, y, m) => blizzCache[city + y + '-' + m] ||= (() => {
  const B = BLIZZARD[city], days = new Set(); if (!B?.months.includes(m)) return days;
  const wild = seeded(city + ':blizz-year:' + y) < B.wildOdds, [lo, hi] = wild ? B.wild : B.perMonth;
  const n = lo + Math.floor(seeded(city + ':blizz-n:' + y + '-' + m) * (hi - lo + 1)), len = daysIn(y, m);
  for (let i = 0; days.size < n && i < 60; i++) {
    const start = 1 + Math.floor(seeded(city + ':blizz:' + y + '-' + m + ':' + i) * len), run = 1 + Math.floor(seeded(city + ':blizz-run:' + y + '-' + m + ':' + i) * 3);
    for (let d = start; d < start + run && d <= len && days.size < n; d++) days.add(d);
  }
  return days; })();
const cityWeather = (city, tp, day = rpDay) => {
  const m = day.getMonth(), dk = keyOf(day), dev = tp.max - CLIMATE[city][0][m];        // −3 à +3
  if (BLIZZARD[city] && blizzardDays(city, day.getFullYear(), m).has(day.getDate())) return W.blizzard;
  let base = WET[city][m];
  // Steppe en hiver : on force un peu la neige pour l'ambiance (environ un jour sur trois ou quatre).
  if (SNOW[city]?.season.includes(m)) base = Math.max(base, SNOW[city].boost);
  const wet = Math.min(.95, Math.max(0, base * (1 - dev / 5)));
  const r = seeded(dk + ':w:' + city), r2 = seeded(dk + ':w2:' + city);
  if (r < wet) {
    if (tp.max <= (SNOW[city]?.line ?? 1)) return !BLIZZARD[city] && tp.min <= -15 && r2 < .35 ? W.blizzard : W.snow;
    return (STORMY[city] || []).includes(m) && r2 < .45 ? W.thunder : W.rain;
  }
  if ((FOGGY[city] || []).includes(m) && r2 < .25) return W.fog;
  if ((WINDY[city] || []).includes(m) && r2 > .7) return r2 > .88 ? W.gales : W.wind;
  if (r < wet + .2) return W.clouds;
  return dev > 0 ? W.clear : W.fair;
};
// Conditions du jour : une entrée par climat (plusieurs seulement si l'on voyage en Eorzea).
const conditionsFor = id => {
  const home = HOMES[HOME_OF[id]]; if (!home) return [];
  const cl = climatesFor(id);   // un lieu à climat propre (ex. Tuliyollal) s'affiche même sans la case
  if (!cl.length && home.optIn && !weatherOn[HOME_OF[id]]) return [];
  if (cl.length) return cl.map(({ city, where }) => { const tp = tempAt(city, rpDay); return { ...cityWeather(city, tp), tp, where: where || home.label }; });
  if (home.fixed) {   // ciel immuable (Solution Nine) : seule la température varie d'un jour à l'autre
    const [lo, hi] = home.temp, min = lo + Math.round(seeded(dayKey + ':' + HOME_OF[id] + ':min') * 4), max = Math.min(hi, min + 5 + Math.round(seeded(dayKey + ':' + HOME_OF[id] + ':max') * 5));
    return [{ ...W[home.fixed], tp: { max, min }, where: home.label }];
  }
  let r = seeded(dayKey + ':' + HOME_OF[id]) * 100;
  for (const [k, w] of Object.entries(home.table)) { if ((r -= w) < 0) return [{ ...W[k], tp:null, where: home.label }]; }
  return [{ ...W.fair, tp:null, where: home.label }];
};
const weatherFor = id => conditionsFor(id)[0] || null;

// Couples : paires femme / homme.
const PAIRS = [['hokkyoku','unegen'], ['taiga','tamachag'], ['khopses','viggo'], ['inkaraa','khokkutsai'],
  ['yasmeen','eoor'], ['prism','echo'], ['khubunjin','ankhbayar']];
const pairOf = id => PAIRS.find(p => p.includes(id));
// État de la nuit par personnage : { hot, with }. « with » vaut l'id d'un personnage, 'client'
// ou un nom libre. Quand le partenaire de la nuit est un personnage, sa fiche est cochée aussi.
const nightsBy = {};
// Nuit calme : partagée entre les deux joueurs comme la nuit chaude (cochée chez l'un, elle l'est chez l'autre).
const calmBy = {};   // id → { with } (personnage, PNJ ou null)
const CALM_LINES = [
  (a, b) => `${a} et ${b} ont passé une nuit calme ensemble.`,
  (a, b) => `Nuit paisible pour ${a} et ${b}.`,
  (a, b) => `Pas de folies cette nuit : ${a} et ${b} ont dormi comme des loirs.`,
  (a, b) => `${a} a passé une nuit douce et tranquille auprès de ${b}.`,
  (a, b) => `Une nuit sans histoire, blottis l'un contre l'autre : ${a} et ${b}.`,
  (a, b) => `${a} et ${b} se sont endormis tôt, tout simplement.`,
  (a, b) => `Nuit calme et câline pour ${a} et ${b}.`,
];
const calmKey = (a, b) => 'calm:' + keyOf(rpDay) + ':' + [a, b].sort().join('+');
const syncCalmState = id => { const s = state[id]; if (!s) return; s.nightStates ||= new Set(); calmBy[id] ? s.nightStates.add('Nuit calme') : s.nightStates.delete('Nuit calme'); };
const setCalm = (id, on, w) => {
  const unlink = x => { const o = calmBy[x]?.with; if (o && isChar(o) && calmBy[o]?.with === x) { delete calmBy[o]; syncCalmState(o); dropNews([calmKey(x, o)]); } delete calmBy[x]; syncCalmState(x); };
  unlink(id);
  if (!on) return;
  const p = w === undefined ? freePartner(id) : (w || null);
  if (p && isChar(p)) unlink(p);
  calmBy[id] = { with: p }; syncCalmState(id);
  if (nightOf(id).hot) setNight(id, false);
  if (p && isChar(p)) {
    calmBy[p] = { with: id }; syncCalmState(p);
    if (nightOf(p).hot && nightOf(p).with === id) setNight(p, false);
    const k = calmKey(id, p); notify(id, p, pickLine(CALM_LINES, k)(nameOf(p), nameOf(id)), k);   // la nouvelle parle d'abord du personnage du destinataire
  }
};
const calmWithOf = id => calmBy[id]?.with || null;
// ---------- Hokkyoku et Unegen : « Manifestation » (l'esprit d'Hokkyoku) les nuits passées ensemble ----------
// Partagé entre les deux joueurs (jour : nefaste). Hokkyoku coche la manifestation, le contexte et ses réactions ;
// Unegen coche son injection (cochée par défaut), affichée aussi sur la fiche d'Hokkyoku.
const NEF = { host: 'hokkyoku', partner: 'unegen' };
const NEF_CTX = ['Présence néfaste', 'Température glaciale', 'Atmosphère lugubre', 'Tatouage en surbrillance', "Agressivité de l'esprit sur l'hôte", "Agressivité de l'esprit sur autrui"];
const NEF_HOST = ['Hokkyoku lutte', 'Prise de ses cachets'];
const NEF_INJ = "Injection d'Unegen";
const nefaste = { on: false, ctx: [], host: [], inj: true };
const nefTogether = () => (nightOf(NEF.host).hot && nightOf(NEF.host).with === NEF.partner) || calmBy[NEF.host]?.with === NEF.partner;
const nefActive = () => nefTogether() && nefaste.on;
const nefTextOf = m => !m?.on ? '' : ['Manifestation' + (m.ctx.length ? ' : ' + m.ctx.join(', ') : ''),
  [...m.host, ...(m.inj ? [NEF_INJ] : [])].join(', ')].filter(Boolean).join(' · ');
const nefText = () => nefActive() ? nefTextOf(nefaste) : '';
// Nuit précédente : Manifestation ajoutée après coup par Hokkyoku, enregistrée sur sa journée d'hier
// (nefPrev, détaillé ; nefaste, le texte repris dans l'historique). Seulement si la nuit d'hier était avec Unegen.
// L'injection reste une réaction d'Unegen : cochée seulement sur sa fiche (nefInj sur sa journée d'hier).
const nefPrevOf = () => { const e = prevEntry(NEF.host), u = prevEntry(NEF.partner), t = e?.nefaste || '';
  const m = e?.nefPrev ? { on: false, ctx: [], host: [], ...e.nefPrev }   // manifestation déjà notée hier, en direct : relue depuis son texte
    : { on: !!t, ctx: NEF_CTX.filter(x => t.includes(x)), host: NEF_HOST.filter(x => t.includes(x)) };
  return { ...m, inj: typeof u?.nefInj === 'boolean' ? u.nefInj : e?.nefPrev ? true : (!t || t.includes(NEF_INJ)) }; };   // cochée par défaut
const nefPrevTogether = () => { const n = prevNight(NEF.host); return n.hot?.with === NEF.partner || n.calmWith === NEF.partner; };
const nefPrevText = id => [NEF.host, NEF.partner].includes(id) && nefPrevTogether() ? nefTextOf(nefPrevOf()) : '';
const setNefPrev = m => { setPrev(NEF.host, { nefPrev: { on: m.on, ctx: [...m.ctx], host: [...m.host] }, nefaste: nefTextOf({ ...m, inj: false }) || null });
  const k = 'nef:' + keyOf(prevDay());
  if (m.on) notify(NEF.host, NEF.partner, `Manifestation chez ${nameOf(NEF.host)} la nuit dernière : l'esprit s'est réveillé.`, k); else dropNews([k]); };
const nefPrevBlock = id => {
  if (id !== NEF.host || !nefPrevTogether()) return '';
  const m = nefPrevOf(), box = (attr, x, on) => `<label class="act night"><input type="checkbox" ${attr}="${esc(x)}" ${on ? 'checked' : ''}>${icon('warn')}<span>${esc(x)}</span></label>`;
  return `<div class="nefaste">
    <label class="act night"><input type="checkbox" id="nefp-on" ${m.on ? 'checked' : ''}>${icon('warn')}<span>Manifestation</span></label>
    ${m.on ? `<h4 class="chrono-sub">Contexte</h4>${NEF_CTX.map(x => box('data-nefp-ctx', x, m.ctx.includes(x))).join('')}
      <h4 class="chrono-sub">Réactions</h4>${NEF_HOST.map(x => box('data-nefp-host', x, m.host.includes(x))).join('')}
      <p class="where">${icon('warn')}<span>${esc(NEF_INJ)} : ${m.inj ? 'oui' : 'non'} <small>(cochée sur la fiche ${deName(nameOf(NEF.partner))})</small></span></p>` : ''}</div>`; };
// Fiche d'Unegen : la manifestation de la nuit dernière (lecture seule) et son injection, à cocher ici seulement.
const nefPrevPartnerBlock = id => { if (id !== NEF.partner || !nefPrevTogether()) return ''; const m = nefPrevOf(); if (!m.on) return '';
  return `<div class="nefaste"><p class="where">${icon('warn')}<span>${esc(nefTextOf({ ...m, inj: false }))} <small>(indiquée sur la fiche ${deName(nameOf(NEF.host))})</small></span></p>
    <label class="act night"><input type="checkbox" data-nefp-inj="${esc(NEF_INJ)}" ${m.inj ? 'checked' : ''}>${icon('warn')}<span>${esc(NEF_INJ)}</span></label></div>`; };
const nefLine = id => [NEF.host, NEF.partner].includes(id) && nefActive() ? `<p class="where">${icon('warn')}<span>${esc(nefText())}</span></p>` : '';
const nefBlock = id => {
  if (![NEF.host, NEF.partner].includes(id) || !nefTogether()) return '';
  const box = (attr, x, on) => `<label class="act night"><input type="checkbox" ${attr}="${esc(x)}" ${on ? 'checked' : ''}>${icon('warn')}<span>${esc(x)}</span></label>`;
  if (id === NEF.host) return `<div class="nefaste">
      <label class="act night"><input type="checkbox" id="nef-on" ${nefaste.on ? 'checked' : ''}>${icon('warn')}<span>Manifestation</span></label>
      ${nefaste.on ? `<h4 class="chrono-sub">Contexte</h4>${NEF_CTX.map(x => box('data-nef-ctx', x, nefaste.ctx.includes(x))).join('')}
        <h4 class="chrono-sub">Réactions</h4>${NEF_HOST.map(x => box('data-nef-host', x, nefaste.host.includes(x))).join('')}
        <p class="where">${icon('warn')}<span>${esc(NEF_INJ)} : ${nefaste.inj ? 'oui' : 'non'} <small>(cochée sur la fiche ${deName(nameOf(NEF.partner))})</small></span></p>` : ''}</div>`;
  return !nefaste.on ? '' : `<div class="nefaste">
      <p class="where">${icon('warn')}<span>Manifestation chez ${esc(nameOf(NEF.host))}${nefaste.ctx.length ? ' : ' + esc(nefaste.ctx.join(', ')) : ''}${nefaste.host.length ? ' · ' + esc(nefaste.host.join(', ')) : ''}</span></p>
      <h4 class="chrono-sub">Réaction</h4>${box('data-nef-inj', NEF_INJ, nefaste.inj)}</div>`;
};
// Libellé « Nuit calme avec … » dans les résumés.
const calmLabel = (id, w) => 'Nuit calme' + (w ? ' avec ' + whoLabel(w) : '');
// Amants : ajoutables à tout moment depuis la fiche ; ils s'ajoutent aux choix de partenaire de la nuit.
const LOVERS = {};   // se remplit depuis les fiches
const loversOf = id => (LOVERS[id] ||= []);
const isChar = x => C.some(c => c.id === x);
const partnerOf = id => pairOf(id)?.find(x => x !== id) || null;
const charByName = v => C.find(c => c.name.toLowerCase() === v.toLowerCase())?.id || null;
const whoLabel = x => x === 'client' ? 'un client' : isChar(x) ? nameOf(x) : x;
const nightOf = id => {
  const p = partnerOf(id), r = nightsBy[id] || {}, pr = p ? nightsBy[p] : null;
  return { partner: p, solo: !p, isMan: !isFem(id), hot: !!r.hot, with: r.hot ? (r.with ?? p ?? '') : null,
    partnerAway: p && pr?.hot && pr.with && pr.with !== id ? pr.with : null };
};
// « Monsieur se protège » : le dernier choix de chaque homme est repris d'une nuit à l'autre,
// y compris quand c'est sa partenaire qui coche la nuit.
const lastProtect = {};
const applyProtect = man => { if (isChar(man) && !isFem(man) && state[man]) state[man].protect = !!lastProtect[man]; };
// Pour un PNJ (non lié à un personnage), le choix se fait et se retient sur la fiche du personnage.
const pnjProtect = (id, name) => !!lastProtect['pnj:' + id + ':' + name];
const setProtect = (man, v) => { state[man].protect = v; lastProtect[man] = v; const w = nightOf(man).with; if (v && w) dropNews(pairKeys(man, w).slice(1)); checkRisk(man); };
const setNight = (id, hot, w) => {
  const old = nightsBy[id]?.with;
  if (old && isChar(old) && nightsBy[old]?.with === id) nightsBy[old] = { hot:false, with:null };
  const dflt = freePartner(id) || '';
  if (blockedWith(id, w) || takenBy(id, w)) return;
  nightsBy[id] = { hot, with: hot ? (w ?? dflt) : null };
  const nw = nightsBy[id].with;
  if (old && old !== nw) {
    dropNews(pairKeys(id, old));
    if (old === 'client') dropNews(['client:' + keyOf(rpDay) + ':' + id, 'call:' + keyOf(rpDay) + ':' + id]);
  }
  if (hot && nw && isChar(nw)) {
    const prev = nightsBy[nw]?.with;
    if (prev && prev !== id && isChar(prev) && nightsBy[prev]?.with === nw) { nightsBy[prev] = { hot:false, with:null }; dropNews(pairKeys(prev, nw)); }
    nightsBy[nw] = { hot:true, with:id };
    { const k = 'night:' + keyOf(rpDay) + ':' + [id, nw].sort().join('+'); notify(id, nw, pickLine(nightLinesFor(nw, id), k)(nameOf(nw), nameOf(id)), k); }   // la nouvelle parle du personnage du destinataire (ou du couple)
    applyProtect(nw);
  }
  if (hot) applyProtect(id);
  // Khopses avec un client : Viggo est prévenu ; l'appel à Viggo est remis à zéro si la nuit change.
  if (CLIENT_PARTNER[id]) {
    if (hot && nw === 'client') {
      const k = 'client:' + keyOf(rpDay) + ':' + id;
      pushNews(CLIENT_PARTNER[id], pickLine(CLIENT_LINES, k)(nameOf(id), nameOf(CLIENT_PARTNER[id])), k, id);
    } else { state[id].callPartner = false; state[id].returnHour = null; }
  }
  if (state[id] && (!hot || nightsBy[id].with !== old)) state[id].shell = false;
  if (old && isChar(old) && state[old] && nightOf(old).with !== id) state[old].shell = false;
  checkRisk(id);
};
const nameOf = id => C.find(x => x.id === id)?.name ?? ILOH_ONLY[id] ?? S9_ONLY[id] ?? id;
// Journée jouée en RP : cochée par binôme (les deux fiches comptent comme remplies, même sans activités).
const rpPlayed = {};   // id → id du partenaire de jeu, ou 'pnj' (seul·e ou avec des PNJ)
const setRp = (id, on, w) => {
  const unlink = x => { const o = rpPlayed[x]; if (o && isChar(o) && rpPlayed[o] === x) delete rpPlayed[o]; delete rpPlayed[x]; };
  unlink(id);
  if (!on) return;
  const p = w || 'pnj';
  if (isChar(p)) unlink(p);
  rpPlayed[id] = p; if (isChar(p)) rpPlayed[p] = id;
};
const rpLabel = id => { const w = rpPlayed[id]; return w ? 'Journée jouée en RP' + (isChar(w) ? ' avec ' + nameOf(w) : '') : ''; };
// Nuit chaude entre Echo et Prism : « Filmé et publié en ligne », avec un nombre de vues tiré au sort.
const FILM_PAIR = ['echo', 'prism'];
const filmed = {};   // clé du jour → true
// Prism peut aussi filmer une nuit passée avec le livreur : clé à part, pour ne pas la mélanger avec celle du couple.
const withDelivery = id => id === 'prism' && nightOf(id).hot && nightOf(id).with === DELIVERY_GUY;
const filmKey = id => 'film:' + (id && withDelivery(id) ? 'livreur:' : '') + keyOf(rpDay);
const canFilm = id => FILM_PAIR.includes(id) && nightOf(id).hot && (nightOf(id).with === FILM_PAIR.find(x => x !== id) || withDelivery(id));
const isFilmed = id => canFilm(id) && !!filmed[filmKey(id)];
// Vues : entre 1 et 100 000, fixées par la date ; la plupart entre quelques milliers et quelques dizaines de milliers,
// les succès (plus de 95 000) et les flops (moins de 1 000) restent rares.
const viewsOf = (k, liv) => Math.max(1, Math.min(100000, Math.round(1 + 99999 * Math.pow(seeded('film:' + (liv ? 'livreur:' : '') + k + ':vues'), 1.6))));
const FILM_TOP = 95000, FILM_FLOP = 1000;
const FILM_TOP_LINES = [
  (w, v) => `${v} ! La vidéo de ${w} enflamme Moonstone : les commentaires fondent comme neige au soleil.`,
  (w, v) => `Carton plein : ${v}. ${w} ont fait monter la température de tout le réseau.`,
  (w, v) => `La nuit de ${w} tourne en boucle : ${v}, et les abonnés en redemandent.`,
  (w, v) => `${v} : ${w}, le duo le plus brûlant de Moonstone ce soir.`,
  (w, v) => `Les serveurs chauffent : ${v} pour ${w}. Certains n'ont pas dormi de la nuit.`,
  (w, v) => `${v} et des milliers de cœurs : ${w} viennent de faire fondre Moonstone.`,
];
const FILM_FLOP_LINES = [
  (w, v) => `Flop : seulement ${v} pour la vidéo de ${w}. Même la caméra a bâillé.`,
  (w, v) => `${v}… La vidéo de ${w} est passée inaperçue. Il faudra plus de piment la prochaine fois.`,
  (w, v) => `Bide total : ${v}. Le public de Moonstone attendait plus d'étincelles de ${w}.`,
  (w, v) => `${v} à peine : la vidéo de ${w} a refroidi plus vite que la pizza du livreur.`,
  (w, v) => `${v}. Moonstone a zappé ${w} : la nuit était chaude, l'audience glaciale.`,
];
// Succès ou flop d'une vidéo filmée aujourd'hui : { kind, text } ou null.
const filmBuzz = id => { if (!isFilmed(id)) return null;
  const v = filmViews(id), liv = withDelivery(id), who = liv ? 'Prism et le livreur' : 'Echo et Prism', vs = vuesTxt(v), k = filmKey(id);
  return v > FILM_TOP ? { kind: 'top', text: pickLine(FILM_TOP_LINES, k + ':top')(who, vs) } : v < FILM_FLOP ? { kind: 'flop', text: pickLine(FILM_FLOP_LINES, k + ':flop')(who, vs) } : null; };
const filmNewsKey = id => filmKey(id) + ':buzz';
// Nouvelle pour l'autre joueur (Echo ↔ Prism) ; celui qui coche la voit aussitôt sur la fiche.
const filmNotify = id => { const other = FILM_PAIR.find(x => x !== id), b = filmBuzz(id);
  dropNews([filmNewsKey(id)]); if (b) notify(id, other, b.text, filmNewsKey(id)); };
const filmViews = id => viewsOf(keyOf(rpDay), id && withDelivery(id));
// Vidéos publiées dans l'année (pour le wrap) : jours où la nuit du personnage a été filmée
// (avec son partenaire, ou avec le livreur pour Prism, qui ne compte alors que chez elle).
const filmDays = (y, id) => Array.from({ length: 366 }, (_, i) => new Date(y, 0, 1 + i))
  .filter(d => d.getFullYear() === y && d <= rpDay)
  .map(d => { if (sameDay(d, rpDay)) return isFilmed(id) ? { d, views: filmViews(id) } : null;
    const e = typeof HISTORY !== 'undefined' && HISTORY[id]?.[keyOf(d)];
    return e?.film ? { d, views: viewsOf(keyOf(d), e.filmLivreur) } : null; })
  .filter(Boolean);
const vuesTxt = n => n.toLocaleString('fr-FR') + (n > 1 ? ' vues' : ' vue');
const viewsLabel = id => vuesTxt(filmViews(id));
// Activités qui n'apparaissent que sous condition : Echo ne peut cocher « Plaisir en solo sur Moonstone »
// que les jours où Prism a coché « Publication Moonstone ».
const CONDITIONAL_ACTS = { echo: { 'Plaisir en solo sur Moonstone': () => state.prism.checked.has('Publication Moonstone') } };
const actAvailable = (id, label) => !CONDITIONAL_ACTS[id]?.[label] || CONDITIONAL_ACTS[id][label]();
// Activités avec une précision libre (affichée dans le résumé).
// « Contrat de chasse » : durée en jours, rang D → SSS, monstre traqué et lieu de la chasse.
// Le contrat court sur plusieurs jours : il se recoche tout seul chaque jour jusqu'à son terme (jour 2/3…).
const CONTRACT_ACT = 'Contrat de chasse';
const RANKS = ['D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
const CONTRACTS = {};   // id → { start:'AAAA-MM-JJ', days, rank, monster, place }
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayIndex = k => Math.round((new Date(isoDay(rpDay) + 'T12:00') - new Date(k.start + 'T12:00')) / 864e5) + 1;
const activeContract = id => { const k = CONTRACTS[id]; if (!k) return null; const n = dayIndex(k);
  return n >= 1 && (!k.days || n <= k.days) ? { ...k, n } : null; };
const contractDay = k => !k.days ? `jour ${k.n}` : k.days === 1 ? '1 jour' : k.n === k.days ? `dernier jour (${k.n}/${k.days})` : `jour ${k.n}/${k.days}`;
const contractText = k => { if (!k) return ''; const bits = [!k.days ? `jour ${k.n}` : k.days === 1 ? '1 jour' : `jour ${k.n}/${k.days}`];
  if (k.rank) bits.unshift('rang ' + k.rank);
  const what = [k.monster, k.place].filter(Boolean).join(' · ');
  return ` (${bits.join(', ')})` + (what ? ' : ' + what : ''); };
// Activités dont la précision est tirée au sort quand on les coche (le tirage est gardé pour la journée).
const JUNK_ACT = 'Commande de malbouffe';
// Plats de la commande de malbouffe d'Echo et Prism, chacun avec son restaurant (« … de chez … »).
const RANDOM_ACTS = { [JUNK_ACT]: [
  'Maxi kebab de chez Fighter Bouffeur', 'Pizza kebab de chez Fighter Bouffeur',
  'Pizza de chez Tartaglia', 'Mégapizza 6 fromages de chez Tartaglia',
  'Panini de chez La mama del Arcadioni',
  'Burger smashé de chez Night Vision', 'Triple burger frites de chez Night Vision', '« Le bouche artère », burger quatre étages, de chez Night Vision',
  'Poulet croustillant de chez Chik&Dip',
  'Crêpes sucrées de chez Thunder Fury', 'Crêpes salées de chez Thunder Fury',
  "Tacos tulliyolois de chez Taco'Trique",
  "Burrito XXL « Overclock » de chez Burrito'Matic", "Nachos fluo au fromage radioactif de chez Burrito'Matic",
  'Nouilles instantanées gonflées au micro-ondes de chez Slurp Nine', 'Bao vapeur à la viande de synthèse de chez Slurp Nine',
  'Brochettes de « presque-poulet » grillées de chez Grill Glitch',
  'Saucisse cyber géante, sauce chrome, de chez Jo Fat Sausage', 'Hot-dog double néon, oignons frits, de chez Jo Fat Sausage',
  'Onigiris de supérette au thon reconstitué de chez 24/7 Kombini Nine', 'Barquette de kibble croustillante de chez 24/7 Kombini Nine',
  'Boulettes de protéines frites, sauce mystère, de chez Mystery Meat Bros',
  "Poke bowl d'algues de culture de chez Maki Overdrive",
  'Gaufres bulles « Pixel » au sirop fluo de chez Sugar Rush Arcade', 'Donuts glaçage néon à la boîte de douze de chez Sugar Rush Arcade',
  'Milkshake protéiné triple dose de chez Chrome Shake'] };
const drawFor = (label, not) => { const l = RANDOM_ACTS[label].filter(x => x !== not); return l[Math.floor(Math.random() * l.length)]; };
// Echo et Prism commandent ensemble : la commande de l'un (cochée, retirée, ou nouveau tirage) vaut pour l'autre, même restaurant.
// Partagé par la journée commune (shared/day-… → junk : le plat, ou null).
const JUNK_DUO = ['echo', 'prism'];
const junkShared = { dish: null };
const syncJunk = () => JUNK_DUO.forEach(id => { const s = state[id]; if (!s) return;
  if (junkShared.dish) {
    s.checked.add(JUNK_ACT); (s.details ||= {})[JUNK_ACT] = junkShared.dish;
    if (!s.slots[JUNK_ACT]) { const o = state[JUNK_DUO.find(x => x !== id)]?.slots?.[JUNK_ACT]; const g = o?.length ? o : guessSlot(JUNK_ACT); if (g) s.slots[JUNK_ACT] = [...g]; }
  } else if (s.checked.has(JUNK_ACT)) { s.checked.delete(JUNK_ACT); delete s.slots[JUNK_ACT]; if (s.details) delete s.details[JUNK_ACT]; }
});
const setJunk = dish => { junkShared.dish = dish || null; syncJunk(); };
// Plat le plus commandé de l'année (wrap d'Echo et Prism).
const junkOfYear = (c, y) => tally(Array.from({ length: 366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y && d <= rpDay).map(d => {
  if (sameDay(d, rpDay)) return state[c.id].checked.has(JUNK_ACT) ? state[c.id].details?.[JUNK_ACT] : null;
  const e = typeof HISTORY === 'undefined' ? null : HISTORY[c.id]?.[keyOf(d)];
  return e && (e.checked?.has?.(JUNK_ACT) || e.checked?.includes?.(JUNK_ACT)) ? e.details?.[JUNK_ACT] : null;
}).filter(Boolean));
const DETAIL_ACTS = { 'Visite touristique':'Lieu visité (ex. : Phare de Limsa)', 'Tourisme et Découverte':'Lieu découvert (ex. : Château de Doma)' };
// Image du récap pour l'embed Discord : la fiche validée est convertie en PNG (sans le pied de page).
// Dans l'appli, ce PNG part en pièce jointe du webhook ; ici, on l'affiche pour vérifier le rendu.
const loadH2I = () => window.htmlToImage ? Promise.resolve(window.htmlToImage) : new Promise((ok, ko) => {
  const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';
  sc.onload = () => ok(window.htmlToImage); sc.onerror = ko; document.head.appendChild(sc); });
const recapPng = async id => {
  const out = document.getElementById('png-out-' + id), card = document.querySelector('#view .recap');
  out.innerHTML = '<p class="reserved">Création de l\'image…</p>';
  try {
    const h2i = await loadH2I(); await document.fonts.ready;
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#111';
    card.classList.add('capturing');
    const url = await h2i.toPng(card, { pixelRatio: 2, backgroundColor: bg, cacheBust: true }).finally(() => card.classList.remove('capturing'));
    const name = `${id}-${isoDay(rpDay)}.png`;
    out.innerHTML = `<figure class="png-fig"><img src="${url}" alt="Image du récap envoyée sur Discord">
      <figcaption><a href="${url}" download="${name}">Télécharger l'image</a></figcaption></figure>`;
  } catch (e) { out.innerHTML = '<p class="reserved">Impossible de créer l\'image.</p>'; }
};
// Coquillage offert après une nuit chaude : affiché chez le ou la partenaire (« a reçu un coquillage au réveil »).
const gotShell = id => { const n = nightOf(id); return n.hot && isChar(n.with) && isKhurdan(n.with) && !!state[n.with]?.shell && nightOf(n.with).with === id; };
// ---------- Chronologie : états de la nuit (précédente et à venir) ----------
// « Nuit chaude » garde toutes ses options ; les autres états se cumulent, sauf Nuit chaude / Nuit calme et Agité / Calme.
const NIGHT_STATES = ['Nuit calme', 'Cauchemar', 'Insomnie', 'A été agité', 'A été pot de colle', 'A été calme', "N'a pas été au lit en même temps"];
const NIGHT_EXCL = [['A été agité', 'A été calme']];
const NIGHT_ICON = { 'Nuit calme':'nuit', 'Cauchemar':'ghost', 'Insomnie':'wakeful', 'A été agité':'zigzag', 'A été pot de colle':'cuddle', 'A été calme':'feather', "N'a pas été au lit en même temps":'clock' };
const nightStatesText = (id, list, notes, calmW) => [...(list || [])].map(x => (x === 'Nuit calme' ? calmLabel(id, calmW) : physLabel(id, x)) + (notes?.[x] ? ` (${notes[x]})` : '')).join(', ');
// Vie intime : sur toutes les fiches. Personnages concernés : chez les Khurdans, les autres Khurdans et Davaajav ;
// ailleurs, les personnages du même cercle (Echo et Prism, Viggo et Khopses, les principaux…) et le partenaire.
// Ceux de l'autre joueur reçoivent une nouvelle. Jamais recopiée dans Iloh Khurdan ni S9 Interact'.
const INTIME_EXTRA = ['davaajav'];
// Fiches d'hommes : seulement les personnages féminins ; fiches de femmes : seulement les masculins (le partenaire est toujours proposé).
const intimeOptions = id => {
  const pool = isKhurdan(id) ? [...C.filter(x => x.groups.includes('Khurdans')).map(x => x.id), ...INTIME_EXTRA]
    : (WITH_CIRCLES().find(k => k.includes(id)) || []).filter(isChar);
  const out = pool.filter(x => x !== id && isFem(x) !== isFem(id)), p = partnerOf(id);
  return [...new Set([...(p && isChar(p) ? [p] : []), ...out])];
};
const intimeKey = (id, x) => 'intime:' + keyOf(rpDay) + ':' + id + ':' + x;
// Vie intime : une nouvelle pour le joueur de chaque personnage concerné (une par personnage, à la validation de la fiche).
// Phrases personnalisées pour certains duos (vie intime de la 1re, personnage cité en 2e ; de Jynette vers Nono) ; sinon la nouvelle générique.
const INTIME_HOT = [
    (a, b) => `Les cuisses de ${a} ont chauffé sous les assauts de ${b}. Son vagin s'en souvient.`,
    (a, b) => `${a} a écarté les cuisses pour ${b}, et elle ne les a refermées qu'une fois pleine de lui.`,
    (a, b) => `${b} a pris ${a} jusqu'à la faire trembler. Elle sent encore chaque coup de reins.`,
    (a, b) => `${a} a gémi le nom de ${b} pendant qu'il la remplissait. Elle en redemande déjà.`,
    (a, b) => `Le vagin de ${a} porte encore la marque de ${b} : il l'a prise sans ménagement, et elle a adoré.`,
    (a, b) => `À quatre pattes sur les fourrures, ${a} a offert ses fesses à ${b}. Il ne s'est pas fait prier.`,
    (a, b) => `${b} a joui au fond de ${a}. Elle garde ce souvenir, et un peu plus, au creux de son utérus.`,
    (a, b) => `Assise sur ${b}, ${a} a ondulé des hanches jusqu'à le faire jouir. Elle a continué un peu, pour elle.`,
    (a, b) => `La bouche de ${a} a fait perdre la tête à ${b}… avant qu'il ne la retourne pour la prendre.`,
    (a, b) => `${a} a mouillé les fourrures sous les doigts de ${b}, puis sous tout le reste.`,
    (a, b) => `Les seins de ${a} portent les traces des mains de ${b}. Le reste de son corps aussi.`,
    (a, b) => `${b} a plaqué ${a} contre le poteau de la yourte et l'a prise debout. Ses jambes tremblent encore.`,
    (a, b) => `${a} a supplié ${b} d'aller plus fort. Il l'a exaucée, encore et encore.`,
    (a, b) => `${a} a gardé ${b} en elle jusqu'à la dernière goutte. Elle sourit encore en y pensant.`,
    (a, b) => `${a} a joui deux fois sous ${b} avant qu'il ne se vide en elle. Son ventre s'en souvient.`,
];
// Cinq de plus pour Inkaraa → Khokkutsai et Khubunjin → Ankhbayar : fellation, levrette, faciale.
const INTIME_HOT_PLUS = [
  (a, b) => `À genoux devant ${b}, ${a} l'a pris dans sa bouche jusqu'à le sentir durcir contre sa langue. Elle ne l'a pas lâché avant la fin.`,
  (a, b) => `${a} a avalé ${b} jusqu'au fond de sa gorge, les yeux levés vers lui. Il en a perdu la voix.`,
  (a, b) => `Penchée en avant, ${a} s'est fait prendre en levrette par ${b}, ses mains agrippées aux fourrures. Elle en redemandait à chaque coup.`,
  (a, b) => `${b} a tenu ${a} par les hanches et l'a prise en levrette jusqu'à la faire crier. Ses reins s'en souviennent.`,
  (a, b) => `${a} a reçu une faciale de ${b}, les lèvres entrouvertes et le regard brûlant. Elle a souri en léchant ses lèvres.`,
];
// Et cinq plus générales, pour Inkaraa → Khokkutsai et Khubunjin → Ankhbayar seulement.
const INTIME_HOT_MORE = [
  (a, b) => `${a} et ${b} ne se sont pas lâchés de la journée. La yourte sent encore leurs corps.`,
  (a, b) => `${b} a fait jouir ${a} jusqu'à lui faire oublier son propre nom.`,
  (a, b) => `${a} a griffé le dos de ${b} pendant qu'il la prenait. Il porte ses marques avec fierté.`,
  (a, b) => `Peau contre peau, ${a} et ${b} se sont aimés jusqu'à l'épuisement. Elle en frissonne encore.`,
  (a, b) => `${a} a ouvert son corps à ${b} sans retenue. Il en a profité jusqu'au bout de la nuit.`,
];
// Gémissements et orgasme (et trois de plus) : pour tous les duos.
const INTIME_MOAN = [
  (a, b) => `Les gémissements de ${a} ont résonné jusqu'aux yourtes voisines. ${b} n'a rien fait pour les étouffer.`,
  (a, b) => `${b} a fait gémir ${a} si fort qu'elle a dû mordre les fourrures.`,
  (a, b) => `${a} a gémi à chaque coup de reins de ${b}, de plus en plus fort, de plus en plus aigu.`,
  (a, b) => `${b} a posé la main sur la bouche de ${a} pour étouffer ses gémissements. Ça n'a servi à rien.`,
  (a, b) => `${a} a joui sous ${b} en se cambrant, tout son corps secoué de spasmes.`,
  (a, b) => `${b} a senti ${a} se resserrer autour de lui quand elle a joui. Il l'a suivie dans la seconde.`,
  (a, b) => `${a} a joui si fort que ses cuisses ont tremblé longtemps après. ${b}, lui, souriait.`,
  (a, b) => `${b} n'a pas arrêté avant que ${a} jouisse une troisième fois. Elle ne sent plus ses jambes.`,
  (a, b) => `L'orgasme a traversé ${a} comme un orage sur la steppe. ${b} l'a regardée s'abandonner.`,
  (a, b) => `${a} a joui en plantant ses ongles dans le dos de ${b}. Il en porte encore les marques.`,
  (a, b) => `Les gémissements de ${a} se sont changés en cri quand l'orgasme l'a prise. ${b} s'est vidé en elle au même moment.`,
  (a, b) => `${a} a gémi, supplié, puis joui sous ${b}, encore et encore, jusqu'à s'effondrer.`,
  (a, b) => `${a} a attiré ${b} sous les fourrures et ne l'a pas laissé ressortir avant qu'il l'ait fait jouir.`,
  (a, b) => `${b} a goûté chaque recoin du corps de ${a}, lentement, jusqu'à ce qu'elle le supplie de la prendre.`,
  (a, b) => `${a} a guidé la main de ${b} entre ses cuisses. Il a compris le message, et bien plus.`,
];
const INTIME_20 = [...INTIME_HOT, ...INTIME_HOT_PLUS], INTIME_25 = [...INTIME_20, ...INTIME_HOT_MORE];
// Mêmes 40 phrases hors de l'Iloh (sans steppe, yourtes, fourrures ni chevaux : les fourrures deviennent des draps).
const INTIME_CITY_WORDS = [[/sur les fourrures/g, 'sur les draps'], [/aux fourrures/g, 'aux draps'], [/les fourrures/g, 'les draps'], [/contre le poteau de la yourte/g, 'contre le mur'],
  [/jusqu'aux yourtes voisines/g, 'jusque chez les voisins'], [/comme un orage sur la steppe/g, 'comme une vague brûlante'], [/La yourte sent/g, 'La chambre sent']];
const intimeCity = list => list.map(f => (a, b) => INTIME_CITY_WORDS.reduce((t, [r, w]) => t.replace(r, w), f(a, b)));
const INTIME_LINES = {
  'taiga>davaajav': [...INTIME_HOT, ...INTIME_MOAN],
  'inkaraa>khokkutsai': [...INTIME_25, ...INTIME_MOAN],
  'khubunjin>ankhbayar': [...INTIME_25, ...INTIME_MOAN],
  'taiga>tamachag': [...INTIME_20, ...INTIME_MOAN],
  'taiga>khokkutsai': [...INTIME_20, ...INTIME_MOAN],
  'javkhaanhun>davaajav': [...INTIME_20, ...INTIME_MOAN],
  'hokkyoku>unegen': intimeCity([...INTIME_25, ...INTIME_MOAN]),
  'yasmeen>eoor': intimeCity([...INTIME_25, ...INTIME_MOAN]),
};
// Élision devant un prénom qui commence par une voyelle : « d'Unegen », « qu'Inkaraa ».
const elide = t => t.replace(/\b(de|que) ([AEIOUYÉÈÊÂÎ])/g, (m, w, c) => (w === 'de' ? "d'" : "qu'") + c);
const intimeNewsText = (id, x) => { const L = INTIME_LINES[id + '>' + x]; return L ? elide(pickLine(L, intimeKey(id, x))(nameOf(id), nameOf(x))) : "Vie intime active aujourd'hui !"; };
// Personnage cité dans le texte de la vie intime : son bouton « Personnages concernés » se coche tout seul (sauf s'il a été
// décoché à la main), et sa nouvelle partira à la validation.
const intimeOff = new Set();
const foldTxt = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const intimeDetect = id => { const s = state[id], t = foldTxt(s.intime), added = [];
  intimeOptions(id).forEach(x => { if (s.intimeWith?.has(x) || intimeOff.has(id + ':' + x)) return;
    const n = foldTxt(nameOf(x)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(^|[^a-z0-9])${n}($|[^a-z0-9])`).test(t)) { (s.intimeWith ||= new Set()).add(x); notify(id, x, intimeNewsText(id, x), intimeKey(id, x)); added.push(x); } });
  return added; };
const intimeWithText = id => [...(state[id].intimeWith || [])].map(nameOf).join(', ');
// Khurdans : « Détails et précisions » sous chaque choix de nuit coché (scope : 'next' ou 'prev').
// Vie intime réciproque : ce qu'un autre personnage a noté AVEC celui-ci (fiche validée) peut être repris sur sa propre fiche,
// reformulé de son point de vue (« a proposé un massage chaud à son compagnon » → « a reçu un massage chaud de sa compagne »).
// La reformulation est une proposition, modifiable avant l'ajout.
const PARTNER_WORDS = [['compagnon', 'compagne'], ['mari', 'femme'], ['époux', 'épouse'], ['amant', 'amante'], ['chéri', 'chérie'], ['bien-aimé', 'bien-aimée']];
const GIVE_VERBS = 'proposé|offert|donné|fait|prodigué|préparé|servi|accordé|envoyé|écrit|chanté|dédié|réservé|apporté|murmuré|glissé|cuisiné|joué|dansé|lu';
const mirrorIntime = (text, from, to) => {
  const fFem = isFem(from), name = nameOf(from), toName = nameOf(to), poss = fFem ? 'sa' : 'son';
  const words = PARTNER_WORDS.flat().join('|'), L = '(?<!\\p{L})', R = '(?!\\p{L})';   // limites de mot, lettres accentuées comprises
  const pick = w => { const i = PARTNER_WORDS.findIndex(p => p.includes(w)); return i < 0 ? w : PARTNER_WORDS[i][fFem ? 1 : 0]; };   // désigne maintenant l'auteur
  // Le nom de l'auteur (« Tamachag a offert… ») désignera ensuite le partenaire : mis de côté pendant les remplacements.
  let t = text.replace(new RegExp(`${L}${name}${R}`, 'gu'), '\u0001'), gave = false;
  // « a proposé X à son compagnon / à Khokkutsai » → « a reçu X de sa compagne / d'Inkaraa »
  t = t.replace(new RegExp(`${L}a (?:${GIVE_VERBS})${R}`, 'giu'), m => { gave = true; return (m[0] === 'A' ? 'A' : 'a') + ' reçu'; });
  if (gave) {
    t = t.replace(new RegExp(`${L}(?:à|pour)\\s+(?:son|sa)\\s+(${words})${R}`, 'giu'), (_, w) => `de ${poss} ${pick(w.toLowerCase())}`);
    t = t.replace(new RegExp(`${L}(?:à|pour)\\s+${toName}${R}`, 'gu'), deName(name));
  }
  // Le partenaire désigné (« son compagnon », son nom) devient l'auteur.
  t = t.replace(new RegExp(`${L}(?:son|sa)\\s+(${words})${R}`, 'giu'), (_, w) => `${poss} ${pick(w.toLowerCase())}`);
  t = t.replace(new RegExp(`${L}${toName}${R}`, 'gu'), name);
  return t.replace(/\u0001/g, toName);
};
const intimeFromOthers = id => C.filter(x => x.id !== id && state[x.id]?.done && state[x.id].intimeWith?.has?.(id) && state[x.id].intime?.trim())
  .map(x => { const text = state[x.id].intime.trim(); return { from: x.id, text, proposal: mirrorIntime(text, x.id, id) }; });
const intimeAdded = new Set();   // reprises faites pendant la session (en plus du texte déjà présent sur la fiche)
const intimeTaken = (id, o) => intimeAdded.has(id + ':' + o.from + ':' + o.text) || (state[id].intime || '').includes(o.proposal);
// Reprise d'une vie intime notée par l'autre personnage : depuis le formulaire, ou depuis le récap d'une fiche validée
// (sans la rouvrir : la fiche reste validée et son message Discord est mis à jour).
const bindIntimeTake = id => document.querySelectorAll('[data-intime-take]').forEach(b => b.addEventListener('click', () => {
  const s = state[id], from = b.dataset.intimeTake, o = intimeFromOthers(id).find(x => x.from === from); if (!o) return;
  const v = document.getElementById(`intime-mirror-${id}-${from}`)?.value.trim(); if (!v) return;
  s.intime = (s.intime?.trim() ? s.intime.trim() + '\n' : '') + v;
  (s.intimeWith ||= new Set()).add(from);   // lien sans nouvelle notification : l'autre joueur est déjà au courant
  intimeAdded.add(id + ':' + from + ':' + o.text);
  if (s.done) { window.RP_SYNC?.saveNow?.(); window.RP_DISCORD?.send?.(id); } else window.RP_SYNC?.save?.();
  renderChar(id);
}));
const intimeFromHtml = id => intimeFromOthers(id).map(o => `<div class="intime-from">
    <p class="intime-src">${icon('lips')}<span><b>${esc(nameOf(o.from))}</b> a noté avec ${esc(nameOf(id))} : « ${esc(o.text)} »</span></p>
    ${intimeTaken(id, o) ? `<p class="reserved">✓ Repris dans la vie intime ${deName(nameOf(id))}.</p>`
      : `<textarea id="intime-mirror-${id}-${o.from}" rows="2" aria-label="Version ${deName(nameOf(id))}">${esc(o.proposal)}</textarea>
      <button type="button" class="btn" data-intime-take="${o.from}">Ajouter à la vie intime ${deName(nameOf(id))}</button>`}</div>`).join('');
const nightNoteInput = () => '';   // remplacé par le bloc « Vie intime » (les précisions déjà saisies restent affichées)
// Nuit précédente = la « nuit à venir » d'hier (même nuit), relue dans l'historique et modifiable ici.
const prevDay = () => { const d = new Date(rpDay); d.setDate(d.getDate() - 1); return d; };
const PREV_LOCAL = {};   // aperçu : pas d'historique réel
const prevEntry = id => (typeof HISTORY !== 'undefined' ? HISTORY[id]?.[keyOf(prevDay())] : PREV_LOCAL[id]) || null;
const setPrev = (id, patch) => {
  const d = prevDay(), cur = typeof HISTORY !== 'undefined' ? ((HISTORY[id] ||= {})[keyOf(d)] ||= {}) : (PREV_LOCAL[id] ||= {});
  Object.assign(cur, patch); window.RP_SYNC?.patchPast?.(id, d, patch);
};
const prevNight = id => {
  const e = prevEntry(id), c = C.find(x => x.id === id);
  const own = e?.night?.hot ? { with: e.night.with || null, own: true } : null;
  const viaPartner = !own && typeof nightOn === 'function' && typeof HISTORY !== 'undefined' ? nightOn(c, prevDay()) : null;
  return { hot: own || viaPartner, states: [...(e?.nightStates || [])], note: e?.nightNote || '', notes: { ...(e?.nightNotes || {}) }, calmWith: e?.calmWith || null };
};
const prevNightLine = id => { const n = prevNight(id), nef = nefPrevText(id); if (!n.hot && !n.states.length && !n.note && !nef) return '';
  const bits = [n.hot ? 'Nuit chaude' + (n.hot.with ? ' avec ' + whoLabel(n.hot.with) : '') + (n.notes['Nuit chaude'] ? ` (${n.notes['Nuit chaude']})` : '') : '', nightStatesText(id, n.states, n.notes, n.calmWith), n.note, nef].filter(Boolean);
  return `<p class="where">${icon('lips')}<span>Nuit précédente : ${esc(bits.join(' · '))}</span></p>`; };
const nightLine = id => {
  const n = nightOf(id), note = isKhurdan(id) ? (state[id].nightNote || '').trim() : '';
  const nn = state[id].nightNotes || {};
  const st = [state[id].nightStates?.size ? nightStatesText(id, state[id].nightStates, nn, calmWithOf(id)) : '', note].filter(Boolean).join(' · ');
  if (!n.hot) return st ? `<p class="where night-line">${icon('lips')}<span>Nuit à venir : ${esc(st)}</span></p>` : '';
  const bits = ['Nuit chaude'];
  if (n.with) bits.push('avec ' + esc(whoLabel(n.with)));
  if (nn['Nuit chaude']) bits[bits.length - 1] += ` (${esc(nn['Nuit chaude'])})`;
  if (n.with === 'client' && state[id].returnHour != null) bits.push(`retour à ${state[id].returnHour} h`);
  if (n.with === 'client' && CLIENT_PARTNER[id] && state[id].callPartner) bits.push('appel à ' + nameOf(CLIENT_PARTNER[id]));
  if (isKhurdan(id) && state[id].shell) bits.push('a offert un coquillage');
  if (gotShell(id)) bits.push('a reçu un coquillage au réveil');
  if (isFilmed(id)) bits.push(`filmé et publié en ligne (${viewsLabel(id)})`);
  if (n.isMan ? state[id].protect : n.with && (isChar(n.with) ? !isFem(n.with) && state[n.with].protect : n.with !== 'client' && pnjProtect(id, n.with))) bits.push('protégé');
  if (st) bits.push(esc(st));
  return `<p class="where night-line">${icon('lips')}<span>Nuit à venir : ${bits.join(' · ')}</span></p>`;
};

// Situation spéciale (maladie, hospitalisation…) : reste affichée en haut de la fiche jusqu'à ce qu'on la retire.
const alerts = { ankhbayar:'En exil temporaire', khubunjin:'En exil temporaire' };   // id → texte
// Événements de groupe, reconductibles chaque jour jusqu'à leur fin.
const EVENTS = [ { id:'couvre-feu', label:'Couvre-feu à Khurdan Iloh', group:'Khurdans', except:['ankhbayar', 'khubunjin'], active:true, today:true } ];
const eventsFor = c => EVENTS.filter(e => e.active && c.groups.includes(e.group) && !(e.except || []).includes(c.id));
const alertBlock = (id, editable) => {
  const a = alerts[id];
  if (a) return `<div class="alert" role="note">${icon('warn')}<p><strong>Attention</strong>${esc(a)}</p>${editable ? `<button type="button" class="link ico-btn" id="alert-off-${id}" title="Retirer" aria-label="Retirer">${icon('minus')}</button>` : ''}</div>`;
  if (!editable) return '';
  return state[id].alertEdit
    ? `<div class="alert edit">${icon('warn')}<input type="text" id="alert-text-${id}" placeholder="Ex. : hospitalisé après la chasse"><button type="button" class="btn" id="alert-save-${id}">Afficher</button></div>`
    : `<button type="button" class="link alert-add ico-btn" id="alert-add-${id}" title="Signaler une situation spéciale" aria-label="Signaler une situation spéciale">${icon('plus')}${icon('warn')}</button>`;
};
const eventsBlock = (c, editable) => eventsFor(c).map(e => editable
  ? `<div class="event">${icon('flag')}<label class="check-inline"><input type="checkbox" data-event="${e.id}" ${e.today ? 'checked' : ''}> ${esc(e.label)} — en vigueur aujourd'hui</label><button type="button" class="link ico-btn" data-event-end="${e.id}" title="Fin de l&#39;événement" aria-label="Fin de l&#39;événement">${icon('check')}</button></div>`
  : (e.today ? `<p class="where">${icon('flag')}<span>${esc(e.label)}</span></p>` : '')).join('');

// ---------- Fêtes saisonnières de FFXIV ----------
// Dates habituelles ; les dates exactes sont annoncées chaque année et pourront être ajustées.
const FESTIVALS = [
  { name:'Fête de la Transition', from:[11,31], to:[0,14] },
  { name:'La Valention', from:[1,1], to:[1,14] },
  { name:'Fête des Demoiselles', from:[2,1], to:[2,14] },
  { name:'Fête des Proeufs', from:[3,1], to:[3,14] },
  { name:'Festival du Gold Saucer', from:[4,15], to:[4,31] },
  { name:'Feux de la Mort', from:[7,1], to:[7,15] },
  { name:'Fête de la Commémoration', from:[7,20], to:[8,5] },
  { name:'Veillée des Saints', from:[9,18], to:[9,31] },
  { name:'La fête des étoiles', from:[11,15], to:[11,30] },
];
const md = (m, d) => m * 100 + d;
const festivalOn = day => {
  const x = md(day.getMonth(), day.getDate());
  return FESTIVALS.find(f => { const a = md(...f.from), b = md(...f.to); return a <= b ? x >= a && x <= b : x >= a || x <= b; }) || null;
};

// Les fêtes ne concernent que les personnages présents en Eorzea ce jour-là.
const inEorzeaToday = id => {
  const s = state[id];
  if (s.trip) return [s.trip.from, s.trip.to].some(l => l.region === 'eorzea');
  return (s.region || homeRegion(id)) === 'eorzea';
};
const inEorzeaRec = (c, rec) => rec?.real ? inEorzeaToday(c.id) : rec?.place ? PLACE_REGION[rec.place] === 'eorzea' : homeRegion(c.id) === 'eorzea';
const festivalFor = (c, d, rec) => inEorzeaRec(c, rec) ? festivalOn(d) : null;

// Jours khurdans : le Mois Blanc (premier jour de fonte des neiges sur la steppe, fête du Nouvel An
// sur une journée) et le Naadam (11 au 13 juillet, comme en Mongolie).
const khurdanDays = (c, d) => {
  if (!c.groups.includes('Khurdans')) return [];
  const out = [];
  if (sameDay(d, thawDay('ulaanbaatar', d.getFullYear()))) out.push('Mois Blanc');
  if (d.getMonth() === 6 && d.getDate() >= 11 && d.getDate() <= 13) out.push('Naadam');
  // Transhumance : changement d'iloh à chaque saison.
  const move = { 11: "Départ vers l'iloh d'hiver", 2: "Départ vers l'iloh de printemps", 5: "Départ vers l'iloh d'été", 8: "Départ vers l'iloh d'automne" };
  if (d.getDate() === 21 && move[d.getMonth()]) out.push(move[d.getMonth()]);
  return out;
};
// Anniversaires (dates éorzéennes des fiches converties : une lune par mois, astrale puis ombrale).
const BIRTHDAYS = { eoor:[8,29], tamachag:[10,16], khokkutsai:[1,27], ankhbayar:[7,22], davaajav:[1,8],
  taiga:[3,1], inkaraa:[3,26], tengis:[5,4], ogloo:[6,27], javkhaanhun:[11,1], echo:[2,16], unegen:[11,12], viggo:[4,22], yasmeen:[0,10], khopses:[6,22], hokkyoku:[1,29] };   // mois comptés à partir de 0 (0 = janvier)
const FRIENDS = [['tamachag','davaajav'], ['taiga','davaajav'], ['khokkutsai','ankhbayar']];
// Anniversaires vus dans un seul sens (qui voit → de qui).
const SEES_BIRTHDAY = {
  taiga:['ankhbayar', 'ogloo'],
  tamachag:['javkhaanhun'], davaajav:['javkhaanhun', 'hokkyoku'], khokkutsai:['javkhaanhun'],
  ogloo:['taiga'],
  javkhaanhun:['tamachag', 'davaajav', 'khokkutsai'],
  tengis:['ankhbayar'], ankhbayar:['tengis'],
};
const linkedTo = id => [...new Set([...[...PAIRS, ...FRIENDS].filter(p => p.includes(id)).map(p => p.find(x => x !== id)), ...(SEES_BIRTHDAY[id] || [])])];
// Anniversaires de PNJ proches (enfants…), affichés sur les fiches indiquées.
const PNJ_BIRTHDAYS = [
  { name:'Lahja', date:[1, 14], for:['khopses', 'viggo'] },          // fille de Khopses et Viggo, née le 14 février
  { name:'Shirkhegtei', date:[7, 30], for:['tamachag', 'taiga'] },   // fille de Tamachag et Taiga, née le 30 août
  { name:'Shiruun', date:[7, 16], for:['taiga', 'ogloo'] },          // 16 août
  { name:'Ushuaia', date:[6, 22], for:['davaajav'] },               // 22 juillet
];
// Né un 29 février : fêté le 28 février les années non bissextiles.
const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const bdayOn = ([m, day], d) => d.getMonth() === m && (d.getDate() === day || (m === 1 && day === 29 && !isLeap(d.getFullYear()) && d.getDate() === 28));
const birthdaysOn = (id, d) => [...[id, ...linkedTo(id)].filter(x => BIRTHDAYS[x] && bdayOn(BIRTHDAYS[x], d)).map(x => [nameOf(x), BIRTHDAYS[x]]),
    ...PNJ_BIRTHDAYS.filter(b => b.for.includes(id) && bdayOn(b.date, d)).map(b => [b.name, b.date])]
  .map(([n, [m, day]]) => 'Anniversaire ' + (/^[aeiouéè]/i.test(n) ? "d'" : 'de ') + n + (day !== d.getDate() ? ` (${day} en réalité)` : ''));
const specialDays = (c, d, rec) => [...khurdanDays(c, d), ...birthdaysOn(c.id, d), ...(f => f ? [f.name] : [])(festivalFor(c, d, rec))];

// ---------- États du jour : physique et mental ----------
// « En forme » exclut les autres états physiques ; Bon moral / Petit moral et Flemme / Productif s'excluent.
const PHYS = ['En forme', 'Fatigue', 'Douleur', 'Maladie', 'État second', 'En manque'];
const MENTAL = ['Bon moral', 'Petit moral', 'Nervosité', 'Inspiré', 'Flemme', 'Productif', 'Esprit travaillé'];
const MORAL = ['Bon moral', 'Petit moral'];
const MENTAL_EXCL = [MORAL, ['Flemme', 'Productif']];
// Chaque état coché a un champ de précision ; ces exemples s'affichent dans le champ.
const STATE_HINT = { 'Douleur':'blessure, articulation, nuit rigoureuse…', 'État second':"consommation d'alcool, de stupéfiant…",
  'En manque':'faim, sommeil, sexe, alcool, drogue…', 'Nervosité':'anxiété, stress, tension…', 'Esprit travaillé':'par le travail, la situation, une dispute…' };
// Libellés accordés : les personnages de Jynette sont au féminin.
const isFem = id => C.find(c => c.id === id)?.player === 'elle';
const FEM_LABEL = { 'Éprouvé de la nuit':'Éprouvée de la nuit', 'Inspiré':'Inspirée', 'Productif':'Productive', 'A été agité':'A été agitée' };
const physLabel = (id, p) => isFem(id) && FEM_LABEL[p] || p;
const stateText = (id, p, notes) => physLabel(id, p) + (notes?.[p] ? ` (${notes[p]})` : '');
const statesLine = (id, list, notes, ico) => list?.length ? `<p class="where">${icon(ico)}<span>${esc(list.map(p => stateText(id, p, notes)).join(', '))}</span></p>` : '';

// ---------- Arcs narratifs (durent au-delà d'une journée) ----------
let arcSeq = 1;
const ARCS = {};   // id → arcs ; vide au départ
const arcsOf = id => (ARCS[id] ||= []);

// ---------- Historique (exemple généré pour l'aperçu) ----------
const MOODS = ['Serein', 'Fatigué mais satisfait', 'Tendu', 'Joyeux', 'Pensif', 'Irritable', 'Nostalgique', 'Déterminé',
  'Tendre', 'Inquiet', 'Plein d\'entrain', 'Mélancolique', 'Agacé par la météo', 'Apaisé'];
// Humeurs d'exemple accordées au genre du personnage.
const MOOD_FEM = { 'Serein':'Sereine', 'Fatigué mais satisfait':'Fatiguée mais satisfaite', 'Tendu':'Tendue', 'Joyeux':'Joyeuse',
  'Pensif':'Pensive', 'Déterminé':'Déterminée', 'Inquiet':'Inquiète', "Plein d'entrain":"Pleine d'entrain",
  'Agacé par la météo':'Agacée par la météo', 'Apaisé':'Apaisée' };
const MOOD_MASC = Object.fromEntries(Object.entries(MOOD_FEM).map(([m, f]) => [f, m]));
const moodFor = (id, m) => isFem(id) ? MOOD_FEM[m] || m : m;
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const allActs = c => Object.values(c.acts).flat();
// ---------- Iloh Khurdan (appli de groupe des Khurdans) ----------
// Ces personnages sont recopiés chaque jour dans Iloh Khurdan par le service du VPS. Une activité peut y être masquée :
// ce jour-là (s.hideIloh, sur la fiche du jour) ou toujours (ILOH_HIDE_ALWAYS, réglé dans le mode gestion de la liste).
const ILOH_MIRROR = ['tamachag', 'khokkutsai', 'ankhbayar', 'tengis', 'taiga', 'inkaraa', 'khubunjin', 'ogloo', 'javkhaanhun', 'davaajav'];
// ---------- S9 Interact' (appli de groupe de Solution 9) : Echo et Prism, recopiés par le service s9-miroir ----------
// Même principe qu'Iloh : activité masquée ce jour-là (s.hideS9) ou toujours (S9_HIDE_ALWAYS) ; retour dans s9/{personnage}/months.
const S9_MIRROR = ['echo', 'prism'];
// Applis de groupe : chaque personnage recopié l'est dans une seule appli.
const DESTS = {
  iloh: { name: 'Iloh Khurdan', coll: 'iloh', mirror: ILOH_MIRROR, only: ILOH_ONLY, hideKey: 'hideIloh', group: "Personnages de l'Iloh", where: "l'Iloh Khurdan" },
  s9:   { name: "S9 Interact'", coll: 's9', mirror: S9_MIRROR, only: S9_ONLY, hideKey: 'hideS9', group: 'Personnages de Solution 9', where: "S9 Interact'" },
};
const destOf = id => Object.values(DESTS).find(d => d.mirror.includes(id)) || null;
const sendsToIloh = id => !!destOf(id);   // recopié dans une appli de groupe (Iloh Khurdan ou S9 Interact')
// ---------- Retour d'Iloh Khurdan : activités communes acceptées dans Iloh (lecture seule) ----------
// Écrites par le service du VPS dans iloh/{personnage}/months/{AAAA-MM} : { [jour]: { added: [activités], with: { activité: [personnages] } } }.
// Affichées avec la fiche (récap, image Discord, historique), sans modifier la journée enregistrée ici.
const ILOH_BACK = {};   // id → { 'AAAA-MM:J': { added, with } } (Iloh Khurdan ou S9 Interact', selon le personnage)
const ymKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}:${d.getDate()}`;
const ilohBackOf = (id, d) => sendsToIloh(id) && d ? ILOH_BACK[id]?.[ymKey(d)] || null : null;
const ilohName = x => isChar(x) ? nameOf(x) : x;
const ilohAnd = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
const ilohWithTxt = (b, l, own = []) => (w => w.length ? (own.length ? ' et ' : ' avec ') + ilohAnd(w.map(ilohName)) : '')((b?.with?.[l] || []).filter(x => !own.includes(x) && !own.map(nameOf).includes(ilohName(x))));   // own : déjà notés dans Journée RP
// Activités ajoutées dans Iloh qui ne figurent pas déjà sur la fiche.
const ilohAddedOf = (b, checked) => (b?.added || []).filter(l => !checked.has?.(l) && !checked.includes?.(l));
const ilohBackHtml = (b, checked) => { const add = ilohAddedOf(b, checked); return add.length
  ? `<div class="recap-infos iloh-back"><span>Sur ${esc(b.where || "l'Iloh Khurdan")}</span><p>${add.map(l => esc(l + ilohWithTxt(b, l))).join(' · ')}</p></div>` : ''; };

// ---------- L'Iloh depuis Journée RP : remplir entièrement les fiches Khurdans sans ouvrir Iloh Khurdan ----------
// Le service du VPS (iloh-miroir, pont.js) dépose le résumé de l'Iloh du jour dans iloh/_live/months/{AAAA-MM-JJ} :
// événements (dont l'événement du jour et ses actions), activités communes notées dans l'Iloh avec nos personnages,
// fiches validées de la tribu, demandes « J'y participe aussi », messages et demandes de logistique en attente.
// Nos gestes (s'inscrire, proposer, demander, répondre) sont notés sur la fiche du jour du personnage (s.ilohOps,
// jamais recopiée) : le service les exécute dans l'Iloh, avec les mêmes nouvelles que dans l'appli.
let ILOH_LIVE = null;
const ILOH_APP = 'https://nonomisu.github.io/khurdan/';
const ILOH_PLAYER = { corentin: 'nono', elle: 'jynette' };
const ilohLiveFor = id => ILOH_MIRROR.includes(id) && canEdit(id) && ILOH_LIVE?.iso === isoDay(rpDay);
const iN = x => ILOH_LIVE?.names?.[x] || (isChar(x) ? nameOf(x) : whoLabel(x));
const ilohView = { act: '', open: new Set(), draft: {} };
const ilohOp = (id, o) => { const k = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  (state[id].ilohOps ||= {})[k] = { ...o, at: Date.now(), day: isoDay(rpDay) }; window.RP_SYNC?.save?.(); return k; };
// Gestes pas encore traités par le service (affichés tout de suite, en attente).
const ilohPend = (id, f) => Object.entries(state[id]?.ilohOps || {}).filter(([k, o]) => !(k in (ILOH_LIVE?.ops || {})) && f(o)).map(([, o]) => o);
const ilohFail = id => { const ops = state[id]?.ilohOps || {}, last = Object.entries(ops).sort((a, b) => b[1].at - a[1].at).find(([k]) => k in (ILOH_LIVE?.ops || {}));
  return last && ILOH_LIVE.ops[last[0]] !== 'ok' && Date.now() - last[1].at < 10 * 60e3 ? ILOH_LIVE.ops[last[0]] : ''; };
const ilohRefresh = () => { const y = window.scrollY, h = fullH(); renderChar(current); holdHeight(h); window.scrollTo({ top: y }); holdPlace(null, y); };
// Fiche (déjà validée) modifiée par un geste de l'Iloh : republiée sur Discord, une fois affichée (l'image est prise à l'écran).
const ilohRepostIds = new Set();
const ilohRepost = id => { if (!state[id]?.done) return; if (current === id) { ilohRepostIds.delete(id); setTimeout(() => window.RP_DISCORD?.send?.(id), 400); } else ilohRepostIds.add(id); };
const ilohAddAct = (id, l, others, from, slots) => { const s = state[id], c = C.find(x => x.id === id);
  if (!allActs(c).includes(l) && !s.specials.includes(l)) s.specials.push(l);
  s.checked.add(l);
  if (!s.slots[l]?.length && slots?.length) s.slots[l] = [...slots];
  if (from) (s.withFrom ||= {})[l] = from;   // reprise : pas de nouvelle proposition aux autres
  others.filter(o => o !== id).forEach(o => setWith(id, l, o, true, true)); };
// 1. Activités communes de l'Iloh : celles où l'on a noté ce personnage, l'événement du jour, les événements où il est inscrit.
const ilohSharedHtml = id => { const L = ILOH_LIVE.shared?.[id] || [], s = state[id]; if (!L.length) return '';
  return `<div class="shared-acts iloh-shared"><p class="shared-h">${icon('users')}Activités communes de l'Iloh</p>${L.map((x, i) => `<div class="shared-item"><span>${
    x.kind === 'with' ? `${esc(iN(x.from))} a noté « ${esc(x.act)} » avec ${esc(andList([nameOf(id), ...x.others.map(iN)]))}.`
    : x.kind === 'evday' ? `Événement du jour « ${esc(x.evText)} » : ${esc(x.text)}${x.others.length ? ` avec ${esc(andList(x.others.map(iN)))}` : ''}.`
    : `Événement de l'Iloh : « ${esc(x.evText)} »${x.others.length ? ` avec ${esc(andList(x.others.map(iN)))}` : ''}.`}</span>
    ${s.checked.has(x.act) ? '<small class="joined">✓ Sur la fiche</small>' : `<button type="button" class="join-btn" data-iloh-add="${i}">${icon('plus')}L'ajouter à la fiche ${deName(nameOf(id))}</button>`}</div>`).join('')}</div>`; };
// 2. Événements de l'Iloh : participer, rejoindre ou proposer une action de l'événement du jour.
const ilohWhen = iso => iso === isoDay(rpDay) ? "aujourd'hui" : 'le ' + new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const ilohEventsHtml = id => { const E = ILOH_LIVE.events || []; if (!E.length) return '';
  const today = isoDay(rpDay);
  return `<div class="iloh-events"><p class="shared-h">${icon('flag')}Événements de l'Iloh</p>${E.map(e => {
    if (!e.daily) { const pend = ilohPend(id, o => o.op === 'evGo' && o.ev === e.id).at(-1), on = pend ? pend.on : e.going.includes(id);
      const others = e.going.filter(o => o !== id);
      return `<div class="iloh-ev"><b>${esc(e.label)}</b><span>${esc(e.text)}</span><small>${esc(ilohWhen(e.date))} · annoncé par ${esc(e.by)}${others.length ? ` · ${esc(andList(others.map(iN)))}` : ''}</small>
        <div class="place-list subs" role="group" aria-label="Participer"><button type="button" data-iloh-go="${esc(e.id)}" aria-pressed="${on}">${esc(nameOf(id))} participe</button>${pend ? '<small class="iloh-wait">envoi…</small>' : ''}</div></div>`; }
    const acts = e.acts.map(a => { const pend = ilohPend(id, o => o.op === 'evdayWho' && o.ev === e.id && o.aid === a.id).at(-1), on = pend ? pend.on : a.who.includes(id);
      return `<div class="iloh-act"><span>${esc(a.text)} <small>· ${esc(andList(a.who.map(iN)))}</small></span>${a.by === id ? '<small>proposée par ' + esc(nameOf(id)) + '</small>'
        : `<button type="button" class="link small" data-iloh-who="${esc(e.id)}:${esc(a.id)}" aria-pressed="${on}">${on ? '✓ ' + esc(nameOf(id)) + ' y participe' : 'Y participer'}</button>${pend ? '<small class="iloh-wait">envoi…</small>' : ''}`}</div>`; }).join('');
    const proposed = ilohPend(id, o => o.op === 'evdayAct' && o.ev === e.id).map(o => `<div class="iloh-act"><span>${esc(o.text)}</span><small class="iloh-wait">envoi…</small></div>`).join('');
    return `<div class="iloh-ev daily"><b>Événement du jour · ${esc(e.label)}</b><span>${esc(e.text)}</span><small>${esc(ilohWhen(e.date))} · annoncé par ${esc(e.by)}</small>
      ${acts || proposed ? `<div class="iloh-acts">${acts}${proposed}</div>` : '<small>Aucune action pour l\'instant.</small>'}
      ${e.date >= today ? `<div class="special-row"><input type="text" maxlength="120" data-iloh-text="${esc(e.id)}" value="${esc(ilohView.draft[e.id] || '')}" placeholder="Proposer une action (ex. : Apporter les fleurs)" enterkeyhint="send">
        <button type="button" class="btn" data-iloh-propose="${esc(e.id)}">Proposer</button></div>` : ''}</div>`; }).join('')}</div>`; };
// 3. « J'y participe aussi » sur les fiches validées des autres joueurs, et demandes reçues sur cette fiche.
const ilohJoinsHtml = id => { const my = ILOH_PLAYER[me], J = ILOH_LIVE.joins || [];
  const recv = J.filter(j => j.host === id && j.status === 'asked' && !ilohPend(id, o => o.op === 'joinAnswer' && o.jid === j.id).length);
  const mine = J.filter(j => j.chars.includes(id) && j.p === my);
  const F = Object.entries(ILOH_LIVE.fiches || {}).filter(([x, f]) => x !== id && f.player !== my);
  const asked = (host, act) => mine.some(j => j.host === host && j.act === act && j.status === 'asked') || ilohPend(id, o => o.op === 'joinAsk' && o.host === host && o.act === act).length;
  return `${recv.length ? `<div class="shared-acts iloh-recv"><p class="shared-h">${icon('users')}Ils y ont participé aussi</p>${recv.map(j => `<div class="shared-item"><span>${esc(ILOH_LIVE.players?.[j.p] || j.p)} : ${esc(andList(j.chars.map(iN)))} ${j.chars.length > 1 ? 'ont' : 'a'} aussi participé à « ${esc(j.act)} ».</span>
      <span class="join-ans"><button type="button" class="btn small" data-iloh-jok="${esc(j.id)}">Accepter</button><button type="button" class="link small" data-iloh-jno="${esc(j.id)}">Refuser</button></span></div>`).join('')}
      <p class="reserved">Accepter ajoute ${recv.length > 1 ? 'ces personnages' : 'ce personnage'} sur la fiche sans la rouvrir et la republie sur Discord. Les tirages restent les mêmes.</p></div>` : ''}
    ${F.length ? `<details class="iloh-join" data-iloh-fold="join"${ilohView.open.has(id + ':join') ? ' open' : ''}><summary>${icon('plus')}J'y participe aussi <small>(fiches validées de la tribu)</small></summary>
      ${F.map(([x, f]) => `<div class="iloh-fiche"><b>${esc(iN(x))}</b>${f.acts.map(a => { const st = mine.find(j => j.host === x && j.act === a.act && j.status !== 'asked');
        return `<div class="iloh-act"><span>${esc(a.act)}${a.with.length ? ` <small>avec ${esc(andList(a.with.map(iN)))}</small>` : ''}</span>${a.with.includes(id) ? '<small class="joined">✓ ' + esc(nameOf(id)) + ' y est</small>'
          : st ? `<small>${st.status === 'ok' ? '✓ accepté' : 'non retenu'}</small>` : asked(x, a.act) ? `<small class="iloh-wait">en attente</small>${(j => j ? ` <button type="button" class="link small" data-iloh-jcancel="${esc(j.id)}">Annuler</button>` : '')(mine.find(j => j.host === x && j.act === a.act && j.status === 'asked'))}`
          : `<button type="button" class="link small" data-iloh-jask="${esc(x)}" data-iloh-jact="${esc(a.act)}">${esc(nameOf(id))} y était aussi</button>`}</div>`; }).join('')}</div>`).join('')}</details>` : ''}`; };
// 4. Javkhaanhun et Khokkutsai : ce qui attend leur joueur dans l'Iloh (le nombre seulement, le contenu reste dans l'appli).
const ilohTodoHtml = id => { const t = ILOH_LIVE.todo || {};
  if (id === 'javkhaanhun') return `<p class="iloh-todo">${icon('bell')}<span>${t.mail ? `<b>${t.mail} nouveau${t.mail > 1 ? 'x' : ''} message${t.mail > 1 ? 's' : ''}</b> dans la boîte aux lettres.` : 'Aucun nouveau message dans la boîte aux lettres.'}</span> <a href="${ILOH_APP}?tableau" target="_blank" rel="noopener">Ouvrir le tableau</a></p>`;
  if (id === 'khokkutsai') return `<p class="iloh-todo">${icon('route')}<span>${t.logi ? `<b>${t.logi} demande${t.logi > 1 ? 's' : ''} de logistique</b> en cours.` : 'Aucune demande de logistique en cours.'}</span> <a href="${ILOH_APP}?logistique" target="_blank" rel="noopener">Ouvrir la logistique</a></p>`;
  return ''; };
const ilohLiveHtml = id => { if (!ilohLiveFor(id)) return '';
  const fail = ilohFail(id);
  return `<section class="iloh-live"><h3 class="chrono-h">${icon('star')}Iloh Khurdan <small>· aujourd'hui</small></h3>
    ${fail ? `<p class="proj-err reserved">Dernier geste non transmis : ${esc(fail)}.</p>` : ''}
    ${ilohTodoHtml(id)}${ilohSharedHtml(id)}${ilohEventsHtml(id)}${ilohJoinsHtml(id)}</section>`; };
// 5. Projets de l'Iloh : une catégorie par projet en cours, comme dans l'appli. Les actions d'une étape verrouillée ou terminée
//    ne se cochent pas ; une participation par jour et par projet (le service l'enregistre dans l'Iloh, avec les nouvelles).
const ilohProjMine = (id, P) => { const pend = ilohPend(id, o => o.op === 'projDo' && o.pid === P.id).at(-1); return pend ? (pend.on ? pend.act : null) : P.mine?.[id] || null; };
const ilohProjHtml = id => { const L = ilohLiveFor(id) ? ILOH_LIVE.projects || [] : []; if (!L.length) return '';
  return `<div class="proj-cats">${L.map(P => { const mine = ilohProjMine(id, P), wait = ilohPend(id, o => o.op === 'projDo' && o.pid === P.id).length, cur = P.steps.filter(x => x.open);
    // Étape réservée à d'autres personnages : l'action est fermée pour celui-ci.
    const rows = P.acts.map(a => a.open && a.deny?.includes(id) ? { ...a, open: false, tag: `Réservée à ${a.only}` } : a).sort((a, b) => !a.open - !b.open);
    let acc = 0;
    return `<details class="cat fold proj-cat" data-fold="proj-${esc(P.id)}" ${isFolded(id, 'proj-' + P.id) ? '' : 'open'}>
      <summary><h3>Projet · ${esc(P.title)}<small> · ${P.prog}/${P.total}</small></h3></summary>
      <div class="proj-cat-in"><div class="proj-bar" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="${P.total}" aria-valuenow="${P.prog}"><i style="width:${Math.min(100, Math.round(P.prog / Math.max(1, P.total) * 100))}%"></i>${P.steps.slice(0, -1).map(x => `<em style="left:${(acc += x.goal) / P.total * 100}%"></em>`).join('')}</div>
      ${cur.length && P.named ? `<p class="proj-cat-now">${icon('target')}<span>${cur.length > 1 ? 'Étapes en cours' : 'Étape en cours'} : ${cur.map(x => `« ${esc(x.name)} » (${x.n}/${x.goal})`).join(', ')}</span></p>` : ''}
      ${rows.map(r => `<div class="act-wrap"><label class="act proj-act${r.open ? '' : ' locked'}"><input type="checkbox" data-iloh-proj="${esc(P.id)}" data-iloh-pact="${esc(r.act)}" ${mine === r.act ? 'checked' : ''} ${(!r.open && mine !== r.act) || (mine && mine !== r.act) ? 'disabled' : ''}><span>${r.open ? '' : icon('lock')}${esc(r.act)}${r.tag ? `<small>${esc(r.tag)}</small>` : ''}</span></label></div>`).join('')}
      <p class="reserved">${mine ? `✓ ${esc(nameOf(id))} fait avancer le projet aujourd'hui (${esc(mine)})${wait ? ', envoi…' : '.'} Décoche pour annuler.` : `Une participation par jour ; l'activité cochée s'ajoute à la fiche${wait ? ' (envoi…)' : ''}.`}</p></div></details>`; }).join('')}</div>`; };
// Activité décochée ailleurs sur la fiche : la participation du jour qu'elle donnait est retirée.
const ilohProjUncheck = (id, l) => { if (ilohLiveFor(id)) (ILOH_LIVE.projects || []).forEach(P => { if (ilohProjMine(id, P) === l) ilohOp(id, { op: 'projDo', pid: P.id, act: l, on: false }); }); };
// Une demande acceptée (faite depuis Journée RP) : l'activité s'ajoute ici, sans tirage (la prise reste sur la fiche d'origine).
const ilohApplied = new Set();
const ilohApplyJoins = () => { if (!ILOH_LIVE || ILOH_LIVE.iso !== isoDay(rpDay)) return; const my = ILOH_PLAYER[me];
  (ILOH_LIVE.joins || []).forEach(j => { if (j.via !== 'jrp' || j.p !== my || j.status !== 'ok' || j.applied || ilohApplied.has(j.id)) return;
    if (ilohPend(j.chars[0], o => o.op === 'joinApplied' && o.jid === j.id).length || !canEdit(j.chars[0])) return;
    ilohApplied.add(j.id);
    j.chars.filter(c => canEdit(c) && state[c]).forEach(c => { ilohAddAct(c, j.act, [j.host], j.host, ILOH_LIVE.fiches?.[j.host]?.acts?.find(a => a.act === j.act)?.slots);
      (state[c].joinedOf ||= {})[j.act] = j.host; ilohRepost(c); });
    ilohOp(j.chars[0], { op: 'joinApplied', jid: j.id });
  }); };
document.addEventListener('toggle', e => { const d = e.target; if (!d.matches?.('[data-iloh-fold]') || !isChar(current)) return;
  const k = current + ':' + d.dataset.ilohFold; d.open ? ilohView.open.add(k) : ilohView.open.delete(k); }, true);
document.addEventListener('input', e => { const t = e.target.closest?.('[data-iloh-text]'); if (t) ilohView.draft[t.dataset.ilohText] = t.value; });
document.addEventListener('keydown', e => { const t = e.target.closest?.('[data-iloh-text]'); if (t && e.key === 'Enter') { e.preventDefault(); document.querySelector(`[data-iloh-propose="${CSS.escape(t.dataset.ilohText)}"]`)?.click(); } });
document.addEventListener('click', e => { const t = e.target, id = current; if (!isChar(id) || !ilohLiveFor(id)) return;
  const ad = t.closest('[data-iloh-add]'); if (ad) { const x = ILOH_LIVE.shared?.[id]?.[+ad.dataset.ilohAdd]; if (!x) return;
    ilohAddAct(id, x.act, x.kind === 'with' ? [x.from, ...x.others] : x.others, x.kind === 'with' ? x.from : x.others[0] || null, x.slots);
    window.RP_SYNC?.save?.(); ilohRepost(id); return ilohRefresh(); }
  const eg = t.closest('[data-iloh-go]'); if (eg) { ilohOp(id, { op: 'evGo', ev: eg.dataset.ilohGo, on: eg.getAttribute('aria-pressed') !== 'true' }); return ilohRefresh(); }
  const wh = t.closest('[data-iloh-who]'); if (wh) { const [ev, aid] = wh.dataset.ilohWho.split(':'); ilohOp(id, { op: 'evdayWho', ev, aid, on: wh.getAttribute('aria-pressed') !== 'true' }); return ilohRefresh(); }
  const pr = t.closest('[data-iloh-propose]'); if (pr) { const ev = pr.dataset.ilohPropose, f = document.querySelector(`[data-iloh-text="${CSS.escape(ev)}"]`), v = (f?.value || '').trim().replace(/\s+/g, ' ');
    if (!v) return f?.focus(); ilohOp(id, { op: 'evdayAct', ev, text: v }); ilohView.draft[ev] = ''; return ilohRefresh(); }
  const ja = t.closest('[data-iloh-jask]'); if (ja) { ilohOp(id, { op: 'joinAsk', host: ja.dataset.ilohJask, act: ja.dataset.ilohJact }); return ilohRefresh(); }
  const pj = t.closest('[data-iloh-proj]'); if (pj) { const P = (ILOH_LIVE.projects || []).find(x => x.id === pj.dataset.ilohProj), l = pj.dataset.ilohPact; if (!P) return;
    const mine = ilohProjMine(id, P), a = P.acts.find(x => x.act === l);
    if (mine === l) ilohOp(id, { op: 'projDo', pid: P.id, act: l, on: false });
    else if (!mine && a?.open && !a.deny?.includes(id)) { const s = state[id], c = C.find(x => x.id === id);
      if (!allActs(c).includes(l) && !s.specials.includes(l)) s.specials.push(l);
      s.checked.add(l); ilohOp(id, { op: 'projDo', pid: P.id, act: l, on: true }); ilohRepost(id); }
    return ilohRefresh(); }
  const jc = t.closest('[data-iloh-jcancel]'); if (jc) { ilohOp(id, { op: 'joinCancel', jid: jc.dataset.ilohJcancel }); return ilohRefresh(); }
  const jo = t.closest('[data-iloh-jok]'), jn = t.closest('[data-iloh-jno]');
  if (jo || jn) { const j = (ILOH_LIVE.joins || []).find(x => x.id === (jo || jn).dataset[jo ? 'ilohJok' : 'ilohJno']); if (!j) return;
    if (jo && state[id].checked.has(j.act)) {
      const s = state[id];
      // La chasse est déjà tirée : ses chasseurs d'origine sont figés avant d'ajouter les nouveaux (le tirage ne change pas).
      if (HUNTS[id]?.acts?.[j.act]) { s.huntCrew ||= {}; if (!(j.act in s.huntCrew)) s.huntCrew[j.act] = withOf(s.withActs, j.act); }
      j.chars.forEach(c => setWith(id, j.act, c, true, true)); ilohRepost(id); }
    ilohOp(id, { op: 'joinAnswer', jid: j.id, ok: !!jo && state[id].checked.has(j.act) }); return ilohRefresh(); }
});

// ---------- Capture du jour : enregistrée (compressée) à côté de la fiche, dans days/{perso}/months/{AAAA-MM-JJ}~shot ----------
// Ainsi elle reste après un rechargement, et le service du VPS la recopie dans Iloh Khurdan (fiche publiée et image Discord).
const SHOTS = {};
const shotOf = id => SHOTS[id] || null;
// Plus grand côté 1400 px, JPEG ; on réduit jusqu'à rester sous ~600 Ko (une fiche Firestore est limitée à 1 Mo).
const compressShot = file => new Promise((ok, ko) => { const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => { URL.revokeObjectURL(url); let side = 1400, q = .8, out = '';
    for (let i = 0; i < 8; i++) { const k = Math.min(1, side / Math.max(im.width, im.height)), cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      out = cv.toDataURL('image/jpeg', q); if (out.length < 600e3) break; side *= .8; q = Math.max(.55, q - .07); }
    ok(out); };
  im.onerror = () => { URL.revokeObjectURL(url); ko(new Error('image')); }; im.src = url; });
const ILOH_HIDE_ALWAYS = {};   // id → Set d'activités toujours masquées dans Iloh Khurdan
const S9_HIDE_ALWAYS = {};     // id → Set d'activités toujours masquées dans S9 Interact'
const alwaysOf = id => destOf(id)?.coll === 's9' ? S9_HIDE_ALWAYS : ILOH_HIDE_ALWAYS;
const ilohAlways = (id, l) => !!alwaysOf(id)[id]?.has(l);
const hideKeyOf = id => destOf(id)?.hideKey || 'hideIloh';
const ilohHidden = (id, l) => ilohAlways(id, l) || !!state[id][hideKeyOf(id)]?.has(l);
const destName = id => destOf(id)?.name || 'Iloh Khurdan';
const dayRecord = (c, d) => {
  const s = state[c.id], city = defaultCity(c.id);
  const cond = city ? (() => { const tp = tempAt(city, d); return { ...cityWeather(city, tp, d), tp }; })() : null;
  if (sameDay(d, rpDay)) {
    const bAdd = ilohAddedOf(ilohBackOf(c.id, d), s.checked);   // activités communes acceptées dans Iloh Khurdan / S9 Interact'
    const filled = s.done || s.mood || s.checked.size || rpPlayed[c.id] || s.trip || bAdd.length;
    return filled ? { rp: rpPlayed[c.id] || null, mood: s.mood, acts: [...s.checked], ilohAdded: bAdd, returnHour: s.returnHour ?? null, call: !!s.callPartner, slots: s.slots, place: s.places.size ? [...s.places][0] : '', region: s.region || homeRegion(c.id),
      cond, hot: nightOf(c.id).hot, with: nightOf(c.id).with || null, trip: !!s.trip, tripInfo: s.trip ? { from: s.trip.from.region, to: s.trip.to.region, modes: [...(s.trip.modes || [])], minutes: s.trip.minutes || 0, reason: s.trip.reason || '' } : null,
      phys: [...(s.phys || [])], mental: [...(s.mental || [])], nightStates: [...(s.nightStates || [])], nightNote: s.nightNote || '', nightNotes: { ...(s.nightNotes || {}) }, calmWith: calmWithOf(c.id), intime: s.intime || '', nefaste: [NEF.host, NEF.partner].includes(c.id) ? nefText() : '', faits: s.faits || '', intimeWith: [...(s.intimeWith || [])], withActs: { ...(s.withActs || {}) }, privWith: { ...(s.privWith || {}) }, notes: { ...(s.stateNotes || {}) }, real: true } : null;
  }
  if (d > rpDay) return null;
  const e0 = HISTORY[c.id]?.[keyOf(d)];
  // Jouée en RP : notée sur sa fiche, ou sur celle de son partenaire de jeu (la sienne a pu ne pas être enregistrée)
  const rp = e0?.rp || C.find(x => x.id !== c.id && HISTORY[x.id]?.[keyOf(d)]?.rp === c.id)?.id || null;
  // Activités communes acceptées dans Iloh Khurdan / S9 Interact' ce jour-là : comptées avec celles de la fiche.
  const back = ilohBackOf(c.id, d), bAdd = back ? ilohAddedOf(back, [...(e0?.checked || [])]) : [];
  if (!rp && !bAdd.length && (!e0 || !(e0.done || e0.mood || e0.checked?.size || e0.checked?.length || e0.trip))) return null;
  const e = e0 || {};
  return { rp, mood: e.mood || '', acts: [...(e.checked || [])].filter(a => a !== 'Voyage'), ilohAdded: bAdd, slots: e.slots || {}, place: [...(e.places || [])][0] || '', region: e.region || homeRegion(c.id),
    cond, hot: !!e.night?.hot, with: e.night?.with || null, trip: !!e.trip, returnHour: e.returnHour ?? null, call: !!e.callPartner,
    tripInfo: e.trip ? { from: e.trip.from?.region, to: e.trip.to?.region, modes: [...(e.trip.modes || [])], minutes: e.trip.minutes || 0, reason: e.trip.reason || '' } : null,
    phys: [...(e.phys || [])].filter(p => !MORAL.includes(p)), mental: [...(e.mental || []), ...[...(e.phys || [])].filter(p => MORAL.includes(p))],
    notes: e.stateNotes || {}, nightStates: [...(e.nightStates || [])], nightNote: e.nightNote || '', nightNotes: e.nightNotes || {}, calmWith: e.calmWith || null, intime: e.intime || '', nefaste: e.nefaste || '', faits: e.faits || '', intimeWith: [...(e.intimeWith || [])], withActs: { ...Object.fromEntries(bAdd.map(l => [l, back.with?.[l] || []])), ...(e.withActs || {}) }, privWith: e.privWith || {}, real: true };
};
// Journées enregistrées, par personnage puis par date (clé keyOf) — remplies par sync.js.
const HISTORY = {};
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
// Activités d'une journée pour les statistiques et le wrap : celles de la fiche, plus les activités communes acceptées dans Iloh Khurdan / S9 Interact'.
const actsOf = r => [...r.acts, ...(r.ilohAdded || [])];
const tally = arr => Object.entries(arr.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1]);
// Nuit chaude d'un personnage un jour donné : celle de sa fiche, ou celle cochée par son ou sa partenaire
// (la fiche du partenaire suffit, même si la sienne n'a pas été remplie ce jour-là).
const nightOn = (c, d) => {
  const r = dayRecord(c, d); if (r?.hot) return { with: r.with };
  if (d > rpDay || sameDay(d, rpDay) || typeof HISTORY === 'undefined') return null;
  const k = keyOf(d), n = id => HISTORY[id]?.[k]?.night;
  const p = C.find(x => x.id !== c.id && n(x.id)?.hot && n(x.id).with === c.id);
  return p ? { with: p.id } : null;
};
const statsFor = (c, days) => {
  const recs = days.map(d => [d, dayRecord(c, d)]).filter(([, r]) => r);
  const temps = recs.filter(([, r]) => r.cond).map(([d, r]) => ({ d, max: r.cond.tp.max, min: r.cond.tp.min }));
  return {
    filled: recs.length, total: days.filter(d => d <= rpDay).length,
    acts: tally(recs.flatMap(([, r]) => actsOf(r))).slice(0, 3),
    places: tally(recs.map(([, r]) => r.place).filter(Boolean)).slice(0, 3),
    moods: tally(recs.map(([, r]) => r.mood).filter(Boolean)).slice(0, 2),
    weather: tally(recs.filter(([, r]) => r.cond).map(([, r]) => r.cond.label)).slice(0, 2),
    hottest: temps.reduce((a, b) => !a || b.max > a.max ? b : a, null),
    coldest: temps.reduce((a, b) => !a || b.min < a.min ? b : a, null),
    nights: days.filter(d => nightOn(c, d)).length, trips: recs.filter(([, r]) => r.trip).length,
    phys: tally(recs.flatMap(([, r]) => r.phys.map(p => physLabel(c.id, p)))).slice(0, 2),
    mental: tally(recs.flatMap(([, r]) => (r.mental || []).map(p => physLabel(c.id, p)))).slice(0, 2),
  };
};
// Wrap annuel : proposé (notification + envoi Discord) à partir du 26 décembre.
let simulateWrapDay = false;   // aperçu secret de Nono : simuler le 26 décembre
// Surprise : avant le 26 décembre, rien ne laisse deviner le wrap. Seul l'aperçu secret
// (lien terminé par #apercu-wrap) permet à Nono de le tester.
const wrapVisible = () => wrapReady() || (me === 'corentin' && (() => { try { return location.hash === '#apercu-wrap'; } catch { return false; } })());
// Le wrap est disponible du 26 décembre au 9 janvier ; en janvier, il porte sur l'année écoulée.
const wrapReady = () => simulateWrapDay || (rpDay.getMonth() === 11 && rpDay.getDate() >= 26) || (rpDay.getMonth() === 0 && rpDay.getDate() <= 9);
const wrapYear = () => rpDay.getMonth() === 0 ? rpDay.getFullYear() - 1 : rpDay.getFullYear();
const wrapBanner = (onClick) => wrapReady() ? `<div class="wrap-banner">${icon('star')}<div><b>Et si on revivait cette année ?</b>
  <span>Les wraps ${wrapYear()} sont prêts et ont été envoyés sur Discord.</span></div>${onClick}</div>` : '';
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
// Mois abrégés (frise, mosaïque).
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
// « à » devant un lieu : au Ralliement, aux Faubourgs, chez Eoor.
const aLieu = l => /^Le /.test(l) ? 'au ' + esc(l.slice(3)) : /^Les /.test(l) ? 'aux ' + esc(l.slice(4)) : /^Chez /i.test(l) ? 'chez ' + esc(l.slice(5)) : 'à ' + esc(l);
const fmtDay = d => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const listOf = pairs => pairs.length ? pairs.map(([k, n]) => `${esc(k)} <small>×${n}</small>`).join(', ') : '—';

// ---------- Wrap : statistiques amusantes ----------
const DIST = { // distances « éorzéennes » entre régions, en km (estimation fantaisiste)
  'eorzea-ilsabard':1500, 'eorzea-othard':6000, 'eorzea-thavnair':4000, 'eorzea-tural':8000,
  'ilsabard-othard':5000, 'ilsabard-thavnair':3500, 'ilsabard-tural':9000,
  'othard-thavnair':4500, 'othard-tural':7000, 'thavnair-tural':9000 };
const distOf = (a, b) => !a || !b ? 0 : a === b ? 300 : DIST[a + '-' + b] || DIST[b + '-' + a] || 2000;
const STOP = new Set(['mais', 'avec', 'pour', 'dans', 'plus', 'très', 'tout', 'bien', 'après', 'cette', 'entre', 'encore']);
const MOOD_COLORS = { Serein:'#7fb3a6', Joyeux:'#e7c35a', "Plein d'entrain":'#f0a35c', Tendre:'#e38fa8', Apaisé:'#8fc3d8', Pensif:'#9a9cc9',
  Nostalgique:'#a98bbf', Déterminé:'#c96f4a', Tendu:'#b86060', Irritable:'#c0504d', Inquiet:'#8a7f9e', Mélancolique:'#6f7fa6',
  'Fatigué mais satisfait':'#b5a37c', 'Agacé par la météo':'#7d8b8f' };
const SEASONS = ['hiver', 'hiver', 'printemps', 'printemps', 'printemps', 'été', 'été', 'été', 'automne', 'automne', 'automne', 'hiver'];
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const wrapExtras = (c, y) => {
  const fem = c.player === 'elle', e = fem ? 'e' : '';
  const days = Array.from({ length:366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y && d <= rpDay);
  const recs = days.map(d => [d, dayRecord(c, d)]);
  const filled = recs.filter(([, r]) => r);
  // série la plus longue
  let best = 0, run = 0; recs.forEach(([, r]) => { run = r ? run + 1 : 0; best = Math.max(best, run); });
  // mot de l'année
  const words = tally(filled.flatMap(([, r]) => (r.mood || '').toLowerCase().match(/[a-zàâçéèêëîïôûùüÿœ']{4,}/g) || []).filter(w => !STOP.has(w)));
  // périodes de la journée
  const slotIds = filled.flatMap(([, r]) => Object.values(r.slots || {}).flat());
  const late = slotIds.filter(x => x === 'soir' || x === 'nuit').length, early = slotIds.filter(x => x === 'aube' || x === 'matin').length;
  // mois et saison
  const byMonth = tally(filled.map(([d]) => d.getMonth()));
  const bestMonth = byMonth.length ? +byMonth[0][0] : null;
  const seasons = tally(filled.map(([d]) => SEASONS[d.getMonth()]));
  // voyages
  const trips = filled.filter(([, r]) => r.tripInfo).map(([, r]) => r.tripInfo);
  const km = trips.reduce((a, t) => a + distOf(t.from, t.to), 0);
  const modes = tally(trips.flatMap(t => t.modes));
  const regions = new Set(filled.map(([, r]) => r.region).filter(Boolean));
  trips.forEach(t => { regions.add(t.from); regions.add(t.to); });
  const zones = new Set(filled.map(([, r]) => ZONE_OF[r.place] || PLACE_REGION[r.place]).filter(Boolean));
  const homeDays = filled.filter(([, r]) => !r.region || r.region === homeRegion(c.id)).length;
  // météo
  const withCond = filled.filter(([, r]) => r.cond);
  const rain = withCond.filter(([, r]) => ['Pluie', 'Orages'].includes(r.cond.label)).length;
  const snow = withCond.filter(([, r]) => ['Neige', 'Blizzard'].includes(r.cond.label)).length;
  const hot = withCond.reduce((a, [d, r]) => !a || r.cond.tp.max > a.t ? { t:r.cond.tp.max, d, where:r.place } : a, null);
  // liens
  const names = tally(filled.flatMap(([, r]) => actsOf(r).flatMap(a => (a.match(/(?:avec|de|à) ([A-ZÉ][\wéèï'-]+)/g) || []).map(m => m.replace(/^(avec|de|à) /, '')))
    .filter(n => !['Rhalgr', 'Werlyt', 'Bazar', 'Gridania', 'Ala', 'Rocasternes', 'Khurdans', 'Ul', 'La'].includes(n))));
  const nightsByMonth = tally(filled.filter(([, r]) => r.hot).map(([d]) => d.getMonth()));
  // fêtes et jours spéciaux
  const fests = new Set(filled.map(([d, r]) => festivalFor(c, d, r)?.name).filter(Boolean));
  const bdays = filled.filter(([d]) => birthdaysOn(c.id, d).length).length;
  const khurdan = filled.flatMap(([d]) => khurdanDays(c, d));
  // humour
  const physAll = filled.flatMap(([, r]) => r.phys);
  const drunk = physAll.filter(x => x === 'Ivresse').length, hurt = physAll.filter(x => x === 'Blessure').length;
  const curfew = c.groups.includes('Khurdans') && !(EVENTS[0].except || []).includes(c.id) ? filled.filter(([d]) => d >= new Date(y, 9, 1)).length : 0;
  const actCount = tally(filled.flatMap(([, r]) => actsOf(r)));
  const neglected = allActs(c).filter(a => !actCount.some(([k]) => k === a));
  const low = actCount.length && actCount[actCount.length - 1][1] <= actCount[0][1] / 4 ? actCount[actCount.length - 1] : null;
  const least = neglected.length ? [neglected[0], 0] : low;
  // frise des humeurs : humeur dominante de chaque mois
  const frieze = Array.from({ length:12 }, (_, m) => { const t = tally(filled.filter(([d]) => d.getMonth() === m).map(([, r]) => r.mood).filter(Boolean)); return t[0]?.[0] || null; });
  // titre de l'année
  const ratioHome = pct(homeDays, filled.length);
  const signature = { eoor:'Le Diplomate', tamachag:'Le Khan infatigable', davaajav:"L'Archéologue", khopses:'La Reine du boudoir', ankhbayar:'Le Chasseur exilé' };
  const title = drunk >= 8 ? (fem ? 'La Fêtarde' : 'Le Fêtard')
    : trips.length >= 6 ? (fem ? "L'Aventurière" : "L'Aventurier")
    : ratioHome >= 85 ? (fem ? 'La Casanière' : 'Le Casanier')
    : signature[c.id] || "L'Insaisissable";
  const partner = pairOf(c.id)?.find(x => x !== c.id) || null;
  return { fem, filled, best, word: words[0]?.[0] || null, late, early, slotsTotal: slotIds.length,
    first: filled[0], last: filled[filled.length - 1], bestMonth, season: seasons[0]?.[0],
    trips, km, mode: modes[0]?.[0], regions, zones, ratioHome, rain, snow, hot,
    duo: names[0] || null, nightsMonth: nightsByMonth[0] ? [+nightsByMonth[0][0], nightsByMonth[0][1]] : null,
    fests, bdays, khurdan, drunk, hurt, curfew, least, frieze, title, partner };
};
// Duo le plus chaud de l'année, toutes paires confondues.
const hotDuoCache = {};
// Temps de voyage cumulé dans l'année (minutes renseignées dans la section Voyage).
const travelTime = (c, y) => Array.from({ length:366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y && d <= rpDay)
  .reduce((a, d) => a + (dayRecord(c, d)?.tripInfo?.minutes || 0), 0);
// Palme du plus grand voyageur / de la plus grande voyageuse : tous personnages confondus (mise en cache avec le duo).
const topTraveler = y => hotDuoCache['travel:' + y] ||= C.map(c => ({ id: c.id, min: travelTime(c, y) })).filter(x => x.min > 0).sort((a, b) => b.min - a.min)[0] || null;
const travelerTitle = id => isFem(id) ? 'Plus grande voyageuse' : 'Plus grand voyageur';
const hottestDuo = y => hotDuoCache[y] ||= PAIRS.map(p => {
  const days = Array.from({ length:366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y && d <= rpDay);
  const n = days.filter(d => p.some(id => { const r = dayRecord(C.find(c => c.id === id), d); return r?.hot && (!r.with || p.includes(r.with)); })).length;   // nuits passées ensemble
  return { pair:p, n };
}).sort((a, b) => b.n - a.n)[0];
// Duo de l'année : parmi tous les duos de personnages, celui qui a fait le plus d'activités ensemble
// (« avec d'autres personnages » sous les activités, et activités communes acceptées dans Iloh Khurdan / S9 Interact').
// Une même activité notée sur les deux fiches ne compte qu'une fois ; à trois ou plus, chaque duo présent compte.
const actDuo = y => {
  const key = 'acts:' + y; if (key in hotDuoCache) return hotDuoCache[key];
  const days = Array.from({ length:366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y && d <= rpDay);
  const seen = new Set(), n = {};
  for (const c of C) for (const d of days) {
    const r = dayRecord(c, d); if (!r?.withActs) continue;
    for (const [l, who] of Object.entries(r.withActs)) {
      const ppl = [...new Set([c.id, ...[].concat(who || [])].filter(isChar))].sort();
      for (let i = 0; i < ppl.length; i++) for (let j = i + 1; j < ppl.length; j++) {
        const pk = ppl[i] + '+' + ppl[j], k = keyOf(d) + '|' + l + '|' + pk;
        if (!seen.has(k)) { seen.add(k); n[pk] = (n[pk] || 0) + 1; }
      }
    }
  }
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
  return hotDuoCache[key] = best ? { pair: best[0].split('+'), n: best[1] } : null;
};
// Duel sous les draps (wrap de Taiga) : qui a passé le plus de nuits chaudes avec elle ?
const nightPartners = (c, x) => [...new Set(x.filled.filter(([, r]) => r.hot).map(([, r]) => r.with || partnerOf(c.id)).filter(w => w && w !== 'client'))];
const battleHtml = (c, x) => {
  const fem = isFem(c.id), hotDays = x.filled.filter(([, r]) => r.hot);
  // Rivaux : toutes les personnes indiquées dans « La nuit » au fil de l'année.
  const rivals = nightPartners(c, x);
  const counts = rivals.map(id => ({ id, n: hotDays.filter(([, r]) => (r.with || partnerOf(c.id)) === id).length,
    rough: hotDays.filter(([, r]) => (r.with || partnerOf(c.id)) === id && (r.phys.includes('Éprouvé de la nuit') || (r.phys.includes('Douleur') && /nuit/i.test(r.notes?.Douleur || '')))).length }));
  const [ra, rb] = [...counts].sort((p, q) => q.rough - p.rough);
  const total = counts.reduce((a, b) => a + b.n, 0) || 1;
  const [a, b] = [...counts].sort((p, q) => q.n - p.n);
  const tie = a.n === b.n;
  // Genre des rivaux : celui de la fiche pour un personnage, sinon le sexe opposé au personnage (amantes / amants).
  const L = k => esc(whoLabel(k.id)), F = k => isChar(k.id) ? isFem(k.id) : !fem;
  const de = n => (/^[aeiouéèh]/i.test(n) ? "d'" : 'de ') + n;
  return `<h3 class="wrap-sec">Duel sous les draps</h3>
    <div class="battle">
      ${counts.map(k => `<div class="battle-row ${!tie && k.id === a.id ? 'win' : ''}"><span>${L(k)}</span>
        <div class="bar"><i style="width:${Math.round(k.n * 100 / total)}%"></i></div><b>${k.n}</b></div>`).join('')}
      ${tie ? `<p class="battle-joke">Égalité parfaite. ${c.name} ne choisit pas : ${fem ? 'elle' : 'il'} collectionne.</p>` : `
      <p class="battle-joke">${L(a)} remporte la couche haut la main : avec ${F(a) ? 'elle' : 'lui'}, les nuits ${de(c.name)} ont tourné au brasier.</p>
      <p class="battle-joke">${a.n >= b.n * 2 ? 'On voit vite qui lui offrait les meilleurs orgasmes…' : `${L(b)} talonne de près : la course aux orgasmes reste ouverte…`}</p>`}
      <h4 class="battle-sub">Lendemains éprouvants</h4>
      ${counts.map(k => `<div class="battle-row ${ra.rough > rb.rough && k.id === ra.id ? 'win' : ''}"><span>${L(k)}</span>
        <div class="bar"><i style="width:${Math.round(k.rough * 100 / Math.max(1, ra.rough))}%"></i></div><b>${k.rough}</b></div>`).join('')}
      <p class="battle-joke">${ra.rough === rb.rough ? `Personne ne ${fem ? 'la' : 'le'} ménage plus que l'autre : match nul, et des courbatures pour tout le monde.`
        : `Mention spéciale à ${L(ra)}, ${F(ra) ? 'celle' : 'celui'} ${fem ? 'qui lui a le plus fait trembler les jambes' : 'qui a le plus vidé ses réserves'} : ${ra.rough} réveil${ra.rough > 1 ? 's' : ''} « ${physLabel(c.id, 'Éprouvé de la nuit').toLowerCase()} ».${ra.n < a.n ? ' Moins souvent, mais plus fort.' : ''}`}</p>
    </div>`;
};
// Wrap de Khopses : ses nuits avec un client, et le duel clients contre Viggo.
const DAY_FULL = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const clientsHtml = (c, x) => {
  const v = CLIENT_PARTNER[c.id]; if (!v) return '';
  const hot = x.filled.filter(([, r]) => r.hot), cl = hot.filter(([, r]) => r.with === 'client');
  const withV = hot.filter(([, r]) => (r.with || partnerOf(c.id)) === v).length;
  if (!cl.length && !withV) return '';
  const V = esc(nameOf(v)), card = (label, value, small = '') => `<div class="fx"><span class="fx-label">${label}</span><b>${value}</b>${small ? `<small>${small}</small>` : ''}</div>`;
  const top = tally(cl.map(([d]) => d.getMonth()))[0];
  const rets = cl.filter(([, r]) => r.returnHour != null);
  const avg = rets.length ? Math.round(rets.reduce((a, [, r]) => a + r.returnHour, 0) / rets.length) : null;
  const latest = rets.reduce((a, [d, r]) => !a || r.returnHour > a.h ? { h: r.returnHour, d } : a, null);
  const calls = cl.filter(([, r]) => r.call).length;
  const days = [...(WORKDAYS[c.id] || [])].sort((a, b) => a - b).map(i => DAY_FULL[i - 1]);
  const max = Math.max(1, cl.length, withV), win = withV > cl.length ? 'v' : cl.length > withV ? 'c' : '';
  return `<h3 class="wrap-sec">Côté clients</h3>
    <div class="fx-grid">
      ${card('Nuits avec un client', cl.length, pct(cl.length, hot.length) + ' % de ses nuits chaudes')}
      ${top ? card('Mois le plus chargé', MONTHS[+top[0]], top[1] + ' client' + (top[1] > 1 ? 's' : '')) : ''}
      ${avg !== null ? card('Retour à la maison', 'vers ' + avg + ' h', `au plus tard à ${latest.h} h, le ${fmtDay(latest.d)}`) : ''}
      ${cl.length ? card('Appels à ' + V, calls, calls ? 'pendant une nuit avec un client' : 'jamais pendant une nuit avec un client') : ''}
      ${days.length ? card('Jours de travail', ilohAnd(days)) : ''}
    </div>
    <div class="battle">
      <div class="battle-row ${win === 'v' ? 'win' : ''}"><span>${V}</span><div class="bar"><i style="width:${Math.round(withV * 100 / max)}%"></i></div><b>${withV}</b></div>
      <div class="battle-row ${win === 'c' ? 'win' : ''}"><span>Les clients</span><div class="bar"><i style="width:${Math.round(cl.length * 100 / max)}%"></i></div><b>${cl.length}</b></div>
      <p class="battle-joke">${win === 'v' ? `${V} garde l'avantage : la maison reste son lit préféré.`
        : win === 'c' ? `Les clients ont eu sa préférence cette année… ${V} a beaucoup dormi seul.`
        : `Égalité parfaite entre ${V} et les clients : ${esc(c.name)} partage ses nuits à parts égales.`}</p>
    </div>`;
};
const faceStats = (c, y) => { const x = wrapExtras(c, y); return { name:c.name, days:x.filled.length, trips:x.trips.length, km:x.km, nights:x.filled.filter(([, r]) => r.hot).length, top: tally(x.filled.flatMap(([, r]) => actsOf(r)))[0]?.[0] || '—' }; };
const wrapExtrasHtml = (c, y) => {
  const x = wrapExtras(c, y), lateRatio = pct(x.late, x.late + x.early);
  const card = (label, value, small = '') => `<div class="fx"><span class="fx-label">${label}</span><b>${value}</b>${small ? `<small>${small}</small>` : ''}</div>`;
  const p = x.partner && C.find(k => k.id === x.partner);
  const ps = p ? faceStats(p, y) : null, me = p ? faceStats(c, y) : null;
  return `
    <div class="wrap-title"><span>Titre de l'année</span><b>${x.title}</b></div>
    <h3 class="wrap-sec">Records</h3>
    <div class="fx-grid">
      ${card('Plus longue série', x.best + ' jours', "d'affilée")}
      ${x.word ? card("Mot de l'année", '« ' + esc(x.word) + ' »') : ''}
      ${x.slotsTotal ? card(lateRatio >= 50 ? 'Oiseau de nuit' : 'Lève-tôt', (lateRatio >= 50 ? lateRatio : 100 - lateRatio) + ' %', lateRatio >= 50 ? 'de ses activités le soir ou la nuit' : "de ses activités à l'aube ou le matin") : ''}
      ${(j => j ? card('Malbouffe de l\'année', esc(j[0]), `commandé ${j[1]} fois`) : '')(RANDOM_ACTS[JUNK_ACT] && allActs(c).includes(JUNK_ACT) ? junkOfYear(c, y)[0] : null)}
      ${x.bestMonth !== null ? card('Mois le plus rempli', MONTHS[x.bestMonth], 'saison préférée : ' + x.season) : ''}
    </div>
    ${x.first ? `<div class="mood-pair"><div><span>Premier mood</span><q>${esc(x.first[1].mood)}</q><small>${fmtDay(x.first[0])}</small></div>
      <div><span>Dernier mood</span><q>${esc(x.last[1].mood)}</q><small>${fmtDay(x.last[0])}</small></div></div>` : ''}
    ${(v => !FILM_PAIR.includes(c.id) || !v.length ? '' : (() => {
      const top = v.reduce((a, b) => b.views > a.views ? b : a), flop = v.reduce((a, b) => b.views < a.views ? b : a);
      const vues = vuesTxt;
      return `<h3 class="wrap-sec">Vidéos en ligne</h3>
    <div class="fx-grid">
      ${card('Vidéos publiées', v.length, vues(v.reduce((s, x) => s + x.views, 0)) + ' au total')}
      ${v.length === 1 ? card('Seule vidéo', vues(top.views), fmtDay(top.d))
        : card('Top', vues(top.views), fmtDay(top.d)) + card('Flop', vues(flop.views), fmtDay(flop.d))}
    </div>`; })())(filmDays(y, c.id))}
    <h3 class="wrap-sec">Voyages et météo</h3>
    <div class="fx-grid">
      ${card('Distance parcourue', x.km.toLocaleString('fr-FR') + ' km', x.mode ? 'surtout en ' + x.mode.toLowerCase() : 'sans quitter sa région')}
      ${(tt => tt ? card('Temps de voyage', fmtDur(tt), x.trips.length + ' voyage' + (x.trips.length > 1 ? 's' : '') + ' dans l\'année') : '')(travelTime(c, y))}
      ${(w => !w ? '' : w.id === c.id ? card('🏆 ' + travelerTitle(c.id), 'de l\'année', 'Palme décernée : ' + fmtDur(w.min) + ' sur les routes')
        : card(travelerTitle(w.id) + ' de l\'année', esc(nameOf(w.id)), fmtDur(w.min) + ' de voyage'))(topTraveler(y))}
      ${card('Régions visitées', x.regions.size, x.zones.size + ' zones et lieux distincts')}
      ${card('Chez soi', x.ratioHome + ' %', 'des journées dans sa région')}
      ${card('Sous la pluie', x.rain + ' jours', x.snow ? x.snow + ' jours de neige' : '')}
      ${x.hot ? card('Plus grosse chaleur', deg(x.hot.t), `le ${fmtDay(x.hot.d)}${x.hot.where ? ' ' + aLieu(x.hot.where) : ''}`) : ''}
    </div>
    <h3 class="wrap-sec">Liens et fêtes</h3>
    <div class="fx-grid">
      ${(dd => dd ? card("Duo de l'année", dd.pair.map(nameOf).map(esc).join(' & '), `${dd.n} activité${dd.n > 1 ? 's' : ''} ensemble, record toutes fiches confondues`) : '')(actDuo(y))}
      ${(h => h && h.n && h.pair.includes(c.id) ? `<div class="fx hot-duo">${icon('lips')}<span class="fx-label">Duo le plus chaud de l'année</span><b>${h.pair.map(nameOf).join(' & ')}</b><small>${h.n} nuits torrides, record toutes fiches confondues</small><em class="cheer">${h.pair.every(isFem) ? 'Bravo les petites coquines' : 'Bravo les petits coquins'}</em></div>` : '')(hottestDuo(y))}
      ${x.nightsMonth ? card('Mois le plus torride', MONTHS[x.nightsMonth[0]], x.nightsMonth[1] + ' nuits chaudes') : ''}
      ${x.fests.size ? card('Fêtes vécues', x.fests.size, [...x.fests].slice(0, 3).join(', ')) : ''}
      ${x.bdays ? card('Anniversaires fêtés', x.bdays) : ''}
      ${x.khurdan.length ? card('Grands jours khurdans', x.khurdan.length + ' jours', [...new Set(x.khurdan.map(k => k.startsWith('Départ') ? 'transhumances' : k))].join(', ')) : ''}
    </div>
    ${nightPartners(c, x).length >= 2 ? battleHtml(c, x) : ''}
    ${clientsHtml(c, x)}
    ${huntYearHtml(c, x)}
    <h3 class="wrap-sec">Météo intérieure</h3>
    <div class="frieze">${x.frieze.map((mo, i) => `<span style="background:${mo ? MOOD_COLORS[mo] || MOOD_COLORS[MOOD_MASC[mo]] || '#888' : 'transparent'}" title="${MONTHS[i]} : ${mo ? esc(mo) : '—'}"><i>${MONTHS[i][0].toUpperCase()}</i></span>`).join('')}</div>
    <p class="reserved frieze-legend">${x.frieze.map((mo, i) => mo ? `${MONTHS_SHORT[i]} ${esc(mo).toLowerCase()}` : '').filter(Boolean).slice(0, 4).join(' · ')}…</p>
    <h3 class="wrap-sec">Mosaïque</h3>
    <div class="mosaic">${MONTHS_SHORT.map(mo => `<span><i>${mo}</i></span>`).join('')}</div>
    <p class="reserved">Dans l'appli, chaque case affichera une capture du mois.</p>
    ${ps ? `<h3 class="wrap-sec">Face-à-face</h3>
      <table class="duel"><thead><tr><th></th><th>${esc(me.name)}</th><th>${esc(ps.name)}</th></tr></thead><tbody>
        <tr><th>Journées</th><td>${me.days}</td><td>${ps.days}</td></tr>
        <tr><th>Voyages</th><td>${me.trips}</td><td>${ps.trips}</td></tr>
        <tr><th>Kilomètres</th><td>${me.km.toLocaleString('fr-FR')}</td><td>${ps.km.toLocaleString('fr-FR')}</td></tr>
        <tr><th>Activité phare</th><td>${esc(me.top)}</td><td>${esc(ps.top)}</td></tr></tbody></table>` : ''}
    <h3 class="wrap-sec">Les petites hontes</h3>
    <ul class="shames">
      ${x.drunk ? `<li>A fini ivre ${x.drunk} fois.</li>` : `<li>Pas une seule ivresse. Exemplaire, ou très ${x.fem ? 'discrète' : 'discret'}.</li>`}
      ${x.hurt ? `<li>${x.hurt} blessure${x.hurt > 1 ? 's' : ''} au compteur.</li>` : ''}
      ${x.curfew ? `<li>${x.curfew} jours de couvre-feu subis à l'Iloh.</li>` : ''}
      ${x.least ? `<li>Activité la plus négligée : « ${esc(x.least[0])} », ${x.least[1]} fois. ${c.name}, voyons.</li>` : ''}
    </ul>`;
};

// ---------- Onglets de la fiche : Journée / Historique ----------
const tabsHtml = id => `<div class="tabs" role="tablist">
  <button type="button" role="tab" data-view="day" aria-selected="${state[id].view !== 'history'}">Journée</button>
  <button type="button" role="tab" data-view="history" aria-selected="${state[id].view === 'history'}">Historique</button></div>`;
const bindTabs = id => document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
  state[id].view = b.dataset.view; renderChar(id); window.scrollTo({ top:0 });
}));

const b4wrap = () => { const b = document.querySelector('.wrap-btn'); if (b) { b.disabled = true; b.textContent = "Chargement de l’année…"; } };
function renderHistory(id) {
  const c = C.find(x => x.id === id), t = THEMES[c.theme], s = state[id];
  root.className = t.cls;
  const cur = s.cal || (s.cal = { y: rpDay.getFullYear(), m: rpDay.getMonth() });
  const { y, m } = cur, n = daysIn(y, m);
  if (window.RP_SYNC && !RP_SYNC.hasMonth(y, m)) RP_SYNC.loadMonth(y, m).then(() => { if (current === id && s.view === 'history') renderChar(id); });
  const days = Array.from({ length:n }, (_, i) => new Date(y, m, i + 1));
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;            // semaine commençant le lundi
  const sel = s.calSel && s.calSel.getMonth() === m && s.calSel.getFullYear() === y ? s.calSel : null;
  const selRec = sel && dayRecord(c, sel);
  const st = statsFor(c, days);
  const wrapOn = s.wrap;
  const wy = wrapYear();   // année du wrap (l'année écoulée en janvier)
  const yearDays = Array.from({ length: 366 }, (_, i) => new Date(wy, 0, 1 + i)).filter(d => d.getFullYear() === wy);
  const ws = wrapOn ? statsFor(c, yearDays) : null;
  const doneArcs = arcsOf(id).filter(a => a.done);
  const firstSnow = wrapOn && defaultCity(id) ? yearDays.find(d => d <= rpDay && snowCoverOn(defaultCity(id), d)) : null;

  const wrapSection = () => `
    <section>
      ${wrapBanner('')}
      <button type="button" class="btn wrap-btn" id="wrap-${id}">${wrapOn ? 'Masquer le wrap' : wrapReady() ? 'Revivre ' + wy : 'Aperçu du wrap ' + wy}</button>
      ${wrapReady() ? '' : `<p class="reserved">Aperçu secret : invisible pour tous jusqu'au 26 décembre. <button type="button" class="link" id="simwrap-${id}">Simuler le 26 décembre</button></p>`}
      ${wrapOn ? `<article class="wrap">
        <p class="kicker">L'année ${wy} de</p>
        <h2 class="wrap-name">${c.name}</h2>
        <div class="wrap-big"><div><b>${ws.filled}</b><span>journées racontées</span></div>
          <div><b>${ws.nights}</b><span>nuits chaudes</span></div>
          <div><b>${ws.trips}</b><span>voyages</span></div>
          <div><b>${doneArcs.length}</b><span>arcs bouclés</span></div></div>
        <dl class="stats-list">
          <div><dt>Ce qui l'a occupé${isFem(id) ? 'e' : ''}</dt><dd>${listOf(ws.acts)}</dd></div>
          <div><dt>Là où on l'a vu${isFem(id) ? 'e' : ''}</dt><dd>${listOf(ws.places)}</dd></div>
          <div><dt>Humeur de l'année</dt><dd>${listOf(ws.moods)}</dd></div>
          ${ws.hottest ? `<div><dt>Jour le plus chaud</dt><dd>${deg(ws.hottest.max)} le ${fmtDay(ws.hottest.d)}</dd></div>
          <div><dt>Jour le plus froid</dt><dd>${deg(ws.coldest.min)} le ${fmtDay(ws.coldest.d)}</dd></div>` : ''}
          ${firstSnow ? `<div><dt>Premier sol enneigé</dt><dd>${fmtDay(firstSnow)}</dd></div>` : ''}
          ${(ms => ms.length ? `<div><dt>Moments marquants</dt><dd>${ms.map(m => `${esc(m.type)}${m.with ? ' avec ' + esc(whoLabel(m.with)) : ''} (${fmtDay(new Date(...m.key.split('-').map((v, i) => i === 1 ? v - 1 : +v)))})`).join(', ')}</dd></div>` : '')(milestonesOf(id).filter(m => m.key.startsWith(wy + '-')))}
          ${doneArcs.length ? `<div><dt>Arcs bouclés</dt><dd>${doneArcs.map(a => esc(a.title)).join(', ')}</dd></div>` : ''}
        </dl>
        ${wrapExtrasHtml(c, wy)}
      </article>` : ''}
    </section>`;
  document.getElementById('view').innerHTML = `
    ${tabsHtml(id)}
    <header><p class="kicker">${t.glyph} ${c.groups.join(' · ')}</p><h1>${c.name}${c.surname ? `<small>${c.surname}</small>` : ''}</h1></header>
    <section>
      <div class="cal-head"><button type="button" class="btn" id="cal-prev" aria-label="Mois précédent">‹</button>
        <h2>${MONTHS[m]} ${y}</h2>
        <button type="button" class="btn" id="cal-next" aria-label="Mois suivant">›</button></div>
      <div class="cal" role="grid">
        ${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span class="cal-dow">${d}</span>`).join('')}
        ${'<span></span>'.repeat(lead)}
        ${days.map(d => { const r = dayRecord(c, d), f = festivalFor(c, d, r || { real: sameDay(d, rpDay) }) || khurdanDays(c, d).length, bd = birthdaysOn(c.id, d).length, ms = milestonesOn(c.id, d).length;
          return `<button type="button" class="cal-day ${r ? 'filled' : ''} ${sameDay(d, rpDay) ? 'today' : ''} ${sel && sameDay(d, sel) ? 'sel' : ''} ${d > rpDay ? 'future' : ''}" data-day="${d.getDate()}" ${d > rpDay ? 'disabled' : ''}>
            <span class="n">${d.getDate()}</span>${r?.cond ? icon(r.cond.icon) : ''}${nightOn(c, d) ? '<i class="heart"></i>' : ''}${f ? '<i class="fest-dot"></i>' : ''}${bd ? '<i class="bday-dot"></i>' : ''}${ms ? '<i class="ms-mark">✦</i>' : ''}</button>`; }).join('')}
      </div>
      <p class="reserved cal-legend"><span class="key filled"></span> journée remplie · <i class="heart"></i> nuit chaude · <i class="fest-dot"></i> fête · <i class="bday-dot"></i> anniversaire · <i class="ms-mark">✦</i> moment marquant</p>
      ${sel ? `<div class="day-detail">
        ${milestonesOn(id, sel).map(m => `<p class="milestone">${icon('ring')}<span>${esc(msLabel(m))}</span></p>`).join('')}
        ${selRec?.rp ? `<p class="where">${icon('star')}<span>Journée jouée en RP${isChar(selRec.rp) ? ' avec ' + esc(nameOf(selRec.rp)) : ''}</span></p>` : ''}
        <h3>${fmtDay(sel)}${specialDays(c, sel, selRec || { real: sameDay(sel, rpDay) }).map(x => ' · ' + esc(x)).join('')}</h3>
        ${selRec ? `
          ${selRec.mood ? `<p class="recap-mood small">${esc(selRec.mood)}</p>` : ''}
          ${selRec.faits ? `<p class="where">${icon('star')}<span>Faits notoires : ${esc(selRec.faits)}</span></p>` : ''}
          ${selRec.cond ? `<p class="where">${icon(selRec.cond.icon)}<span>${selRec.cond.label} · ${deg(selRec.cond.tp.max)} / ${deg(selRec.cond.tp.min)}</span></p>` : ''}
          ${selRec.place ? `<p class="where">${icon('pin')}<span>${esc(selRec.place)}</span></p>` : ''}
          ${(b => `${selRec.acts.length ? `<p class="where">${icon('matin')}<span>${selRec.acts.map(a => esc(a + withTxt(selRec.withActs, a) + privTxt(selRec.privWith, a) + ilohWithTxt(b, a, withOf(selRec.withActs, a)))).join(' · ')}</span></p>` : ''}
          ${ilohAddedOf(b, selRec.acts).length ? `<p class="where">${icon('eye')}<span>Sur ${esc(b.where || "l'Iloh Khurdan")} : ${esc(ilohAddedOf(b, selRec.acts).map(l => l + ilohWithTxt(b, l)).join(' · '))}</span></p>` : ''}`)(ilohBackOf(id, sel))}
          ${selRec.nightStates?.length || selRec.nightNote || selRec.nightNotes?.['Nuit chaude'] ? `<p class="where">${icon('lips')}<span>Nuit : ${esc([nightStatesText(id, selRec.nightStates, selRec.nightNotes, selRec.calmWith), selRec.nightNote].filter(Boolean).join(' · '))}</span></p>` : ''}
          ${selRec.nefaste ? `<p class="where">${icon('warn')}<span>${esc(selRec.nefaste)}</span></p>` : ''}
          ${selRec.intime || selRec.intimeWith?.length ? `<p class="where">${icon('lips')}<span>Vie intime${selRec.intimeWith?.length ? ' avec ' + esc(selRec.intimeWith.filter(isChar).map(nameOf).join(', ')) : ''}${selRec.intime ? ' : ' + esc(selRec.intime) : ''}</span></p>` : ''}
          ${statesLine(id, selRec.phys, selRec.notes, 'heartbeat')}${statesLine(id, selRec.mental, selRec.notes, 'brain')}
          ${selRec.trip ? `<p class="where">${icon('route')}<span>Voyage${selRec.tripInfo?.from ? ' : ' + esc(REGIONS[selRec.tripInfo.from]?.label || '') + (selRec.tripInfo.to ? ' → ' + esc(REGIONS[selRec.tripInfo.to]?.label || '') : '') : ''}${selRec.tripInfo && tripBits(selRec.tripInfo) ? ' · ' + esc(tripBits(selRec.tripInfo)) : ''}</span></p>` : ''}
          ${selRec.hot ? `<p class="where night-line">${icon('lips')}<span>Nuit chaude${selRec.with ? ' avec ' + esc(whoLabel(selRec.with)) : ''}${selRec.nightNotes?.['Nuit chaude'] ? ' (' + esc(selRec.nightNotes['Nuit chaude']) + ')' : ''}</span></p>` : (n => n ? `<p class="where night-line">${icon('lips')}<span>Nuit chaude${n.with ? ' avec ' + esc(whoLabel(n.with)) : ''}</span></p>` : '')(nightOn(c, sel))}`
        : `<p class="reserved">Pas de fiche remplie ce jour-là.</p>${(n => n ? `<p class="where night-line">${icon('lips')}<span>Nuit chaude${n.with ? ' avec ' + esc(whoLabel(n.with)) : ''}</span></p>` : '')(nightOn(c, sel))}`}
      </div>` : '<p class="reserved">Touche un jour pour revoir sa fiche.</p>'}
    </section>

    <section class="month-recap"><h2>Récap de ${MONTHS[m]}</h2>
      <dl class="stats-list">
        <div><dt>Journées remplies</dt><dd>${st.filled} / ${st.total}</dd></div>
        <div><dt>Activités phares</dt><dd>${listOf(st.acts)}</dd></div>
        <div><dt>Lieux fréquentés</dt><dd>${listOf(st.places)}</dd></div>
        <div><dt>Humeurs dominantes</dt><dd>${listOf(st.moods)}</dd></div>
        ${st.weather.length ? `<div><dt>Météo</dt><dd>${listOf(st.weather)}</dd></div>` : ''}
        ${st.hottest ? `<div><dt>Températures</dt><dd>de ${deg(st.coldest.min)} (${fmtDay(st.coldest.d)}) à ${deg(st.hottest.max)} (${fmtDay(st.hottest.d)})</dd></div>` : ''}
        ${st.phys.length ? `<div><dt>État physique</dt><dd>${listOf(st.phys)}</dd></div>` : ''}
        ${st.mental.length ? `<div><dt>État mental</dt><dd>${listOf(st.mental)}</dd></div>` : ''}
        <div><dt>Nuits chaudes</dt><dd>${st.nights}</dd></div>
        ${st.trips ? `<div><dt>Voyages</dt><dd>${st.trips}</dd></div>` : ''}
      </dl>
    </section>

    ${wrapVisible() ? wrapSection() : ''}`;
  bindTabs(id);
  document.getElementById('cal-prev').addEventListener('click', () => { cur.m--; if (cur.m < 0) { cur.m = 11; cur.y--; } s.calSel = null; renderChar(id); });
  document.getElementById('cal-next').addEventListener('click', () => { cur.m++; if (cur.m > 11) { cur.m = 0; cur.y++; } s.calSel = null; renderChar(id); });
  document.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => { s.calSel = new Date(y, m, +b.dataset.day); renderChar(id); }));
  document.getElementById('wrap-' + id)?.addEventListener('click', async () => { s.wrap = !s.wrap; if (s.wrap && window.RP_SYNC) { b4wrap(); await RP_SYNC.loadYear(wrapYear()); Object.keys(hotDuoCache).forEach(k => delete hotDuoCache[k]); } renderChar(id); });
  document.getElementById('simwrap-' + id)?.addEventListener('click', async () => { simulateWrapDay = true; s.wrap = true; if (window.RP_SYNC) { b4wrap(); await RP_SYNC.loadYear(wrapYear()); Object.keys(hotDuoCache).forEach(k => delete hotDuoCache[k]); } renderChar(id); });
}

// ---------- Sections de la journée : état physique, capture, arcs ----------
// ---------- Moments marquants (mariage, naissance…) : restent dans l'historique ----------
const MILESTONE_TYPES = ['Rencontre', 'Fiançailles', 'Mariage', 'Grossesse', 'Naissance', 'Séparation', 'Deuil', 'Autre'];
const SHARED_TYPES = ['Rencontre', 'Fiançailles', 'Mariage', 'Grossesse', 'Naissance', 'Séparation'];
const MILESTONES = {};   // id → [{ key, type, note, with }]
const milestonesOf = id => (MILESTONES[id] ||= []);
const milestonesOn = (id, d) => milestonesOf(id).filter(m => m.key === keyOf(d));
const msLabel = m => `${m.type}${m.with ? ' avec ' + whoLabel(m.with) : ''}${m.note ? ' — ' + m.note : ''}`;
// Ce qui se passe aujourd'hui autour du personnage (fêtes, anniversaires, jours khurdans).
// Haut de fiche : moments marquants, événements de groupe et événements sur mesure du jour.
const headEvents = c => [
  ...milestonesOn(c.id, rpDay).map(m => ['ring', msLabel(m)]),
  ...eventsFor(c).filter(e => e.today).map(e => ['flag', e.label]),
  ...(state[c.id].dayEvents || []).map(x => ['star', x]),
].map(([ic, x]) => `<span class="fest">${icon(ic)}${esc(x)}</span>`).join('');
const dayHighlights = c => [
  ...(f => f ? [['star', f.name]] : [])(inEorzeaToday(c.id) ? festivalOn(rpDay) : null),
  ...khurdanDays(c, rpDay).map(x => [x.startsWith('Départ') ? 'route' : 'star', x]),
  ...birthdaysOn(c.id, rpDay).map(x => ['cake', x]),
].map(([ic, x]) => `<p class="where">${icon(ic)}<span>${esc(x)}</span></p>`).join('');
const milestoneSection = (id, inner) => {
  const s = state[id], today = milestonesOn(id, rpDay), p = partnerOf(id);
  return `${inner ? '' : '<section><h2>Moment marquant</h2>'}
    ${today.map((m, i) => `<p class="milestone">${icon('ring')}<span>${esc(msLabel(m))}</span><button type="button" class="link small" data-ms-del="${i}" aria-label="Retirer">×</button></p>`).join('')}
    ${s.msOpen ? `<div class="event-form">
        <div class="place-list" role="group" aria-label="Type">${MILESTONE_TYPES.map(t => `<button type="button" data-ms-type="${t}" aria-pressed="${s.msType === t}">${t}</button>`).join('')}</div>
        <input type="text" id="ms-note-${id}" placeholder="Précisions (facultatif)">
        ${p && SHARED_TYPES.includes(s.msType) ? `<label class="check-inline"><input type="checkbox" id="ms-with-${id}" checked> Avec ${nameOf(p)} (ajouté aussi sur sa fiche)</label>` : ''}
        <div class="special-row"><button type="button" class="btn" id="ms-save-${id}" ${s.msType ? '' : 'disabled'}>Enregistrer</button><button type="button" class="link ico-btn" id="ms-cancel-${id}" title="Annuler" aria-label="Annuler">${icon('cross')}</button></div>
      </div>` : `<button type="button" class="link alert-add ico-btn" id="ms-add-${id}" title="Noter un moment marquant (mariage, naissance…)" aria-label="Noter un moment marquant">${icon('plus')}${icon('ring')}</button>`}
  ${inner ? '' : '</section>'}`;
};
const bindMilestones = id => {
  const s = state[id];
  document.getElementById('ms-add-' + id)?.addEventListener('click', () => { s.msOpen = true; s.msType = null; renderChar(id); });
  document.getElementById('ms-cancel-' + id)?.addEventListener('click', () => { s.msOpen = false; renderChar(id); });
  document.querySelectorAll('[data-ms-type]').forEach(b => b.addEventListener('click', () => {
    const note = document.getElementById('ms-note-' + id)?.value || ''; s.msType = b.dataset.msType; renderChar(id);
    const el = document.getElementById('ms-note-' + id); if (el) el.value = note;
  }));
  document.getElementById('ms-save-' + id)?.addEventListener('click', () => {
    const note = document.getElementById('ms-note-' + id).value.trim(), withP = document.getElementById('ms-with-' + id)?.checked ? partnerOf(id) : null;
    const key = keyOf(rpDay);
    milestonesOf(id).push({ key, type: s.msType, note, with: withP });
    if (withP) { milestonesOf(withP).push({ key, type: s.msType, note, with: id });
      notify(id, withP, (MS_NEWS[s.msType] || ((a, b) => `Moment marquant pour ${a} et ${b} : ${s.msType.toLowerCase()}`))(nameOf(withP), nameOf(id)), 'ms:' + key + ':' + s.msType + ':' + [id, withP].sort().join('+')); }
    s.msOpen = false; renderChar(id);
  });
  document.querySelectorAll('[data-ms-del]').forEach(b => b.addEventListener('click', () => {
    const m = milestonesOn(id, rpDay)[+b.dataset.msDel];
    MILESTONES[id] = milestonesOf(id).filter(x => x !== m);
    if (m.with && isChar(m.with)) MILESTONES[m.with] = milestonesOf(m.with).filter(x => !(x.key === m.key && x.type === m.type && x.with === id));
    renderChar(id);
  }));
};
// ---------- Tableau de chasse : prises tirées au hasard (stables pour la journée) ----------
// Gibier de la steppe (liste de Nono). weight = fréquence relative ; group = seulement en chasse de groupe.
const KHURDAN_HUNT = {
    acts: { 'Chasse solo': 'solo', 'Chasse en groupe': 'group' },
    odds: { solo: .8, group: .9 },          // probabilité de rentrer avec au moins une prise
    max:  { solo: 2, group: 4 },            // nombre maximum de prises
    game: [
      // Lagomorphes et sciuridés : le quotidien du chasseur
      { name:'Lapin', weight:6 }, { name:'Lièvre', weight:6 }, { name:'Marmotte', weight:6 },
      // Oiseaux
      { name:'Perdrix', weight:4 }, { name:'Faisan', weight:3 }, { name:'Canard sauvage', weight:2.5 },
      { name:'Oie sauvage', weight:2 }, { name:'Outarde', weight:1.5 },
      // Cervidés et bovidés
      { name:'Chevreuil', weight:3.5 }, { name:'Daim', weight:2.5 }, { name:'Cerf', weight:2 }, { name:'Antilope', weight:2.5 },
      { name:'Hainag', weight:1.2 },
      // Porcins et canidés
      { name:'Sanglier', weight:1.5 }, { name:'Renard', weight:2.5 }, { name:'Loup', weight:1 },
      // Grands prédateurs et géants : surtout en groupe ; en solo, exceptionnels
      // (soloWeight : environ 0,4 % des prises en solo pour un félin, 0,1 % pour le mammouth)
      { name:'Tigre', weight:.5, soloWeight:.19 }, { name:'Lion', weight:.4, soloWeight:.19 },
      { name:'Baras', weight:.4, soloWeight:.19 }, { name:'Coeurl', weight:.35, soloWeight:.19 },
      // Mammouth en groupe : tiré puis gardé seulement une fois sur six environ (une sortie sur 450),
      // une fois sur deux avec un chasseur expérimenté dans le groupe (une sortie sur 150 environ).
      { name:'Mammouth', weight:.3, soloWeight:.047, keep: { base:.1636, expert:.4918 } },
    ],
};
// Chasseurs khurdans : même table de prises pour tous.
const HUNTS = Object.fromEntries(['ankhbayar', 'taiga', 'tamachag', 'khokkutsai', 'javkhaanhun', 'khubunjin', 'tengis'].map(id => [id, KHURDAN_HUNT]));
// Ankhbayar, chasseur de métier : plus doué que les autres.
HUNTS.ankhbayar = { ...KHURDAN_HUNT, odds: { solo: .9, group: .95 } };
// Chasseurs expérimentés : leur présence dans une chasse de groupe (chasseur ou personnage noté « avec ») rend le mammouth plus probable.
const EXPERT_HUNTERS = ['ankhbayar'];
// Chasseurs pris en compte pour le tirage : ceux d'origine (huntCrew, figés quand d'autres se sont joints après coup), sinon les « avec ».
const huntWith = (id, label, day) => { const e = sameDay(day, rpDay) ? state[id] : typeof HISTORY !== 'undefined' ? HISTORY[id]?.[keyOf(day)] : null;
  return e?.huntCrew?.[label] || e?.withActs?.[label] || []; };
// Tableau de chasse de l'année (wrap).
const huntYear = (c, x) => {
  const outs = x.filled.flatMap(([d, r]) => r.acts.filter(a => HUNTS[c.id]?.acts[a]).map(a => huntFor(c.id, a, d))).filter(h => h && !h.wait && !h.none);
  if (!outs.length) return null;
  const wins = outs.filter(h => h.catches.length);
  const all = wins.flatMap(h => h.catches);
  const byName = tally(all.flatMap(k => Array(k.qty).fill(k.name)));
  // Rareté : poids de l'ancienne table, sinon gibier exceptionnel > grand > petit.
  const weightOf = n => KHURDAN_HUNT.game.find(g => g.name === n)?.weight ?? (huntCat(n) === 'exc' ? .2 : huntCat(n) === 'grand' ? 2 : 5);
  const rarest = byName.map(([n]) => ({ name: n, weight: weightOf(n), solo: KHURDAN_HUNT.game.find(g => g.name === n)?.soloWeight !== undefined || huntCat(n) === 'exc' })).sort((a, b) => a.weight - b.weight)[0];
  const rarestSolo = rarest && rarest.solo && outs.some(h => h.mode === 'solo' && h.catches.some(k => k.name === rarest.name));
  return { outs: outs.length, solo: outs.filter(h => h.mode === 'solo').length, group: outs.filter(h => h.mode === 'group').length,
    wins: wins.length, empty: outs.length - wins.length, total: byName.reduce((a, [, n]) => a + n, 0), byName, rarest, rarestSolo };
};
const huntYearHtml = (c, x) => {
  const h = huntYear(c, x); if (!h) return '';
  return `<h3 class="wrap-sec">Tableau de chasse de l'année</h3>
    <div class="fx-grid">
      <div class="fx"><span class="fx-label">Prises</span><b>${h.total}</b><small>en ${h.outs} sorties (${h.solo} en solo, ${h.group} en groupe)</small></div>
      <div class="fx"><span class="fx-label">Réussite</span><b>${pct(h.wins, h.outs)} %</b><small>${h.empty} retour${h.empty > 1 ? 's' : ''} bredouille</small></div>
      ${h.rarest ? `<div class="fx"><span class="fx-label">Plus belle prise</span><b>${esc(h.rarest.name)}</b><small>${h.rarestSolo ? 'abattue en solo, exploit !' : 'prise de l\'année'}</small></div>` : ''}
    </div>
    ${h.byName.length ? `<table class="duel hunt-table"><thead><tr><th>Gibier</th><th>Nombre</th></tr></thead><tbody>${h.byName.map(([n, q]) => `<tr><th>${esc(n)}</th><td>${q}</td></tr>`).join('')}</tbody></table>` : ''}`;
};
// Chasse (Journée RP) : rangs, oiseaux et dernières prises rares viennent d'Iloh Khurdan (résumé déposé par le service),
// sinon les valeurs de départ. Les personnages propres à l'Iloh sont nommés d'après ce résumé.
const huntInfo = () => { const h = ILOH_LIVE?.hunt; return { ranks: h?.ranks || HUNT_DEFAULT.ranks, birds: h?.birds || HUNT_DEFAULT.birds, rare: h?.rare || {} }; };
const huntFemOf = id => isChar(id) ? isFem(id) : !!ILOH_LIVE?.hunt?.fem?.[id];
const huntNameOf = id => isChar(id) ? nameOf(id) : ILOH_LIVE?.names?.[id] || id;
// ==== Chasse : code commun à Journée RP et Iloh Khurdan (garder les deux copies identiques, vérifié par les tests) ====
// Depuis HUNT_START : chaque chasseur a un rang (attribué par le Maître de chasse) qui fixe ses chances ; en groupe, un seul
// tirage pour tout le groupe, avec les ratios du meilleur rang ; l'oiseau de chaque chasseur rapporte sa propre prise (selon le
// rang de son maître et sa taille). Le tirage se fait une fois le groupe indiqué ; il est figé sur la fiche à sa validation
// (huntRes). Avant HUNT_START : l'ancienne table (journées passées inchangées). huntInfo() : rangs, oiseaux, dernières prises rares.
const HUNT_START = '2026-11-30';
// Classement donné par Nono (petits, grands et exceptionnels ; tout gibier non listé ici est un grand gibier).
const HUNT_PETIT = ['Perdrix', 'Pigeon', 'Moineau', 'Lapin', 'Lièvre', 'Marmotte', 'Écureuil', 'Renard', 'Grenouille', 'Rat', 'Souris', 'Gerbille', 'Faisan'];
const HUNT_EXC = ['Mammouth', 'Bibao', 'Mahishasura', 'Manikantha', 'Vochu'];
const huntCat = n => HUNT_EXC.includes(n) ? 'exc' : HUNT_PETIT.includes(n) ? 'petit' : 'grand';
const BIRD_S = ['Moineau', 'Lapin', 'Écureuil', 'Grenouille', 'Rat', 'Souris', 'Gerbille'], BIRD_M = ['Faisan', 'Lapin', 'Lièvre', 'Perdrix', 'Pigeon'];
const BIRD_L = [...BIRD_M, 'Marmotte'], BIRD_XL = ['Renard', 'Biche', 'Chevreuil', 'Cerf', 'Antilope'];
const HUNT_TOP = ['Perdrix', 'Pigeon', 'Faisan', 'Lièvre', 'Marmotte', 'Lapin', 'Renard', 'Antilope', 'Biche', 'Gazelle', 'Chevreuil', 'Loup', 'Hainag', 'Gulo gulo', 'Gedan', 'Manzasiri', 'Yak', 'Caprin', 'Sanglier', 'Muu shuwuu', 'Cerf'];
// fail : rentrer bredouille ; simple : [part des prises simples, liste] (le reste : prises difficiles) ; rare : une fois tous les 3 mois
// (1 chance sur 10 quand elle est possible, une seule prise) ; n : chances d'avoir 1, 2, 3… prises ; multiSimple : plusieurs prises
// seulement pour les prises simples ; birds : oiseau par taille (fail, prey : [[part, liste]…], n).
const HUNT_RANKS = [
  { id: 'independant', m: 'Indépendant', f: 'Indépendante', fail: .5, simple: [.7, ['Grenouille', 'Rat', 'Souris', 'Gerbille']], hard: ['Perdrix', 'Pigeon', 'Moineau', 'Lapin', 'Marmotte', 'Écureuil'], rare: [], n: [1],
    birds: { petit: { fail: .4, prey: [[1, BIRD_S]], n: [1] } } },
  { id: 'initie', m: 'Initié', f: 'Initiée', fail: .3, simple: [.7, ['Perdrix', 'Pigeon', 'Moineau', 'Lapin', 'Écureuil', 'Rat', 'Souris', 'Gerbille', 'Marmotte']], hard: ['Faisan', 'Lièvre', 'Biche', 'Antilope', 'Renard'], rare: ['Gazelle', 'Chevreuil', 'Loup'], n: [.8, .2],
    birds: { petit: { fail: .3, prey: [[1, BIRD_S]], n: [.8, .2] } } },
  { id: 'confirme', m: 'Confirmé', f: 'Confirmée', fail: .2, simple: [.7, ['Perdrix', 'Pigeon', 'Faisan', 'Lièvre', 'Marmotte', 'Lapin', 'Renard', 'Antilope', 'Biche']], hard: ['Loup', 'Sanglier', 'Hainag', 'Gedan', 'Chevreuil', 'Gazelle'], rare: ['Manzasiri', 'Sanglier', 'Gulo gulo', 'Yak', 'Caprin'], n: [.6, .4],
    birds: { petit: { fail: .2, prey: [[1, BIRD_S]], n: [1] }, moyen: { fail: .4, prey: [[.7, BIRD_S], [.3, BIRD_M]], n: [1] } } },
  { id: 'avance', m: 'Avancé', f: 'Avancée', fail: .1, simple: [.7, ['Perdrix', 'Pigeon', 'Moineau', 'Lièvre', 'Marmotte', 'Faisan', 'Lapin', 'Renard', 'Antilope', 'Biche', 'Gazelle', 'Chevreuil', 'Loup', 'Sanglier', 'Hainag']], hard: ['Manzasiri', 'Yak', 'Caprin', 'Sanglier', 'Gulo gulo', 'Gedan'], rare: ['Ours', 'Muu shuwuu'], n: [.5, .5],
    birds: { petit: { fail: .1, prey: [[1, BIRD_S]], n: [.6, .4] }, moyen: { fail: .3, prey: [[.7, BIRD_S], [.3, BIRD_M]], n: [1] } } },
  { id: 'mentor', m: 'Mentor', f: 'Mentor', fail: .05, simple: [.8, ['Perdrix', 'Pigeon', 'Faisan', 'Lièvre', 'Marmotte', 'Lapin', 'Renard', 'Antilope', 'Biche', 'Gazelle', 'Chevreuil', 'Loup', 'Hainag', 'Gulo gulo', 'Gedan', 'Manzasiri', 'Yak']], hard: ['Sanglier', 'Muu shuwuu', 'Baras', 'Caprin'], rare: ['Ours', 'Mammouth'], rareGroup: ['Mammouth'], n: [.4, .5, .1],
    birds: { petit: { fail: .1, prey: [[1, BIRD_S]], n: [.5, .5] }, moyen: { fail: .2, prey: [[.7, BIRD_S], [.3, BIRD_M]], n: [.8, .2] } } },
  { id: 'specialiste', m: 'Spécialiste', f: 'Spécialiste', fail: .05, simple: [.9, HUNT_TOP], hard: ['Ours', 'Mammouth'], rare: ['Bibao', 'Vochu'], n: [1 / 3, 1 / 3, 1 / 3], multiSimple: true,
    birds: { petit: { fail: .1, prey: [[1, BIRD_S]], n: [1 / 3, 1 / 3, 1 / 3] }, moyen: { fail: .1, prey: [[.7, BIRD_S], [.3, BIRD_M]], n: [.6, .4] }, grand: { fail: .2, prey: [[.3, BIRD_S], [.6, BIRD_L], [.1, BIRD_XL]], n: [.6, .4] } } },
  { id: 'expert', m: 'Expert', f: 'Experte', fail: .05, simple: [.7, HUNT_TOP], hard: ['Ours', 'Mammouth', 'Vochu', 'Bibao'], rare: ['Mahishasura', 'Manikantha'], n: [.2, .5, .3], multiSimple: true,
    birds: { petit: { fail: .05, prey: [[1, BIRD_S]], n: [.1, .5, .4] }, moyen: { fail: .1, prey: [[.6, BIRD_S], [.4, BIRD_M]], n: [.3, .6, .1] }, grand: { fail: .1, prey: [[.1, BIRD_S], [.6, BIRD_L], [.3, BIRD_XL]], n: [.4, .6] } } },
  { id: 'elite', m: "Chasseur d'élite", f: "Chasseuse d'élite", fail: .01, simple: [.7, HUNT_TOP], hard: ['Ours', 'Mammouth', 'Vochu', 'Bibao'], rare: ['Mahishasura', 'Manikantha'], n: [.05, .5, .4, .05], multiSimple: true,
    birds: { petit: { fail: .03, prey: [[1, BIRD_S]], n: [.1, .4, .5] }, moyen: { fail: .05, prey: [[.5, BIRD_S], [.5, BIRD_M]], n: [.2, .6, .2] }, grand: { fail: .1, prey: [[.1, BIRD_S], [.5, BIRD_L], [.4, [...BIRD_XL, 'Loup', 'Gazelle', 'Gedan']]], n: [.3, .6, .1] } } },
];
// Rang unique de Shiruun, Maître de chasse : mêmes caractéristiques que le plus haut rang (Chasseur·euse d'élite) ; on ne l'obtient pas par passage de rang.
HUNT_RANKS.push({ ...HUNT_RANKS.at(-1), id: 'maitre', m: 'Maître de chasse', f: 'Maîtresse de chasse', unique: 'shiruun' });
const HUNT_ALL = [...new Set(HUNT_RANKS.flatMap(r => [...r.simple[1], ...r.hard, ...r.rare, ...Object.values(r.birds).flatMap(b => b.prey.flatMap(p => p[1]))]))].sort((a, b) => a.localeCompare(b, 'fr'));
const BIRD_SIZES = { petit: 'Petit', moyen: 'Moyen', grand: 'Grand' };
// Rangs et oiseaux au départ (la joueuse de Shiruun les modifie ensuite dans l'onglet « Maître de chasse »).
const HUNT_DEFAULT = {
  ranks: { reaksa: 'elite', tamachag: 'elite', ankhbayar: 'mentor', khokkutsai: 'confirme', buyan: 'confirme', altan: 'confirme', taiga: 'initie', taivan: 'initie', djokhodthai: 'independant', javkhaanhun: 'independant' },
  birds: { tamachag: { name: 'Aigle royal', traits: 'indépendant et neutre', size: 'grand' }, taiga: { name: 'Faucon crécerelle', traits: 'gracieux et rebelle', size: 'petit' },
    reaksa: { name: 'Faucon gerfaut', traits: 'gracieux et rebelle', size: 'grand' }, shiruun: { name: 'Buse féroce', traits: 'maladroit et obéissant', size: 'grand' },
    ankhbayar: { name: 'Faucon pèlerin', traits: 'habile et obéissant', size: 'moyen' }, buyan: { name: 'Épervier shikra', traits: 'indépendant et rebelle', size: 'petit' },
    altan: { name: 'Autour des palombes', traits: 'gourmand et obéissant', size: 'moyen' }, khokkutsai: { name: 'Épervier shikra', traits: 'gracieux et neutre', size: 'petit' },
    djokhodthai: { name: 'Hibou petit-duc', traits: 'fuyard et neutre', size: 'petit' }, taivan: { name: 'Busard des roseaux', traits: 'gourmand et neutre', size: 'petit' } } };
const huntRankOf = id => { const r = id === 'shiruun' ? 'maitre' : huntInfo().ranks?.[id]; return HUNT_RANKS.find(x => x.id === (typeof r === 'string' ? r : r?.rank)) || null; };
const huntRankName = (r, fem) => r ? (fem ? r.f : r.m) : '';
const huntBirdOf = id => { const b = huntInfo().birds; return (b && id in b ? b[id] : HUNT_DEFAULT.birds[id]) || null; };   // false : oiseau retiré
const huntDays = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);
// Prise rare possible : aucune dans les 3 derniers mois (le jour même compte comme possible, pour un tirage stable).
const huntRareOk = (id, iso) => { const last = huntInfo().rare?.[id]; return !last || last >= iso || huntDays(last, iso) >= 90; };
const huntPick = (dist, r) => { let acc = 0; const i = dist.findIndex(p => (acc += p) > r); return (i < 0 ? dist.length - 1 : i) + 1; };
const huntTally = names => tally(names).map(([name, qty]) => ({ name, qty }));
const huntDraw = (rank, k, group, rareOk) => {
  if (seeded(k + 'ok') < rank.fail) return { catches: [] };
  const rares = rank.rare.filter(n => group || !(rank.rareGroup || []).includes(n));
  if (rareOk && rares.length && seeded(k + 'rare') < .1) return { catches: [{ name: rares[Math.floor(seeded(k + 'rn') * rares.length)], qty: 1 }], rare: true };
  const simple = seeded(k + 'cat') < rank.simple[0], list = simple ? rank.simple[1] : rank.hard;
  const n = !simple && rank.multiSimple ? 1 : huntPick(rank.n, seeded(k + 'n'));
  return { catches: huntTally(Array.from({ length: n }, (_, i) => list[Math.floor(seeded(k + 'g' + i) * list.length)])) };
};
// Oiseau : selon le rang de son maître ; un oiseau plus grand que ce que le rang prévoit chasse comme la plus grande taille prévue.
const huntBirdDraw = (id, k) => { const b = huntBirdOf(id), rank = huntRankOf(id); if (!b || !rank) return null;
  const sizes = Object.keys(BIRD_SIZES); let i = sizes.indexOf(b.size); while (i > 0 && !rank.birds[sizes[i]]) i--; const t = rank.birds[sizes[Math.max(0, i)]]; if (!t) return null;
  if (seeded(k + 'bok') < t.fail) return { name: b.name, catches: [] };
  const n = huntPick(t.n, seeded(k + 'bn'));
  return { name: b.name, catches: huntTally(Array.from({ length: n }, (_, j) => { const L = t.prey[huntPick(t.prey.map(p => p[0]), seeded(k + 'bl' + j)) - 1][1]; return L[Math.floor(seeded(k + 'bg' + j) * L.length)]; })) }; };
const huntEntry = (id, day) => sameDay(day, rpDay) ? state[id] : typeof HISTORY !== 'undefined' ? HISTORY[id]?.[keyOf(day)] : null;
const huntIsId = x => typeof x === 'string' && /^[a-z]+$/.test(x);
// Tirage du jour (sans ce qui est figé sur la fiche) : wait = le groupe n'est pas encore indiqué ; none = aucun chasseur classé.
const huntLive = (id, label, day, mode) => { const iso = isoDay(day), bk = 'h2:' + iso + ':' + id + ':' + mode;
  if (mode === 'solo') { const rank = huntRankOf(id); if (!rank) return { none: true, catches: [] };
    return { ...huntDraw(rank, bk, false, huntRareOk(id, iso)), rank: rank.id, lead: id, bird: huntBirdDraw(id, bk) }; }
  const crew = [...new Set([id, ...huntWith(id, label, day)])].filter(huntIsId).sort();
  if (crew.length < 2 && !huntWith(id, label, day).length) return { wait: true, catches: [] };   // personne d'indiqué (un PNJ compte)
  const bird = huntBirdDraw(id, bk);
  // Un membre du groupe a déjà validé sa fiche avec le même groupe : même tableau de chasse.
  for (const x of crew) { const f = x !== id && huntEntry(x, day)?.done ? huntEntry(x, day).huntRes?.[label] : null;
    if (f && !f.wait && !f.none && (f.crew || []).join() === crew.join()) return { catches: f.catches || [], rare: !!f.rare, rank: f.rank, lead: f.lead, crew, bird }; }
  const ranked = crew.map(x => [x, huntRankOf(x)]).filter(([, r]) => r); if (!ranked.length) return { none: true, crew, catches: [], bird };
  const [lead, rank] = ranked.sort((a, b) => HUNT_RANKS.indexOf(b[1]) - HUNT_RANKS.indexOf(a[1]) || a[0].localeCompare(b[0]))[0];
  return { ...huntDraw(rank, 'h2:' + iso + ':' + crew.join(',') + ':group', true, huntRareOk(lead, iso)), rank: rank.id, lead, crew, bird }; };
// Ancienne table (journées avant HUNT_START).
const huntLegacy = (id, label, day, mode) => { const h = HUNTS[id], k = keyOf(day) + ':' + id + ':' + label;
  if (seeded(k + 'ok') >= h.odds[mode]) return { catches: [] };
  const wOf = g => mode === 'solo' ? (g.group ? 0 : g.soloWeight ?? g.weight) : g.weight;
  const pool = h.game.filter(g => wOf(g) > 0), total = pool.reduce((a, g) => a + wOf(g), 0);
  const n = 1 + Math.floor(seeded(k + 'n') * h.max[mode]);
  const expert = mode === 'group' && [id, ...huntWith(id, label, day)].some(x => EXPERT_HUNTERS.includes(x));
  const draw = (i, from, t, salt) => { let r = seeded(k + salt + i) * t; return from.find(g => (r -= wOf(g)) < 0) || from.at(-1); };
  const catches = Array.from({ length: n }, (_, i) => { const g = draw(i, pool, total, 'g');
    if (mode !== 'group' || !g.keep || seeded(k + 'keep' + i) < (expert ? g.keep.expert : g.keep.base)) return g;
    const rest = pool.filter(x => x !== g); return draw(i, rest, rest.reduce((a, x) => a + wOf(x), 0), 're'); });
  return { catches: huntTally(catches.map(g => g.name)), legacy: true }; };
// Prise choisie à la main (ancien système, journées avant HUNT_START) : huntSet[activité] = [{ name, qty }].
const huntManual = (id, label, day) => huntEntry(id, day)?.huntSet?.[label];
const huntGame = (id, label) => HUNTS[id]?.acts[label] ? HUNT_ALL : [];
const huntFor = (id, label, day = rpDay) => {
  const h = HUNTS[id], mode = h?.acts[label]; if (!mode) return null;
  // Personnage qui s'est joint à la chasse d'un autre (« J'y participe aussi ») : pas de tirage, la prise est sur la fiche d'origine.
  const je = huntEntry(id, day); if (je?.joinedOf?.[label]) return null;
  const fz = je?.done ? je.huntRes?.[label] : null;
  const r = fz ? { ...fz } : isoDay(day) < HUNT_START ? huntLegacy(id, label, day, mode) : huntLive(id, label, day, mode);
  const man = isoDay(day) < HUNT_START ? huntManual(id, label, day) : null;   // prise à la main : seulement avant les rangs
  if (Array.isArray(man)) return { ...r, mode, manual: true, wait: false, none: false, rare: false, catches: man.map(x => ({ name: x.name, qty: Math.max(1, +x.qty || 1) })) };
  return { ...r, mode };
};
// À la validation de la fiche : le tirage du jour est figé (il ne bouge plus si les rangs ou les groupes changent ensuite).
const huntFreeze = id => { const s = state[id], out = {};
  [...s.checked].forEach(l => { const mode = HUNTS[id]?.acts[l]; if (!mode || s.joinedOf?.[l] || isoDay(rpDay) < HUNT_START) return; out[l] = huntLive(id, l, rpDay, mode); });
  if (Object.keys(out).length) s.huntRes = JSON.parse(JSON.stringify(out)); else delete s.huntRes; };
const huntCatchTxt = L => L.map(c => (c.qty > 1 ? c.qty + ' × ' : '') + c.name).join(', ');
const huntBirdTxt = b => !b ? '' : `${b.name} : ${b.catches.length ? huntCatchTxt(b.catches) : 'rien'}`;
const huntText = h => !h ? '' : h.wait ? 'tirage une fois le groupe indiqué' : h.none ? 'aucun chasseur classé' : (h.catches.length ? huntCatchTxt(h.catches) : 'bredouille') + (h.bird ? ' ; ' + huntBirdTxt(h.bird) : '');
// ==== Fin du code commun de la chasse ====
// Même présentation que « Nuit chaude » : cases à cocher avec une petite icône.
// « Avec qui ? » pour la nuit calme : mêmes choix que pour la nuit chaude (partenaire, amants), plus tout personnage.
const calmWithPicker = (id, scope) => {
  const cur = scope === 'next' ? calmWithOf(id) : prevEntry(id)?.calmWith || null;
  const chips = [...new Set([partnerOf(id), ...loversOf(id)].filter(Boolean))];
  const others = C.filter(x => x.id !== id && !chips.includes(x.id));
  return `<div class="place-list calm-with" role="group" aria-label="Avec qui ?">
      ${chips.map(w => `<button type="button" data-calm-with="${esc(w)}" data-calm-scope="${scope}" aria-pressed="${cur === w}">${esc(whoLabel(w))}</button>`).join('')}
      <button type="button" data-calm-with="" data-calm-scope="${scope}" aria-pressed="${!cur}">Seul·e</button>
      <select data-calm-select="${scope}" aria-label="Autre personnage"><option value="">Autre…</option>${others.map(x => `<option value="${x.id}" ${cur === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select>
    </div>
    ${scope === 'next' && cur && isChar(cur) ? `<p class="reserved">Cochée aussi sur la fiche ${deName(nameOf(cur))}.</p>` : ''}`;
};
// Repliées par défaut pour gagner de la place ; le titre rappelle ce qui est coché. État gardé sur l'appareil.
const NIGHT_OPEN = (() => { try { return new Set(JSON.parse(localStorage.getItem('rp-night-open') || '[]')); } catch { return new Set(); } })();
const setNightOpen = (k, on) => { on ? NIGHT_OPEN.add(k) : NIGHT_OPEN.delete(k); try { localStorage.setItem('rp-night-open', JSON.stringify([...NIGHT_OPEN])); } catch {} };
const nightChips = (id, set, attr, hotHtml = '', question = 'Comment s\'est passée la nuit ?', hotSum = '', noteHtml = '', notes = {}) => { const k = id + ':' + attr, scope = attr === 'data-prev-night' ? 'prev' : 'next';
  const on = [hotSum, ...NIGHT_STATES.filter(x => set.has(x)).map(x => x === 'Nuit calme' ? calmLabel(id, scope === 'next' ? calmWithOf(id) : prevEntry(id)?.calmWith) : physLabel(id, x))].filter(Boolean);
  return `<details class="night-more" data-night-fold="${k}" ${NIGHT_OPEN.has(k) ? 'open' : ''}>
    <summary>${icon('nuit')}<span>${question}${on.length ? ` <small>· ${esc(on.join(', '))}</small>` : ''}</span></summary>
    <div class="night-kind"><h4 class="chrono-sub">Type de nuit</h4>
      ${(([hotLabel, hotOpts = '']) => `<div class="night-kind-pick">${hotLabel}<label class="act night"><input type="checkbox" ${attr}="Nuit calme" ${set.has('Nuit calme') ? 'checked' : ''}>${icon(NIGHT_ICON['Nuit calme'])}<span>${esc(physLabel(id, 'Nuit calme'))}</span></label></div>
      ${hotOpts}${set.has('Nuit calme') ? nightNoteInput(id, scope, 'Nuit calme', notes['Nuit calme']) + calmWithPicker(id, scope) : ''}`)(hotHtml.split('<!--hot-opts-->'))}</div>
    <div class="night-extra"><h4 class="chrono-sub">Et aussi… <small>(cumulables)</small></h4>
      ${NIGHT_STATES.filter(x => x !== 'Nuit calme').map(x => `<label class="act night"><input type="checkbox" ${attr}="${esc(x)}" ${set.has(x) ? 'checked' : ''}>${icon(NIGHT_ICON[x])}<span>${esc(physLabel(id, x))}</span></label>${set.has(x) ? nightNoteInput(id, scope, x, notes[x]) : ''}${x === 'Nuit calme' && set.has(x) ? calmWithPicker(id, scope) : ''}`).join('')}</div>
    ${noteHtml}
  </details>`; };
const prevNightBlock = id => {
  const s = state[id], n = prevNight(id), e = prevEntry(id), c = C.find(x => x.id === id);
  const filled = n.hot || n.states.length || n.note || Object.values(n.notes).some(Boolean);
  const head = `<h3 class="chrono-h">Nuit précédente <small>${fmtDay(prevDay())}</small></h3>`;
  if (filled && !s.prevEdit) return `<div class="chrono-part">${head}${prevNightLine(id).replace('Nuit précédente : ', '')}
    <p class="reserved">Reprise de la nuit à venir de la veille. <button type="button" class="link small ico-btn" id="prev-edit-${id}" title="Modifier" aria-label="Modifier">${icon('pencil')}</button></p></div>`;
  const hotOwn = !!e?.night?.hot, w = e?.night?.with || '';
  const opts = [...new Set([partnerOf(id), ...loversOf(id), ...(id === 'khopses' ? ['client'] : []), ...C.filter(x => x.id !== id).map(x => x.id)].filter(Boolean))];
  const hotHtml = n.hot && !n.hot.own ? `<!--hot-opts--><p class="where">${icon('lips')}<span>Nuit chaude avec ${esc(whoLabel(n.hot.with))} <small>(indiquée sur la fiche ${deName(nameOf(n.hot.with))})</small></span></p>`
      : `<label class="act night"><input type="checkbox" id="prev-hot-${id}" ${hotOwn ? 'checked' : ''}>${icon('lips')}<span>Nuit chaude</span></label><!--hot-opts-->
      ${hotOwn ? `<label class="check-inline">avec <select id="prev-with-${id}"><option value="">—</option>${opts.map(o => `<option value="${esc(o)}" ${o === w ? 'selected' : ''}>${esc(whoLabel(o))}</option>`).join('')}</select></label>` : ''}`;
  const hotNote = n.hot ? nightNoteInput(id, 'prev', 'Nuit chaude', n.notes['Nuit chaude']) : '';
  return `<div class="chrono-part">${head}
    ${nightChips(id, new Set(n.states), 'data-prev-night', hotHtml + hotNote, 'Comment s\'est passée la nuit ?', n.hot ? 'Nuit chaude' + (n.hot.with ? ' avec ' + whoLabel(n.hot.with) : '') : '', '', n.notes)}
    ${nefPrevBlock(id)}
    ${nefPrevPartnerBlock(id)}
    ${filled ? `<button type="button" class="link small ico-btn" id="prev-done-${id}" title="Terminé" aria-label="Terminé">${icon('check')}</button>` : ''}</div>`;
};
const statesBlock = id => { const s = state[id]; s.phys ||= new Set(); s.mental ||= new Set(); s.stateNotes ||= {};
  const group = (title, list, set, attr) => `<h3 class="state-h">${icon(title === 'État physique' ? 'heartbeat' : 'brain')}${title}</h3>
    <div class="place-list" role="group" aria-label="${title}">${list.map(p => `<button type="button" ${attr}="${p}" aria-pressed="${set.has(p)}">${esc(physLabel(id, p))}</button>`).join('')}</div>
    ${list.filter(p => set.has(p)).map(p => `<input type="text" class="state-note" data-state-note="${p}" placeholder="${esc(physLabel(id, p))} : ${STATE_HINT[p] ? `à préciser (ex. : ${STATE_HINT[p]})` : 'précision (facultatif)'}" value="${esc(s.stateNotes[p] || '')}">`).join('')}`;
  return group('État physique', PHYS, s.phys, 'data-phys') + group('État mental', MENTAL, s.mental, 'data-mental'); };
const shotSection = id => { const s = state[id];
  return `<section><h2>Capture du jour</h2>
    ${shotOf(id) ? `<figure class="shot"><img src="${shotOf(id)}" alt="Capture du jour de ${esc(C.find(x => x.id === id).name)}"><figcaption><button type="button" class="link ico-btn" id="shot-off-${id}" title="Retirer la capture" aria-label="Retirer la capture">${icon('minus')}</button></figcaption></figure>`
      : `<label class="btn file-btn">${icon('camera')}Joindre une capture<input type="file" id="shot-${id}" accept="image/*" hidden></label>`}
  </section>`; };
const arcsSection = id => {
  const s = state[id], list = arcsOf(id), open = list.filter(a => !a.done), done = list.filter(a => a.done);
  const arcHtml = a => `<div class="arc ${a.done ? 'done' : ''}">
      <div class="arc-head">
        ${s.arcEdit === a.id ? `<input type="text" id="arc-title-${a.id}" value="${esc(a.title)}"><button type="button" class="btn" data-arc-save="${a.id}">OK</button>`
          : `<label class="check-inline arc-title"><input type="checkbox" data-arc-done="${a.id}" ${a.done ? 'checked' : ''}><b>${esc(a.title)}</b></label>
             <span class="arc-progress">${a.steps.filter(x => x.done).length}/${a.steps.length}</span>
             <button type="button" class="link ico-btn" data-arc-edit="${a.id}" title="Modifier" aria-label="Modifier">${icon('pencil')}</button>
             ${s.arcDel === a.id ? `<button type="button" class="link danger" data-arc-del-ok="${a.id}">Confirmer la suppression</button>` : `<button type="button" class="link ico-btn" data-arc-del="${a.id}" title="Supprimer" aria-label="Supprimer">${icon('trash')}</button>`}`}
      </div>
      <ul class="arc-steps">${a.steps.map((st, i) => `<li><label class="check-inline"><input type="checkbox" data-step="${a.id}:${i}" ${st.done ? 'checked' : ''}> ${esc(st.t)}</label>
        <button type="button" class="link small" data-step-del="${a.id}:${i}" aria-label="Retirer l'étape">×</button></li>`).join('')}</ul>
      ${a.done ? '' : `<div class="special-row"><input type="text" id="step-new-${a.id}" placeholder="Nouvelle étape"><button type="button" class="btn" data-step-add="${a.id}">+</button></div>`}
    </div>`;
  return `<section><h2>Arcs narratifs</h2>
    ${open.length ? open.map(arcHtml).join('') : '<p class="reserved">Aucun arc en cours.</p>'}
    <div class="special-row"><input type="text" id="arc-new-${id}" placeholder="Nouvel arc (ex. : Retrouver la lame de Bator)"><button type="button" class="btn" id="arc-add-${id}">Créer</button></div>
    ${done.length ? `<details class="arcs-done"><summary>Arcs terminés (${done.length})</summary>${done.map(arcHtml).join('')}</details>` : ''}
  </section>`;
};
const bindDaySections = id => {
  const s = state[id], list = arcsOf(id), find = aid => list.find(a => a.id === aid);
  document.querySelectorAll('[data-phys]').forEach(b => b.addEventListener('click', () => {
    const p = b.dataset.phys;
    if (s.phys.has(p)) { s.phys.delete(p); delete s.stateNotes[p]; }
    else { if (p === 'En forme') [...s.phys].forEach(x => { s.phys.delete(x); delete s.stateNotes[x]; }); else s.phys.delete('En forme'); s.phys.add(p); }
    renderChar(id);
  }));
  document.querySelectorAll('[data-mental]').forEach(b => b.addEventListener('click', () => {
    const p = b.dataset.mental;
    if (s.mental.has(p)) { s.mental.delete(p); delete s.stateNotes[p]; }
    else { MENTAL_EXCL.filter(g => g.includes(p)).flat().forEach(x => { s.mental.delete(x); delete s.stateNotes[x]; }); s.mental.add(p); }
    renderChar(id);
  }));
  document.querySelectorAll('[data-state-note]').forEach(i => i.addEventListener('input', () => { s.stateNotes[i.dataset.stateNote] = i.value.trim(); }));
  document.getElementById('shot-' + id)?.addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    compressShot(f).then(img => { SHOTS[id] = img; window.RP_SYNC?.saveShot?.(id, img); renderChar(id); }, () => alert("Image illisible : essaie une capture en JPEG ou PNG."));
  });
  document.getElementById('shot-off-' + id)?.addEventListener('click', () => { SHOTS[id] = null; window.RP_SYNC?.saveShot?.(id, null); renderChar(id); });
  document.getElementById('arc-add-' + id)?.addEventListener('click', () => {
    const v = document.getElementById('arc-new-' + id).value.trim(); if (!v) return;
    list.push({ id:'arc-' + (arcSeq++), title:v, done:false, steps:[] }); renderChar(id);
  });
  document.querySelectorAll('[data-arc-done]').forEach(cb => cb.addEventListener('change', e => { find(cb.dataset.arcDone).done = e.target.checked; renderChar(id); }));
  document.querySelectorAll('[data-arc-edit]').forEach(b => b.addEventListener('click', () => { s.arcEdit = b.dataset.arcEdit; renderChar(id); }));
  document.querySelectorAll('[data-arc-save]').forEach(b => b.addEventListener('click', () => {
    const v = document.getElementById('arc-title-' + b.dataset.arcSave).value.trim(); if (v) find(b.dataset.arcSave).title = v;
    s.arcEdit = null; renderChar(id);
  }));
  document.querySelectorAll('[data-arc-del]').forEach(b => b.addEventListener('click', () => { s.arcDel = b.dataset.arcDel; renderChar(id); }));
  document.querySelectorAll('[data-arc-del-ok]').forEach(b => b.addEventListener('click', () => {
    list.splice(list.findIndex(a => a.id === b.dataset.arcDelOk), 1); s.arcDel = null; renderChar(id);
  }));
  document.querySelectorAll('[data-step]').forEach(cb => cb.addEventListener('change', e => {
    const [aid, i] = cb.dataset.step.split(':'); find(aid).steps[+i].done = e.target.checked; renderChar(id);
  }));
  document.querySelectorAll('[data-step-del]').forEach(b => b.addEventListener('click', () => {
    const [aid, i] = b.dataset.stepDel.split(':'); find(aid).steps.splice(+i, 1); renderChar(id);
  }));
  document.querySelectorAll('[data-step-add]').forEach(b => b.addEventListener('click', () => {
    const aid = b.dataset.stepAdd, v = document.getElementById('step-new-' + aid).value.trim(); if (!v) return;
    find(aid).steps.push({ t:v, done:false }); renderChar(id);
  }));
};

function renderNav() {
  const list = document.getElementById('navList');
  const visible = C.filter(shown);
  let html = `<li><button type="button" class="chip" id="nav-home" style="${vars(filter === 'elle' ? {...THEMES.rose, display:'"Spectral", serif'} : {bg:'#1e1c24',gold:'#c8bba0',text:'#ebe6dc',dim:'#9d978c',rule:'rgba(200,187,160,.3)',display:'"Spectral", serif'})}" data-go="home" ${current==='home'?'aria-current="true"':''}>Accueil</button></li>`;
  const seen = new Set();
  GROUPS.forEach(g => {
    const members = visible.filter(c => c.groups.includes(g));
    if (!members.length) return;
    html += `<li class="nav-group">${g}</li>`;
    members.forEach(c => {
      const t = THEMES[c.theme], dup = seen.has(c.id); seen.add(c.id);
      html += `<li class="${dup?'dup':''}"><button type="button" class="chip" id="nav-${c.id}-${g}" style="${vars(t)}" data-go="${c.id}" ${current===c.id?'aria-current="true"':''}><span class="g" aria-hidden="true">${t.glyph}</span>${c.name}${myNews().some(n => !n.read && n.charId === c.id) ? '<span class="news-dot" aria-label="nouvelle"></span>' : ''}<span class="dot ${state[c.id].done || rpPlayed[c.id] ? 'done' : state[c.id].doneAt ? 'reopen' : ''}" aria-label="${state[c.id].done ? 'terminé' : rpPlayed[c.id] ? 'jouée en RP' : state[c.id].doneAt ? 'à revalider' : 'à faire'}"></span></button></li>`;
    });
  });
  list.innerHTML = html;
  // Centre le personnage actif dans la barre de puces, en ne faisant défiler QUE la barre (jamais la page).
  const cur = list.querySelector('[aria-current="true"]');
  for (let el = cur?.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    const st = getComputedStyle(el), r = el.getBoundingClientRect(), cr = cur.getBoundingClientRect();
    if (/(auto|scroll)/.test(st.overflowX) && el.scrollWidth > el.clientWidth) el.scrollLeft += (cr.left + cr.width / 2) - (r.left + r.width / 2);
    if (/(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight) el.scrollTop += (cr.top + cr.height / 2) - (r.top + r.height / 2);
  }
}

function renderHome() {
  root.className = filter === 'elle' ? 't-rose' : 't-home';
  const visible = C.filter(shown);
  document.getElementById('view').innerHTML = `
    <p class="session">Connecté : ${PLAYER_NAME[me]} · <button type="button" class="link" id="signout">Se déconnecter</button></p>
    <header><p class="kicker">Journée RP</p><h1>Aujourd'hui</h1><p class="date">${today}<br>${eorzeaDate}</p>${(f => f ? `<p class="fest home-fest">${icon('star')}En Eorzea : ${f.name}</p>` : '')(festivalOn(rpDay))}</header>
    ${((unread, day) => `<section class="news"><h2>${icon('bell')}Nouvelles${unread.length ? ` <span class="badge">${unread.length}</span>` : ''}</h2>
      ${unread.length ? `<ul>${unread.slice(0, 8).map(n => `<li class="unread ${newsKind(n)}"><button type="button" class="link" data-go="${n.charId}">${esc(n.text)}</button></li>`).join('')}</ul>
      <button type="button" class="link ico-btn" id="news-read" title="Tout marquer comme lu" aria-label="Tout marquer comme lu">${icon('checks')}</button>` : '<p class="reserved">Rien de nouveau pour l\'instant.</p>'}
      <details class="news-day"${newsDayOpen ? ' open' : ''}><summary>Nouvelles du jour (${day.length})</summary>
        ${day.length ? `<ul>${day.map(n => `<li class="${n.read ? '' : 'unread'} ${newsKind(n)}"><button type="button" class="link" data-go="${n.charId}"><small>${newsHour(n)}</small> ${esc(n.text)}</button></li>`).join('')}</ul>` : '<p class="reserved">Aucune nouvelle depuis 5 h ce matin.</p>'}</details>
      </section>`)(myNews().filter(n => !n.read), newsOfToday())}
    ${wrapBanner(`<div class="wrap-open">${C.filter(c => c.player === me).map(c => `<button type="button" class="btn" data-wrap-open="${c.id}">${c.name}</button>`).join('')}</div>`)}
    <div class="grid">
      ${visible.map(c => { const t = THEMES[c.theme]; const s = state[c.id];
        return `<button type="button" class="card" id="card-${c.id}" style="${vars(t)}" data-go="${c.id}">
          <span class="grp">${t.glyph} ${c.groups.join(' · ')}</span><span class="name">${c.name}</span>
          ${(w => w ? `<span class="wx">${icon(w.icon)}${w.label}</span>` : '')(weatherFor(c.id))}
          ${alerts[c.id] ? `<span class="card-alert">${icon('warn')}${esc(alerts[c.id])}</span>` : ''}
          <span class="state ${s.done || rpPlayed[c.id] ? 'done' : s.doneAt ? 'reopen' : ''}">${s.done ? '✓ Terminé' : rpPlayed[c.id] ? '✓ Jouée en RP' : s.doneAt ? '⚠ À revalider' : (s.mood || s.checked.size || s.trip ? 'En cours' : 'À remplir')}</span></button>`; }).join('')}
      ${filter !== 'elle' ? SOON.map(n => `<div class="card soon" style="${vars(THEMES.alamhigo)}"><span class="grp">À venir</span><span class="name">${n}</span></div>`).join('') : ''}
    </div>
    ${window.RP_PUSH ? RP_PUSH.html() : ''}
    ${me === 'corentin' && window.RP_DISCORD ? RP_DISCORD.settingsHtml() : ''}`;
}

// Réaffichage sans saut de page : la hauteur est gardée pendant le remplacement, et l'élément touché
// (case, bouton…) reste au même endroit de l'écran.
const anchorSel = el => !el || el === document.body ? null : el.id ? '#' + CSS.escape(el.id)
  : [...el.attributes].filter(a => a.name.startsWith('data-')).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('') || null;
let lastPage = null;   // page affichée (personnage + vue) : la hauteur n'est gardée que sur la même page
// Dernier élément touché : Safari (iPhone, Mac) ne donne pas le focus aux cases ni aux boutons, donc on le note
// au moment du toucher. Il sert de repère pendant quelques secondes (réaffichages qui suivent l'enregistrement).
let touched = null;
document.addEventListener('pointerdown', e => {
  let el = e.target.closest?.('input, button, select, summary, textarea, label'); if (!el) return;
  if (el.tagName === 'LABEL') el = el.querySelector('input, select') || el;
  const sel = anchorSel(el); if (sel) touched = { sel, at: Date.now() };
}, true);
const anchorNow = () => (touched && Date.now() - touched.at < 6000 ? touched.sel : null) || anchorSel(document.activeElement);
// Cale placée sous la fiche : compense ce qui disparaît (bloc replié, options masquées) pour que le navigateur
// ne remonte pas la page. Une cale plutôt qu'une hauteur minimale : la fiche est une grille, qui s'étirerait.
const spacer = () => { let s = document.getElementById('view-spacer');
  if (!s) { s = document.createElement('div'); s.id = 'view-spacer'; s.setAttribute('aria-hidden', 'true'); document.getElementById('view').after(s); }
  return s; };
const fullH = () => document.getElementById('view').offsetHeight + spacer().offsetHeight;
const holdHeight = h => { const sp = spacer(); sp.style.height = '0px'; sp.style.height = Math.max(0, h - document.getElementById('view').offsetHeight) + 'px'; };
const resetSpacer = () => { spacer().style.height = '0px'; };
// Blocs repliables (catégories, nuits…) : même compensation quand on les replie.
let toggleH = null;
document.addEventListener('click', e => { if (e.target.closest('#view summary')) toggleH = fullH(); }, true);
document.addEventListener('toggle', e => { if (toggleH != null && e.target.closest?.('#view')) { holdHeight(toggleH); toggleH = null; } }, true);
const pageKey = id => { const s = state[id]; return id + ':' + (s.view === 'history' ? 'history' : s.done || !canEdit(id) ? 'recap' : 'form'); };
function renderChar(id) {
  const view = document.getElementById('view');
  if (lastPage !== pageKey(id)) {   // autre fiche ou autre vue (récap, historique…) : affichage neuf
    resetSpacer(); renderCharNow(id); lastPage = pageKey(id); return;
  }
  const sel = anchorNow();
  const before = sel && view.querySelector(sel)?.getBoundingClientRect().top, y = window.scrollY, h = fullH();
  try { renderCharNow(id); holdHeight(h); }
  finally {
    if (lastPage !== pageKey(id)) { resetSpacer(); lastPage = pageKey(id); }   // la vue a changé pendant l'affichage
    // La hauteur ne diminue pas tant qu'on reste sur la fiche (sinon le navigateur remonte la page quand
    // un bloc se replie en bas) ; elle est libérée en changeant de page.
    const el = sel && view.querySelector(sel);
    if (el && before != null) { try { el.focus({ preventScroll: true }); } catch {} window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - before }); holdPlace(sel, before); }
    else { window.scrollTo({ top: y }); holdPlace(null, y); }
  }
}
// Garde-fou (Firefox notamment) : le navigateur peut encore déplacer la page juste après le réaffichage
// (focus perdu, case remplacée…). Pendant un court instant, on remet l'élément touché à sa place ;
// le moindre geste de l'utilisateur (molette, toucher, clavier) arrête aussitôt la correction.
let placeGuard = null;
const holdPlace = (sel, pos) => {
  placeGuard?.stop();
  const view = document.getElementById('view'), until = Date.now() + 700;
  const fix = () => {
    if (Date.now() > until) return stop();
    const el = sel && view.querySelector(sel);
    if (el) { const d = el.getBoundingClientRect().top - pos; if (Math.abs(d) > 2) window.scrollTo({ top: window.scrollY + d }); }
    else if (!sel && Math.abs(window.scrollY - pos) > 2) window.scrollTo({ top: pos });
  };
  let raf = 0; const loop = () => { fix(); if (Date.now() <= until) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); removeEventListener('scroll', fix); ['wheel', 'touchstart', 'keydown'].forEach(e => removeEventListener(e, stop, true)); placeGuard = null; };
  addEventListener('scroll', fix); ['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, stop, true));
  raf = requestAnimationFrame(loop); placeGuard = { stop };
};
function renderCharNow(id) {
  const c = C.find(x => x.id === id), t = THEMES[c.theme], s = state[id];
  if (s.view === 'history') return renderHistory(id);
  const loverMsg = s.loverMsg; s.loverMsg = null;
  root.className = t.cls;
  // Activités retirées de la liste (ex. : Inkaraa arrête de tatouer) : masquées, l'historique est conservé.
  const removed = c.removedActs ||= new Set();
  const live = k => (c.acts[k] || []).filter(a => !removed.has(a));
  const cats = catsOf(c).filter(k => live(k).length || (s.manageActs && !CATS[k]));
  [...s.checked].forEach(l => { if (!actAvailable(id, l)) s.checked.delete(l); });
  if (s.checked.delete('Voyage')) delete s.slots['Voyage'];
  s.nightStates ||= new Set(); if (nightOf(id).hot) s.nightStates.delete('Nuit calme');
  if (activeContract(id) && !s.contractOff) s.checked.add(CONTRACT_ACT);
  if (!activeContract(id)) s.checked.delete(CONTRACT_ACT);
  const actRow = (label, special) => {
    const on = s.checked.has(label);
    const k = activeContract(id) || {};
    const contract = on && label === CONTRACT_ACT ? `<div class="contract">
        <p class="wide contract-day">${icon('target')}<span>${k.n ? (k.n > 1 ? `Contrat en cours : ${contractDay(k)}` : `Nouveau contrat : ${contractDay(k)}`) : ''}</span></p>
        <label><span>Début</span><input type="date" data-contract="start" value="${k.start || isoDay(rpDay)}" max="${isoDay(rpDay)}"></label>
        <label><span>Rang</span><select data-contract="rank"><option value="">—</option>${RANKS.map(r => `<option ${k.rank === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
        <label><span>Durée (jours)</span><input type="number" min="1" max="60" inputmode="numeric" data-contract="days" value="${k.days || ''}"></label>
        <label class="wide"><span>Monstre chassé</span><input type="text" data-contract="monster" value="${esc(k.monster || '')}" placeholder="Ex. : Béhémoth"></label>
        <label class="wide"><span>Lieu de la chasse</span><input type="text" data-contract="place" value="${esc(k.place || '')}" placeholder="Ex. : Mor Dhona"></label>
        ${k.days && k.n < k.days ? `<button type="button" class="link small wide" id="contract-end-${id}">Contrat terminé plus tôt (aujourd'hui)</button>` : ''}
      </div>` : '';
    const drawn = on && RANDOM_ACTS[label] ? `<p class="act-detail drawn">${icon('star')}<span>${esc(s.details?.[label] || '…')}</span> <button type="button" class="link small ico-btn" data-redraw="${esc(label)}" title="Autre tirage" aria-label="Autre tirage">${icon('dice')}</button></p>` : '';
    const detail = on && DETAIL_ACTS[label] ? `<input type="text" class="act-detail" data-detail="${esc(label)}" value="${esc(s.details?.[label] || '')}" placeholder="${DETAIL_ACTS[label]}">` : '';
    const slots = on ? `<div class="slots" role="group" aria-label="Moment de la journée">${SLOTS.map(sl => `<button type="button" data-slot="${sl.id}" data-for="${esc(label)}" aria-pressed="${(s.slots[label] || []).includes(sl.id)}" title="${sl.hint}">${icon(sl.icon)}${sl.label}</button>`).join('')}</div>` : '';
    const regionOpts = sel => c.regions.map(r => `<option value="${r}" ${sel === r ? 'selected' : ''}>${REGIONS[r].label}</option>`).join('');
    const trip = label === 'Voyage' && on && s.trip ? `<p class="act-detail">${icon('route')}<span>${(b => b ? esc(b) : 'Détails dans la section « Voyage », plus bas')(tripBits(s.trip))}</span></p>` : '';
    const hunt = on ? huntFor(id, label) : null;
    const huntRank = hunt && !hunt.legacy && hunt.rank ? HUNT_RANKS.find(r => r.id === hunt.rank) : null;
    const huntRow = hunt?.wait ? `<p class="hunt wait">${icon('users')}<span>Indique avec qui se déroule la chasse : le tirage se fait ensuite, le même pour tout le groupe.</span></p>`
      : hunt?.none ? `<p class="hunt empty">${icon('target')}<span>${hunt.mode === 'solo' ? `${esc(nameOf(id))} n'a pas encore de rang de chasse` : 'Aucun chasseur classé dans le groupe'} : pas de tirage (le Maître de chasse attribue les rangs).</span></p>`
      : hunt ? `<p class="hunt ${hunt.catches.length ? '' : 'empty'}">${icon('target')}<span>${hunt.catches.length ? 'Prises : ' + esc(huntCatchTxt(hunt.catches)) + (hunt.rare ? ' <small class="hunt-rare">prise rare</small>' : '') : (isFem(id) ? 'Rentrée bredouille' : 'Rentré bredouille')}${huntRank && !hunt.manual ? ` <small class="hunt-rank">· ratios ${hunt.mode === 'group' ? 'du groupe : ' : ''}${esc(huntRankName(huntRank, huntFemOf(hunt.lead || id)))}${hunt.mode === 'group' && hunt.lead ? ` (${esc(huntNameOf(hunt.lead))})` : ''}</small>` : ''}</span></p>
      ${hunt.bird ? `<p class="hunt bird ${hunt.bird.catches.length ? '' : 'empty'}">${icon('feather')}<span>${esc(hunt.bird.name)} : ${hunt.bird.catches.length ? esc(huntCatchTxt(hunt.bird.catches)) : 'rien cette fois'}</span></p>` : ''}
` : '';
    const iloh = on && sendsToIloh(id) && label !== 'Voyage' ? `<p class="act-detail iloh-row">${isPrivateAct(label)
        ? `${icon('lips')}<span>Intime : reste dans Journée RP</span>`
        : ilohAlways(id, label)
        ? `${icon('eyeoff')}<span>Toujours masquée dans ${esc(destName(id))} <small>(réglé dans la liste d'activités)</small></span>`
        : `<button type="button" class="link small ico-btn" data-iloh-hide="${esc(label)}" aria-pressed="${ilohHidden(id, label)}" title="${ilohHidden(id, label) ? 'Afficher dans ' + esc(destName(id)) : 'Masquer dans ' + esc(destName(id)) + ' (ce jour-là)'}" aria-label="${ilohHidden(id, label) ? 'Afficher' : 'Masquer'} ${esc(label)} dans ${esc(destName(id))}">${icon(ilohHidden(id, label) ? 'eyeoff' : 'eye')}</button><span>${ilohHidden(id, label) ? 'Masquée dans ' + esc(destName(id)) + ' aujourd\'hui' : 'Visible dans ' + esc(destName(id))}</span>`}</p>` : '';
    const withRow = on && canShareAct(label) ? withPickHtml(id, label) : on && canPrivWith(label) ? privPickHtml(id, label) : '';
    return `<div class="act-wrap"><label class="act ${special?'special':''}"><input type="checkbox" data-act="${esc(label)}" ${on?'checked':''}><span>${label === 'Voyage' ? icon('route') : ''}${esc(label)}</span></label>${huntRow}${drawn}${detail}${contract}${trip}${slots}${withRow}${iloh}</div>`;
  };
  const ilohToday = ilohBackOf(id, rpDay);
  const dispLabel = l => dispBase(l) + withTxt(s.withActs, l) + privTxt(s.privWith, l) + ilohWithTxt(ilohToday, l, withOf(s.withActs, l));
  const dispBase = l => l === CONTRACT_ACT && activeContract(id) ? l + contractText(activeContract(id)) : s.details?.[l] && (DETAIL_ACTS[l] || RANDOM_ACTS[l]) ? `${l} : ${s.details[l]}` : huntFor(id, l) ? `${l} (${huntText(huntFor(id, l))})` : l === 'Voyage' && s.trip ? `Voyage${s.trip.modes?.size ? ` (${[...s.trip.modes].join(', ').toLowerCase()})` : ''} : ${legLabel(s.trip.from)} → ${legLabel(s.trip.to)}` : l;
  const picked = [...s.checked];
  const byKey = {};
  // Une activité sur plusieurs périodes apparaît dans chacune (plus de période combinée « Aube → Matin »).
  picked.forEach(l => { const ids = (s.slots[l] || []).filter(x => SLOTS.some(sl => sl.id === x)); (ids.length ? ids.map(x => spanOf([x])) : [spanOf([])]).forEach(sp => (byKey[sp.key] ||= { sl:sp, items:[] }).items.push(l)); });
  const groups = Object.values(byKey).sort((a, b) => a.sl.order - b.sl.order || a.sl.key.length - b.sl.key.length);
  const regLabel = s.region ? REGIONS[s.region].label : '';
  // Sélecteur Région → (Zone) → Lieux, pour la journée ou pour une étape de voyage.
  const picker = (T, leg) => {
    const L = leg ? ` data-leg="${leg}"` : '', reg = T.region && REGIONS[T.region];
    let html = `<div class="place-list regions" role="group" aria-label="Région">${c.regions.map(r => `<button type="button"${L} data-region="${r}" aria-pressed="${T.region === r}">${icon('globe')}${REGIONS[r].label}${!leg && c.added?.has(r) ? '<small class="added">ajoutée</small>' : ''}</button>`).join('')}</div>`;
    if (!reg) return html;
    if (reg.zones) html += `<div class="place-list subs zones" role="group" aria-label="Zone">${Object.entries(reg.zones).filter(([z]) => !(HIDDEN_ZONES[id] || []).includes(z)).map(([z, zone]) => `<button type="button"${L} data-zone="${z}" aria-pressed="${T.zone === z}">${icon('zone')}${zone.label}</button>`).join('')}</div>`;
    const elsewhere = !leg && reg.zones && MULTI_ZONE.includes(T.region) ? [...T.places].filter(pl => ZONE_OF[pl] && ZONE_OF[pl] !== T.zone) : [];
    if (elsewhere.length) html += `<p class="reserved other-zones">Aussi aujourd'hui : ${elsewhere.map(pl => `<button type="button" class="link small" data-place="${esc(pl)}" title="Retirer ce lieu">${esc(pl)} <small>(${esc(reg.zones[ZONE_OF[pl]]?.label || '')})</small> ×</button>`).join(' ')}</p>`;
    if (reg.zones && !T.zone) return html;
    const base = reg.zones ? reg.zones[T.zone].places : reg.places;
    const own = c.places.filter(pl => PLACE_REGION[pl] === T.region && (!reg.zones || ZONE_OF[pl] === T.zone));
    const subs = [...new Set([...base, ...own])].filter(pl => canSee(id, pl));
    if (subs.length) html += `<div class="place-list subs ${reg.zones ? 'deep' : ''}" role="group" aria-label="Lieux">${subs.map(pl => `<button type="button"${L} data-place="${esc(pl)}" aria-pressed="${T.places.has(pl)}">${icon('pin')}${esc(pl)}</button>`).join('')}</div>`;
    return html;
  };
  const pathOf = T => {
    if (!T.region) return '…';
    const R = REGIONS[T.region], by = {};
    [...T.places].forEach(pl => (by[ZONE_OF[pl] || ''] ||= []).push(pl));
    const zs = Object.keys(by);
    if (R.zones && MULTI_ZONE.includes(T.region) && (zs.length > 1 || (zs[0] && zs[0] !== T.zone)))   // plusieurs zones : « Zone : lieux · Zone : lieux »
      return R.label + ' — ' + zs.map(z => (R.zones[z]?.label ? R.zones[z].label + ' : ' : '') + by[z].join(', ')).join(' · ');
    return [R.label, zoneOf(T)?.label, [...T.places].join(', ')].filter(Boolean).join(' — ');
  };
  const placesLine = s.trip ? `<p class="where">${icon('route')}<span>${esc(pathOf(s.trip.from))} → ${esc(pathOf(s.trip.to))}${tripBits(s.trip) ? '<small> · ' + esc(tripBits(s.trip)) + '</small>' : ''}</span></p>` : (s.region || s.places.size) ? `<p class="where">${icon('pin')}<span>${esc(pathOf(s))}</span></p>` : '';
  const timeline = (groups.length || s.places.size || s.region || s.trip) ? `<section><h2>Déroulé du jour</h2>${placesLine}<div class="timeline">${groups.map(({ sl, items }) => `
    <div class="period"><p class="period-head">${sl.icon ? icon(sl.icon) : ''}<span>${sl.label}</span>${sl.hint ? `<small>${sl.hint}</small>` : ''}</p>
    <ul>${items.map(l => `<li>${esc(dispLabel(l))}</li>`).join('')}</ul></div>`).join('')}</div></section>` : '';
  const chipsHead = `${c.groups.includes('Khurdans') ? `<span class="moon"><svg class="moon-ico" viewBox="0 0 24 24" aria-hidden="true">${MOON_ICONS[khurdanMoon[0]]}</svg>${khurdanMoon[1]}</span>` : ''}
        ${conditionsFor(id).map(w => `<span class="wx">${icon(w.icon)}${w.label}${w.tp ? ` · ${deg(w.tp.max)}<small>/ ${deg(w.tp.min)}</small>` : ''}${w.where ? `<small>${w.where}</small>` : ''}</span>`).join('')}
        ${snowCoverOn(TEMP_CITY(id), rpDay) ? `<span class="snowcover">${icon('ground')}${SNOW[TEMP_CITY(id)].eternal ? 'Neiges éternelles' : 'Sol enneigé'}</span>` : ''}`;
  const chips = `${c.groups.includes('Khurdans') ? `<span class="moon"><svg class="moon-ico" viewBox="0 0 24 24" aria-hidden="true">${MOON_ICONS[khurdanMoon[0]]}</svg>${khurdanMoon[1]}</span>` : ''}
        ${conditionsFor(id).map(w => `<span class="wx">${icon(w.icon)}${w.label}${w.tp ? ` · ${deg(w.tp.max)}<small>/ ${deg(w.tp.min)}</small>` : ''}${w.where ? `<small>${w.where}</small>` : ''}</span>`).join('')}
        ${(f => f ? `<span class="fest">${icon('star')}${f.name}</span>` : '')(inEorzeaToday(id) ? festivalOn(rpDay) : null)}
        ${khurdanDays(c, rpDay).map(x => `<span class="fest">${icon(x.startsWith('Départ') ? 'route' : 'star')}${x}</span>`).join('')}
        ${birthdaysOn(id, rpDay).map(x => `<span class="fest">${icon('cake')}${esc(x)}</span>`).join('')}
        ${snowCoverOn(TEMP_CITY(id), rpDay) ? `<span class="snowcover">${icon('ground')}${SNOW[TEMP_CITY(id)].eternal ? 'Neiges éternelles' : 'Sol enneigé'}</span>` : ''}`;

  // Journée validée, ou fiche de l'autre joueur : visuel synthétique, sans les options de saisie.
  const readOnly = !canEdit(id);
  if (s.done || readOnly) {
    document.getElementById('view').innerHTML = `
    ${tabsHtml(id)}
    ${sharedActsHtml(id, !readOnly)}
    ${ilohLiveHtml(id)}
    ${readOnly ? '' : ilohProjHtml(id)}
    ${!readOnly && intimeFromOthers(id).some(o => !intimeTaken(id, o)) ? `<div class="shared-acts recap-intime"><p class="shared-h">${icon('lips')}Vie intime proposée</p>${intimeFromHtml(id)}</div>` : ''}
    ${readOnly ? `<p class="readonly-note">${icon('eye')}Fiche de ${PLAYER_NAME[c.player]} : lecture seule.</p>` : ''}
    <article class="recap">
      ${alertBlock(id, false)}
      <header class="recap-head">
        <p class="kicker">${t.glyph} ${c.groups.join(' · ')}</p>
        <h1>${c.name}${c.surname ? `<small>${c.surname}</small>` : ''}</h1>
        <p class="date">${today} · ${eorzeaDate}</p>
        <div class="day-info">${chips}</div>
      </header>
      ${rpPlayed[id] ? `<p class="where">${icon('star')}<span>${esc(rpLabel(id))}</span></p>` : ''}
      ${!s.done && !s.mood && !s.checked.size && !rpPlayed[id] ? `<p class="reserved">${c.name} n'a pas encore rempli sa journée.</p>` : s.mood ? `<blockquote class="recap-mood">${esc(s.mood)}</blockquote>` : '<p class="reserved">Pas de mood renseigné.</p>'}
      ${placesLine}
      ${eventsBlock(c, false)}
      ${(s.dayEvents || []).map(x => `<p class="where">${icon('star')}<span>${esc(x)}</span></p>`).join('')}
      ${milestonesOn(id, rpDay).map(m => `<p class="milestone">${icon('ring')}<span>${esc(msLabel(m))}</span></p>`).join('')}
      ${statesLine(id, [...(s.phys || [])], s.stateNotes, 'heartbeat').replace('</span></p>', s.physNote ? ' — ' + esc(s.physNote) + '</span></p>' : '</span></p>')}
      ${statesLine(id, [...(s.mental || [])], s.stateNotes, 'brain')}
      ${isKhurdan(id) && s.violet ? `<p class="where">${icon('cloth')}<span>A porté du violet</span></p>` : ''}
      ${prevNightLine(id)}
      ${nefLine(id)}
      ${(s.intime?.trim() || s.intimeWith?.size) ? `<div class="recap-infos"><span>Vie intime${s.intimeWith?.size ? ' · avec ' + esc(intimeWithText(id)) : ''}</span>${s.intime?.trim() ? `<p>${esc(s.intime.trim())}</p>` : ''}</div>` : ''}
      ${nightLine(id)}
      ${djLine(id)}
      ${babysitBlock(id, false)}
      ${groups.length ? `<ul class="recap-list">${groups.map(({ sl, items }) => `<li>
        <span class="recap-when">${sl.icon ? icon(sl.icon) : ''}${sl.label}</span>
        <span class="recap-what">${items.map(l => esc(dispLabel(l))).join(' · ')}</span></li>`).join('')}</ul>` : ''}
      ${ilohBackHtml(ilohToday, s.checked)}
      ${s.faits?.trim() ? `<div class="recap-infos"><span>Faits notoires</span><p>${esc(s.faits.trim())}</p></div>` : ''}
      ${s.infos?.trim() ? `<div class="recap-infos"><span>Informations</span><p>${esc(s.infos.trim())}</p></div>` : ''}
      ${shotOf(id) ? `<img class="recap-shot" src="${shotOf(id)}" alt="Capture du jour">` : ''}
      ${readOnly ? `<footer class="recap-foot"><span>${s.done ? '✓ Journée terminée' : 'Journée en cours'}</span></footer>` : `<footer class="recap-foot"><span>✓ Journée validée${window.RP_DISCORD ? RP_DISCORD.status(id) : ''}</span>
        <span class="foot-btns"><button type="button" class="btn" id="png-${id}">${icon('camera')}Image du récap</button>
        <button type="button" class="btn" id="edit-${id}">Modifier la journée</button></span></footer>`}
    </article>
    <div id="png-out-${id}" class="png-out" aria-live="polite"></div>`;
    document.getElementById('png-'+id)?.addEventListener('click', () => recapPng(id));
    // Chaque réouverture est datée (s.reopens) : le diagnostic du VPS l'affiche, pour savoir quand une fiche a été rouverte.
    document.getElementById('edit-'+id)?.addEventListener('click', () => { s.done = false; (s.reopens ||= []).push(Date.now()); renderNav(); renderChar(id); });
    document.querySelectorAll('#view [data-join-from]').forEach(b => b.addEventListener('click', () => { joinAct(id, b.dataset.joinFrom, b.dataset.joinAct); renderChar(id); }));
    if (!readOnly) bindIntimeTake(id);
    bindTabs(id);
    return;
  }

  document.getElementById('view').innerHTML = `
    ${tabsHtml(id)}
    ${s.doneAt ? `<p class="reopen-note" role="status">${icon('warn')}<span>Fiche rouverte après validation : pense à la revalider avec « J'ai terminé ».</span></p>` : ''}
    ${alertBlock(id, true)}
    <header><p class="kicker">${t.glyph} ${c.groups.join(' · ')}</p><h1>${c.name}${c.surname ? `<small>${c.surname}</small>` : ''}</h1>
      <p class="date">${today}<br>${eorzeaDate}</p>
      <div class="day-info">${chips}${headEvents(c)}</div>
      ${HOMES[HOME_OF[id]]?.optIn ? `<label class="check-inline wx-toggle"><input type="checkbox" id="wx-${id}" ${weatherOn[HOME_OF[id]]?'checked':''}> Météo du jour</label>` : ''}
      </header>
    <section class="rp-played"><label class="act"><input type="checkbox" id="rp-${id}" ${rpPlayed[id] ? 'checked' : ''}>${icon('star')}<span>Journée jouée en RP</span></label>
      ${rpPlayed[id] ? `<label class="check-inline">avec <select id="rp-with-${id}"><option value="pnj">personne d'autre (seul·e ou PNJ)</option>
        ${C.filter(x => x.id !== id).map(x => `<option value="${x.id}" ${rpPlayed[id] === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
      <p class="reserved">La fiche compte comme remplie${isChar(rpPlayed[id]) ? `, et celle ${deName(nameOf(rpPlayed[id]))} aussi` : ''}, même sans activités cochées.</p>` : ''}</section>
    <section><h2>Mood du jour</h2>
      <textarea id="mood-${id}" placeholder="Comment se sent ${c.name} aujourd'hui ?">${esc(s.mood)}</textarea>
      ${statesBlock(id)}</section>
    <section><h2>Lieux du jour</h2>
      ${s.trip ? `<p class="reserved">${icon('route')} Journée de voyage : le départ et l'arrivée se renseignent dans la section « Voyage », après les activités.</p>` : `
      ${picker(s, '')}
      ${s.region ? `
        ${c.added?.has(s.region) ? `<button type="button" class="link ico-btn" id="rmregion-${id}" title="Retirer ${REGIONS[s.region].label} de la fiche ${deName(c.name)}" aria-label="Retirer ${REGIONS[s.region].label} de la fiche">${icon('minus')}${icon('globe')}</button>` : ''}
        ${(more => s.region === 'autres' && more.length ? `<div class="more-regions"><p class="reserved">Ajouter une région existante à la fiche ${deName(c.name)} :</p>
          <div class="place-list">${more.map(r => `<button type="button" data-addregion="${r}">+ ${REGIONS[r].label}</button>`).join('')}</div></div>` : '')(REGION_ORDER.filter(r => !c.regions.includes(r)))}
        ${!REGIONS[s.region].zones || s.zone ? `<div class="special-row"><input type="text" id="place-${id}" placeholder="Autre lieu en ${zoneOf(s)?.label || REGIONS[s.region].label}"><button type="button" class="btn" id="addplace-${id}">Ajouter</button></div>` : ''}`
      : `<p class="reserved">Choisis d'abord la région du jour pour voir ses lieux.</p>`}`}
    </section>
    <section class="chrono"><h2>Chronologie du jour</h2>
    ${prevNightBlock(id)}
    <div class="chrono-part"><h3 class="chrono-h">Activités</h3>
      ${sharedActsHtml(id, true)}
      ${ilohLiveHtml(id)}
      ${(b => b ? `<p class="reserved iloh-note">${icon('eye')}Ajouts faits sur ${esc(destOf(id)?.where || "l'Iloh Khurdan")} : ${esc([...ilohAddedOf(b, s.checked).map(l => l + ilohWithTxt(b, l)), ...Object.keys(b.with || {}).filter(l => s.checked.has(l)).map(l => l + ilohWithTxt(b, l))].join(' · '))}. Ils s'affichent sur le récap.</p>` : '')(ilohToday)}
      ${cats.length ? '' : `<p class="reserved">Liste d'activités à définir. En attendant, utilise le champ « Activité spéciale » et coche « L'ajouter aussi à la liste ».</p>`}
      ${!s.manageActs && cats.length > 1 ? `<div class="fold-all"><button type="button" class="link small ico-btn" data-fold-all="1" title="Tout replier" aria-label="Tout replier">${icon('foldall')}</button><button type="button" class="link small ico-btn" data-fold-all="0" title="Tout déplier" aria-label="Tout déplier">${icon('unfoldall')}</button></div>` : ''}
      ${s.manageActs ? '' : ilohProjHtml(id)}
      ${cats.map(k => !s.manageActs ? (list => `<details class="cat fold" data-fold="${k}" ${isFolded(id, k) ? '' : 'open'}>
        <summary><h3>${esc(catLabel(c, k))}<small>${list.filter(a => s.checked.has(a)).length ? ` · ${list.filter(a => s.checked.has(a)).length} cochée${list.filter(a => s.checked.has(a)).length > 1 ? 's' : ''}` : ''}</small></h3></summary>
        ${list.map(a => actRow(a)).join('')}</details>`)(live(k).filter(a => actAvailable(id, a)))
      : `<div class="cat">${s.manageActs && s.renaming === k
        ? `<div class="special-row"><input type="text" id="rename-${id}" value="${esc(catLabel(c, k))}" aria-label="Nouveau nom"><button type="button" class="btn" data-rename-ok="${k}">OK</button><button type="button" class="link small ico-btn" data-rename-cancel title="Annuler" aria-label="Annuler">${icon('cross')}</button></div>`
        : `<h3>${esc(catLabel(c, k))}${s.manageActs ? ` <button type="button" class="link small ico-btn" data-rename="${k}" title="Renommer" aria-label="Renommer">${icon('pencil')}</button>` : ''}</h3>`}${s.manageActs
        ? (live(k).length ? live(k).map(a => `<div class="act manage"><span>${esc(a)}</span>
            <select class="cat-move" data-act-cat="${esc(a)}" aria-label="Catégorie de ${esc(a)}">${catsOf(c).map(x => `<option value="${x}" ${x === k ? 'selected' : ''}>${esc(catLabel(c, x))}</option>`).join('')}</select>
            ${privToggle(a)}
            ${sendsToIloh(id) ? `<button type="button" class="link small ico-btn" data-iloh-always="${esc(a)}" aria-pressed="${ilohAlways(id, a)}" title="${ilohAlways(id, a) ? 'Toujours masquée dans ' + esc(destName(id)) + ' : la rendre visible' : 'Toujours masquer dans ' + esc(destName(id))}" aria-label="${ilohAlways(id, a) ? 'Rendre visible' : 'Toujours masquer'} ${esc(a)} dans ${esc(destName(id))}">${icon(ilohAlways(id, a) ? 'eyeoff' : 'eye')}</button>` : ''}
            ${s.actDel === a ? `<button type="button" class="link small danger" data-act-remove="${esc(a)}">Confirmer la suppression</button>` : `<button type="button" class="link small ico-btn" data-act-del="${esc(a)}" title="Supprimer" aria-label="Supprimer">${icon('trash')}</button>`}</div>`).join('')
          : `<p class="reserved">Catégorie vide : déplace-y des activités. <button type="button" class="link small ico-btn" data-cat-del="${k}" title="Supprimer la catégorie" aria-label="Supprimer la catégorie">${icon('trash')}</button></p>`)
        : live(k).filter(a => actAvailable(id, a)).map(a => actRow(a)).join('')}</div>`).join('')}
      ${s.manageActs ? `<div class="special-row new-cat"><input type="text" id="newcat-${id}" placeholder="Nouvelle catégorie (ex. : Loisirs)">
        <button type="button" class="btn" id="newcat-add-${id}">Créer</button></div>` : ''}
      ${canEdit(id) ? `<button type="button" class="link small manage-toggle ico-btn" id="manage-acts-${id}" title="${s.manageActs ? 'Terminer' : 'Gérer la liste d\'activités et les catégories'}" aria-label="${s.manageActs ? 'Terminer' : 'Gérer la liste d\'activités et les catégories'}">${icon(s.manageActs ? 'check' : 'gear')}</button>` : ''}
      ${s.specials.length ? `<div class="cat"><h3>Spéciales du jour</h3>${s.manageActs
        ? s.specials.map(a => `<div class="act manage"><span>${esc(a)}</span>${privToggle(a)}${s.actDel === 'spe:' + a ? `<button type="button" class="link small danger" data-special-remove="${esc(a)}">Confirmer la suppression</button>` : `<button type="button" class="link small ico-btn" data-act-del="spe:${esc(a)}" title="Supprimer" aria-label="Supprimer">${icon('trash')}</button>`}</div>`).join('')
        : s.specials.map(a => actRow(a, true)).join('')}</div>` : ''}
      ${babysitBlock(id, true)}
      <h4 class="chrono-sub">Activité spéciale</h4>
      <div class="special-row"><input type="text" id="special-${id}" placeholder="Ex. : réception à l'ambassade">
        <button type="button" class="btn" id="add-${id}">Ajouter</button></div>
      <label class="check-inline"><input type="checkbox" id="keep-${id}"> L'ajouter aussi à la liste ${deName(c.name)}</label>
      <label class="check-inline"><input type="checkbox" id="priv-${id}"> Activité intime <small>(jamais dans Iloh Khurdan ni S9 Interact', sans « Avec… »)</small></label>
    </div>
    ${isChar(id) ? `<div class="chrono-part"><h3 class="chrono-h">Vie intime</h3>
      ${intimeFromHtml(id)}
      <textarea id="intime-${id}" rows="3" placeholder="Ce qui s'est passé dans la vie intime ${deName(c.name)} aujourd'hui (facultatif)">${esc(s.intime || '')}</textarea>
      <p class="reserved">Avec :</p>
      <div class="place-list" role="group" aria-label="Personnages concernés">${intimeOptions(id).map(x => `<button type="button" data-intime-with="${x}" aria-pressed="${!!s.intimeWith?.has(x)}">${esc(nameOf(x))}</button>`).join('')}</div>
      ${s.intimeWith?.size ? `<p class="reserved">${[...s.intimeWith].some(x => playerOf(x) !== c.player) ? 'Une nouvelle pour chaque personnage de l\'autre joueur partira à la validation de la fiche.' : ''}</p>` : ''}</div>` : ''}
    ${(n => `<div class="chrono-part"><h3 class="chrono-h">Nuit à venir</h3>
      ${isKhurdan(id) ? `<label class="act"><input type="checkbox" id="violet-${id}" ${s.violet ? 'checked' : ''}>${icon('cloth')}<span>A porté du violet</span></label>` : ''}
      ${nightChips(id, s.nightStates, 'data-next-night', `
      <label class="act night"><input type="checkbox" id="hot-${id}" ${n.hot ? 'checked' : ''}>${icon('lips')}<span>Nuit chaude</span></label><!--hot-opts-->
      ${n.hot ? nightNoteInput(id, 'next', 'Nuit chaude', s.nightNotes?.['Nuit chaude']) : ''}
      ${blockedWith(id, n.partner) ? `<p class="reserved">${busyOf(id, n.partner) === id ? `${nameOf(id)} travaille ce soir (jour de travail récurrent) : pas de nuit avec ${nameOf(n.partner)}.` : `${nameOf(n.partner)} travaille ce soir (jour de travail récurrent).`}</p>` : ''}
      ${n.partnerAway ? `<p class="reserved">${nameOf(n.partner)} était avec ${esc(whoLabel(n.partnerAway))}${n.partnerAway === 'client' && state[n.partner].returnHour != null ? ` (retour à ${state[n.partner].returnHour} h)` : ''} cette nuit.</p>` : ''}
      ${n.hot ? `<div class="place-list" role="group" aria-label="Avec qui ?">
          ${[...new Set([n.partner, ...loversOf(id), ...(id === 'khopses' ? ['client'] : []), ...(id === DJ.partner && djLate() && state[id].wait === 'livre' && state[id].door === 'occupee' ? [DELIVERY_GUY] : [])].filter(Boolean))].map(w => `<span class="with-chip"><button type="button" data-with="${esc(w)}" aria-pressed="${n.with === w}" ${blockedWith(id, w) ? `disabled title="${esc(whoLabel(busyOf(id, w)))} travaille ce soir"` : takenBy(id, w) ? `disabled title="${esc(whoLabel(w))} a déjà sa nuit avec ${esc(whoLabel(takenBy(id, w)))}"` : ''}>${icon('lips')}${esc(w === 'client' ? 'Un client' : whoLabel(w))}</button>${loversOf(id).includes(w) ? `<button type="button" class="link small" data-lover-del="${esc(w)}" aria-label="Retirer ${esc(whoLabel(w))}">×</button>` : ''}</span>`).join('')}
        </div>
        <div class="special-row"><input type="text" id="lover-new-${id}" enterkeyhint="done" autocapitalize="words" placeholder="Nom d'un personnage ou d'un PNJ"><button type="button" class="btn" id="lover-add-${id}">Ajouter</button></div>
        ${loverMsg ? `<p class="reserved lover-msg">${esc(loverMsg)}</p>` : ''}
        ${isKhurdan(id) ? `<label class="check-inline"><input type="checkbox" id="shell-${id}" ${s.shell ? 'checked' : ''}>${icon('shell')}A offert un coquillage</label>` : ''}
        ${gotShell(id) ? `<p class="check-inline info">${icon('shell')}A reçu un coquillage au réveil <small>(offert par ${esc(nameOf(n.with))})</small></p>` : ''}
        ${CLIENT_PARTNER[id] && n.with === 'client' ? `<label class="check-inline return-hour">${icon('matin')}Retour à la maison
          <select id="return-${id}"><option value="">—</option>${Array.from({ length: 13 }, (_, h) => `<option value="${h}" ${state[id].returnHour === h ? 'selected' : ''}>${h} h</option>`).join('')}</select></label>` : ''}
        ${CLIENT_PARTNER[id] && n.with === 'client' ? `<label class="check-inline"><input type="checkbox" id="call-partner-${id}" ${state[id].callPartner ? 'checked' : ''}>${icon('phone')}Appel à ${nameOf(CLIENT_PARTNER[id])}</label>` : ''}
        ${n.with && isChar(n.with) ? `<p class="reserved">Cochée aussi sur la fiche ${deName(nameOf(n.with))}.</p>` : ''}
        ${canFilm(id) ? `<label class="check-inline"><input type="checkbox" id="film-${id}" ${filmed[filmKey(id)] ? 'checked' : ''}>${icon('camera')}Filmé et publié en ligne</label>
          ${filmed[filmKey(id)] ? `<p class="where">${icon('eye')}<span>${viewsLabel(id)}</span></p>${(b => b ? `<p class="where film-buzz ${b.kind}">${icon(b.kind === 'top' ? 'star' : 'eyeoff')}<span>${esc(b.text)}</span></p>` : '')(filmBuzz(id))}` : ''}` : ''}
        ${n.isMan ? `<label class="check-inline"><input type="checkbox" id="protect-${id}" ${state[id].protect ? 'checked' : ''}>${icon('shield')}Monsieur se protège</label>`
          : n.with && isChar(n.with) && !isFem(n.with)
            ? `<p class="check-inline info">${icon('shield')}${nameOf(n.with)} ${state[n.with].protect ? 'se protège' : 'ne se protège pas'} <small>(indiqué sur sa fiche)</small></p>`
            : n.with && !isChar(n.with) && n.with !== 'client' ? `<label class="check-inline"><input type="checkbox" id="protect-pnj-${id}" ${pnjProtect(id, n.with) ? 'checked' : ''}>${icon('shield')}${esc(n.with)} se protège</label>` : ''}` : ''}
      `, 'Comment va se passer la nuit ?', n.hot ? 'Nuit chaude' + (n.with ? ' avec ' + whoLabel(n.with) : '') : '', '', s.nightNotes || {})}
      ${nefBlock(id)}
    </div>`)(nightOf(id))}
    </section>
    <section class="trip-sec"><h2>Voyage</h2>
      <label class="act"><input type="checkbox" id="trip-${id}" ${s.trip ? 'checked' : ''}>${icon('route')}<span>${c.name} a voyagé aujourd'hui</span></label>
      ${s.trip ? `${['from', 'to'].map(leg => `<div class="leg"><h3>${leg === 'from' ? 'Départ' : 'Arrivée'}</h3>${picker(s.trip[leg], leg)}</div>`).join('')}
      <h3>Durée du voyage</h3>
      <div class="trip-row dur"><label><input type="number" min="0" max="240" inputmode="numeric" id="trip-h-${id}" value="${Math.floor((s.trip.minutes || 0) / 60) || ''}" placeholder="0"> h</label>
        <label><input type="number" min="0" max="59" step="5" inputmode="numeric" id="trip-m-${id}" value="${(s.trip.minutes || 0) % 60 || ''}" placeholder="0"> min</label></div>
      <h3>Mode de déplacement</h3>
      <div class="trip-row modes" role="group" aria-label="Mode de déplacement">${TRAVEL_MODES.map(m => `<label class="check-inline"><input type="checkbox" data-mode="${m}" ${s.trip.modes?.has(m) ? 'checked' : ''}> ${m}</label>`).join('')}</div>
      <h3>Motif du voyage</h3>
      <input type="text" id="trip-reason-${id}" placeholder="Ex. : affaires de la tribu, rendre visite à un ami…" value="${esc(s.trip.reason || '')}">` : ''}
    </section>
    ${djBlock(id)}
    ${workdaysBlock(id)}
    <section class="faits"><h2>Faits notoires</h2>
      <textarea id="faits-${id}" placeholder="Ce qui a marqué la journée ${deName(c.name)}…">${esc(s.faits || '')}</textarea></section>
    <section class="events-sec"><h2>Événements importants</h2>
      <p class="where">${icon('cake')}<span>${today} · ${eorzeaDate}</span></p>
      ${dayHighlights(c)}
      ${eventsBlock(c, true)}
    ${s.eventEdit ? `<div class="event-form">
        <h3>Nouvel événement</h3>
        <input type="text" id="ev-label-${id}" placeholder="Ex. : Fête de la Lune de la mésange">
        <label class="check-inline">Pour la catégorie
          <select id="ev-group-${id}">${c.groups.map(g => `<option value="${esc(g)}" ${g === s.eventGroup ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></label>
        ${(members => members.length > 1 ? `<p class="reserved">Personnages non concernés (exil, absence…) :</p>
          <div class="place-list">${members.map(m => `<label class="check-inline"><input type="checkbox" data-ev-except="${m.id}"> ${m.name}</label>`).join('')}</div>` : '')(C.filter(m => m.groups.includes(s.eventGroup || c.groups[0])))}
        <div class="special-row"><button type="button" class="btn" id="ev-create-${id}">Créer l'événement</button><button type="button" class="link ico-btn" id="ev-cancel-${id}" title="Annuler" aria-label="Annuler">${icon('cross')}</button></div>
      </div>` : `<button type="button" class="link alert-add ico-btn" id="ev-add-${id}" title="Ajouter un événement de groupe" aria-label="Ajouter un événement de groupe">${icon('plus')}${icon('flag')}</button>`}
      ${(s.dayEvents || []).map((x, i) => `<p class="where">${icon('star')}<span>${esc(x)}</span><button type="button" class="link small" data-dayev-del="${i}" aria-label="Retirer">×</button></p>`).join('')}
      <div class="special-row"><input type="text" id="dayev-${id}" placeholder="Événement sur mesure (ex. : arrivée d'une caravane au Ralliement)"><button type="button" class="btn" id="dayev-add-${id}">Ajouter</button></div>
      <h3 class="chrono-sub">Moment marquant</h3>
      ${milestoneSection(id, true)}
    </section>
    ${arcsSection(id)}
    <section class="infos-sec"><h2>Informations supplémentaires</h2>
      <textarea id="infos-${id}" placeholder="Facultatif — utile pour les autres : un cheval libre à l'adoption chez les Khurdans, une annonce affichée…">${esc(s.infos || '')}</textarea></section>
    ${shotSection(id)}
    ${timeline}
    <button type="button" class="btn primary" id="done-${id}" ${s.done?'disabled':''}>${s.done ? '✓ Journée validée' : "J'ai terminé"}</button>
`;

  document.getElementById('mood-'+id).addEventListener('input', e => s.mood = e.target.value);
  document.getElementById('infos-'+id)?.addEventListener('input', e => s.infos = e.target.value);
  document.getElementById('faits-'+id)?.addEventListener('input', e => s.faits = e.target.value);
  document.getElementById('intime-'+id)?.addEventListener('input', e => { s.intime = e.target.value;
    if (intimeDetect(id).length) document.querySelectorAll('[data-intime-with]').forEach(b => b.setAttribute('aria-pressed', !!s.intimeWith?.has(b.dataset.intimeWith))); });
  document.getElementById('intime-'+id)?.addEventListener('change', () => { if (s.intimeWith?.size) renderChar(id); });
  bindIntimeTake(id);
  document.querySelectorAll('[data-intime-with]').forEach(b => b.addEventListener('click', () => {
    const x = b.dataset.intimeWith; s.intimeWith ||= new Set();
    if (s.intimeWith.has(x)) { s.intimeWith.delete(x); intimeOff.add(id + ':' + x); dropNews([intimeKey(id, x)]); }
    else { s.intimeWith.add(x); intimeOff.delete(id + ':' + x); notify(id, x, intimeNewsText(id, x), intimeKey(id, x)); }
    renderChar(id);
  }));
  document.getElementById('dayev-add-'+id)?.addEventListener('click', () => { const v = document.getElementById('dayev-'+id).value.trim(); if (!v) return; (s.dayEvents ||= []).push(v); renderChar(id); });
  document.querySelectorAll('[data-dayev-del]').forEach(b => b.addEventListener('click', () => { s.dayEvents.splice(+b.dataset.dayevDel, 1); renderChar(id); }));
  bindTabs(id); bindDaySections(id); bindMilestones(id);
  document.getElementById('alert-add-'+id)?.addEventListener('click', () => { s.alertEdit = true; renderChar(id); });
  document.getElementById('alert-save-'+id)?.addEventListener('click', () => {
    const v = document.getElementById('alert-text-'+id).value.trim(); if (!v) return;
    alerts[id] = v; s.alertEdit = false; renderChar(id);
  });
  document.getElementById('alert-off-'+id)?.addEventListener('click', () => { delete alerts[id]; renderChar(id); });
  document.querySelectorAll('[data-event]').forEach(cb => cb.addEventListener('change', e => { EVENTS.find(x => x.id === cb.dataset.event).today = e.target.checked; }));
  document.querySelectorAll('[data-event-end]').forEach(b => b.addEventListener('click', () => { EVENTS.find(x => x.id === b.dataset.eventEnd).active = false; renderChar(id); }));
  document.getElementById('ev-add-'+id)?.addEventListener('click', () => { s.eventEdit = true; s.eventGroup = c.groups[0]; renderChar(id); });
  document.getElementById('ev-cancel-'+id)?.addEventListener('click', () => { s.eventEdit = false; renderChar(id); });
  document.getElementById('ev-group-'+id)?.addEventListener('change', e => {
    const label = document.getElementById('ev-label-'+id).value; s.eventGroup = e.target.value; renderChar(id);
    document.getElementById('ev-label-'+id).value = label;
  });
  document.getElementById('ev-create-'+id)?.addEventListener('click', () => {
    const label = document.getElementById('ev-label-'+id).value.trim(); if (!label) return;
    const except = [...document.querySelectorAll('[data-ev-except]')].filter(x => x.checked).map(x => x.dataset.evExcept);
    EVENTS.push({ id:'ev-' + Date.now(), label, group: s.eventGroup || c.groups[0], except, active:true, today:true });
    s.eventEdit = false; renderChar(id);
  });
  // Mode voyage : partagé entre la section Lieux et l'activité « Voyage ».
  const setTrip = on => {
    if (on && !s.trip) {
      s.trip = { from:{ region: s.region || homeRegion(id), places: new Set(s.places) }, to:{ region:null, places: new Set() }, modes: new Set() };
    } else if (!on && s.trip) {
      s.trip = null;
    }
    renderChar(id);
  };
  document.querySelectorAll('[data-addregion]').forEach(b => b.addEventListener('click', () => {
    const r = b.dataset.addregion;
    c.regions = REGION_ORDER.filter(x => x === r || c.regions.includes(x));   // garde l'ordre habituel
    (c.added ||= new Set()).add(r);
    s.region = r; s.places = new Set(); renderChar(id);
  }));
  document.getElementById('rmregion-'+id)?.addEventListener('click', () => {
    const r = s.region;
    c.regions = c.regions.filter(x => x !== r); c.added.delete(r);
    s.region = null; s.places = new Set(); renderChar(id);
  });
  document.querySelectorAll('[data-mode]').forEach(cb => cb.addEventListener('change', e => {
    const m = cb.dataset.mode; (s.trip.modes ||= new Set()); e.target.checked ? s.trip.modes.add(m) : s.trip.modes.delete(m);
  }));
  document.getElementById('trip-'+id)?.addEventListener('change', e => setTrip(e.target.checked));
  const setDur = () => { const h = Math.max(0, +document.getElementById('trip-h-'+id).value || 0), m = Math.max(0, Math.min(59, +document.getElementById('trip-m-'+id).value || 0)); s.trip.minutes = h * 60 + m; };
  document.getElementById('trip-h-'+id)?.addEventListener('input', setDur);
  document.getElementById('trip-m-'+id)?.addEventListener('input', setDur);
  document.getElementById('trip-reason-'+id)?.addEventListener('input', e => { s.trip.reason = e.target.value.trim(); });
  const setLegRegion = (leg, r) => { const L = s.trip[leg]; L.region = r || null; L.zone = null; L.places = new Set(); renderChar(id); };
  document.getElementById('tripfrom-'+id)?.addEventListener('change', e => setLegRegion('from', e.target.value));
  document.getElementById('tripto-'+id)?.addEventListener('change', e => setLegRegion('to', e.target.value));
  document.querySelectorAll('[data-region]').forEach(b => b.addEventListener('click', () => {
    const r = b.dataset.region, leg = b.dataset.leg;
    if (leg) return setLegRegion(leg, s.trip[leg].region === r ? null : r);
    s.region = s.region === r ? null : r; s.zone = null;
    s.places = new Set([...s.places].filter(pl => PLACE_REGION[pl] === s.region && !ZONE_OF[pl]));
    renderChar(id);
  }));
  document.querySelectorAll('[data-zone]').forEach(b => b.addEventListener('click', () => {
    const T = b.dataset.leg ? s.trip[b.dataset.leg] : s, z = b.dataset.zone;
    T.zone = T.zone === z ? null : z;
    // Eorzea : les lieux déjà cochés dans les autres zones restent ; ailleurs, une seule zone par jour.
    if (!(T === s && MULTI_ZONE.includes(T.region))) T.places = new Set([...T.places].filter(pl => ZONE_OF[pl] === T.zone));
    renderChar(id);
  }));
  document.querySelectorAll('[data-place]').forEach(b => b.addEventListener('click', () => {
    const pl = b.dataset.place, set = b.dataset.leg ? s.trip[b.dataset.leg].places : s.places;
    set.has(pl) ? set.delete(pl) : set.add(pl); renderChar(id);
  }));
  document.getElementById('return-'+id)?.addEventListener('change', e => { state[id].returnHour = e.target.value === '' ? null : +e.target.value; renderChar(id); });
  document.getElementById('call-partner-'+id)?.addEventListener('change', e => {
    state[id].callPartner = e.target.checked;
    if (e.target.checked) { const k = 'call:' + keyOf(rpDay) + ':' + id; pushNews(CLIENT_PARTNER[id], pickLine(CALL_LINES, k)(nameOf(id), nameOf(CLIENT_PARTNER[id])), k, id); }
    else dropNews(['call:' + keyOf(rpDay) + ':' + id]);
  });
  const djReset = () => { if (!s.setLate) { const p = DJ.partner; setDoor(p, null); dropNews(['rale:' + keyOf(rpDay)]); state[p].wait = null; } };
  document.getElementById('dj-set-'+id)?.addEventListener('change', e => { s.set = e.target.checked; if (!s.set) s.setLate = false; djReset(); renderChar(id); });
  document.getElementById('dj-late-'+id)?.addEventListener('change', e => { s.setLate = e.target.checked; s.lateAt = Date.now(); djReset(); renderChar(id); });
  document.querySelectorAll('[data-wait]').forEach(r => r.addEventListener('change', () => {
    const k = 'rale:' + keyOf(rpDay); setDoor(id, null); s.wait = r.dataset.wait;
    if (s.wait === 'rale') pushNews(DJ.dj, pickLine(RALE_LINES, k)(nameOf(id), nameOf(DJ.dj)), k, id); else dropNews([k]);
    renderChar(id); }));
  document.querySelectorAll('[data-contract]').forEach(i => i.addEventListener('change', () => {
    const f = i.dataset.contract, v = i.value.trim(), k = CONTRACTS[id] ||= { start: isoDay(rpDay) };
    if (f === 'days') k.days = v ? Math.max(1, Math.min(60, Math.round(+v))) : null;
    else if (f === 'start') k.start = v && v <= isoDay(rpDay) ? v : isoDay(rpDay);
    else k[f] = v;
    if (!activeContract(id)) k.days = dayIndex(k);   // un début trop ancien prolonge la durée jusqu'à aujourd'hui
    renderChar(id); }));
  document.getElementById('contract-end-'+id)?.addEventListener('click', () => { CONTRACTS[id].days = dayIndex(CONTRACTS[id]); renderChar(id); });
  document.querySelectorAll('[data-redraw]').forEach(b => b.addEventListener('click', () => { const l = b.dataset.redraw; (s.details ||= {})[l] = drawFor(l, s.details[l]); if (l === JUNK_ACT && JUNK_DUO.includes(id)) setJunk(s.details[l]); renderChar(id); }));
  document.querySelectorAll('[data-detail]').forEach(i => i.addEventListener('change', () => { (s.details ||= {})[i.dataset.detail] = i.value.trim(); renderChar(id); }));
  document.querySelectorAll('[data-door]').forEach(r => r.addEventListener('change', () => { setDoor(id, r.dataset.door); renderChar(id); }));
  document.getElementById('jais-'+id)?.addEventListener('change', e => { state[id].jais = e.target.checked; renderChar(id); });
  document.getElementById('hot-'+id)?.addEventListener('change', e => { setNight(id, e.target.checked); if (!e.target.checked && s.nightNotes) delete s.nightNotes['Nuit chaude']; if (e.target.checked && calmBy[id]) setCalm(id, false); renderChar(id); });
  document.querySelectorAll('[data-next-night]').forEach(b => b.addEventListener('change', () => {
    const x = b.dataset.nextNight;
    if (x === 'Nuit calme') { setCalm(id, !(calmBy[id] || s.nightStates.has(x))); return renderChar(id); }
    if (s.nightStates.has(x)) { s.nightStates.delete(x); if (s.nightNotes) delete s.nightNotes[x]; }
    else { NIGHT_EXCL.filter(g => g.includes(x)).flat().forEach(y => s.nightStates.delete(y)); s.nightStates.add(x); }
    renderChar(id);
  }));
  // Nuit précédente : enregistrée sur la journée d'hier (même nuit)
  const prevStates = () => new Set(prevNight(id).states);
  document.querySelectorAll('[data-night-note][data-night-scope="next"]').forEach(i => i.addEventListener('input', () => { (s.nightNotes ||= {})[i.dataset.nightNote] = i.value.trim(); }));
  document.querySelectorAll('[data-night-note][data-night-scope="prev"]').forEach(i => i.addEventListener('change', () => {
    s.prevEdit = true; setPrev(id, { nightNotes: { ...prevNight(id).notes, [i.dataset.nightNote]: i.value.trim() } }); }));
  document.getElementById('prev-edit-'+id)?.addEventListener('click', () => { s.prevEdit = true; renderChar(id); });
  document.getElementById('prev-done-'+id)?.addEventListener('click', () => { s.prevEdit = false; renderChar(id); });
  document.getElementById('prev-hot-'+id)?.addEventListener('change', e => {
    const st = prevStates(); if (e.target.checked) st.delete('Nuit calme');
    s.prevEdit = true; setPrev(id, { night: { hot: e.target.checked, with: e.target.checked ? (partnerOf(id) || null) : null }, nightStates: [...st] }); renderChar(id);
  });
  document.getElementById('prev-with-'+id)?.addEventListener('change', e => { setPrev(id, { night: { hot: true, with: e.target.value || null } }); renderChar(id); });
  document.querySelectorAll('[data-prev-night]').forEach(b => b.addEventListener('change', () => {
    const x = b.dataset.prevNight, st = prevStates(), patch = {};
    if (st.has(x)) { st.delete(x); const nn = { ...prevNight(id).notes }; if (nn[x]) { delete nn[x]; patch.nightNotes = nn; } if (x === 'Nuit calme') patch.calmWith = null; }
    else { NIGHT_EXCL.filter(g => g.includes(x)).flat().forEach(y => st.delete(y)); st.add(x); if (x === 'Nuit calme') { patch.calmWith = partnerOf(id) || null; if (prevEntry(id)?.night?.hot) patch.night = { hot: false, with: null }; } }
    s.prevEdit = true; setPrev(id, { ...patch, nightStates: [...st] }); renderChar(id);
  }));
  document.querySelectorAll('[data-workday]').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.workday, w = WORKDAYS[id]; w.has(d) ? w.delete(d) : w.add(d); renderChar(id); }));
  document.querySelectorAll('[data-with]').forEach(b => b.addEventListener('click', () => { setNight(id, true, b.dataset.with); renderChar(id); }));
  // Manifestation cochée sur la fiche d'Hokkyoku : nouvelle pour Unegen (partira à la validation, comme les autres).
  document.getElementById('nef-on')?.addEventListener('change', e => {
    nefaste.on = e.target.checked; const k = 'nef:' + keyOf(rpDay);
    if (e.target.checked) { nefaste.inj = true; notify(NEF.host, NEF.partner, `Manifestation chez ${nameOf(NEF.host)} cette nuit : l'esprit s'est réveillé.`, k); }
    else dropNews([k]);
    renderChar(id); });
  const nefToggle = (list, x) => { const i = list.indexOf(x); i >= 0 ? list.splice(i, 1) : list.push(x); renderChar(id); };
  document.querySelectorAll('[data-nef-ctx]').forEach(b => b.addEventListener('change', () => nefToggle(nefaste.ctx, b.dataset.nefCtx)));
  document.querySelectorAll('[data-nef-host]').forEach(b => b.addEventListener('change', () => nefToggle(nefaste.host, b.dataset.nefHost)));
  document.querySelectorAll('[data-nef-inj]').forEach(b => b.addEventListener('change', e => { nefaste.inj = e.target.checked; renderChar(id); }));
  // Manifestation de la nuit précédente (fiche d'Hokkyoku, nuit d'hier avec Unegen)
  const nefPrevEdit = f => { const m = nefPrevOf(); f(m); s.prevEdit = true; setNefPrev(m); renderChar(id); };
  const nefPrevToggle = (key, x) => nefPrevEdit(m => { const i = m[key].indexOf(x); i >= 0 ? m[key].splice(i, 1) : m[key].push(x); });
  document.getElementById('nefp-on')?.addEventListener('change', e => nefPrevEdit(m => { m.on = e.target.checked; if (m.on && !m.ctx.length && !m.host.length) m.inj = true; }));
  document.querySelectorAll('[data-nefp-ctx]').forEach(b => b.addEventListener('change', () => nefPrevToggle('ctx', b.dataset.nefpCtx)));
  document.querySelectorAll('[data-nefp-host]').forEach(b => b.addEventListener('change', () => nefPrevToggle('host', b.dataset.nefpHost)));
  document.querySelectorAll('[data-nefp-inj]').forEach(b => b.addEventListener('change', e => { if (id !== NEF.partner) return;
    const m = { ...nefPrevOf(), inj: e.target.checked }; s.prevEdit = true; setPrev(NEF.partner, { nefInj: m.inj, nefaste: nefTextOf(m) || null }); renderChar(id); }));
  const pickCalm = (scope, w) => {
    if (scope === 'next') setCalm(id, true, w);
    else { s.prevEdit = true; setPrev(id, { calmWith: w || null }); }
    renderChar(id);
  };
  document.querySelectorAll('[data-calm-with]').forEach(b => b.addEventListener('click', () => pickCalm(b.dataset.calmScope, b.dataset.calmWith)));
  document.querySelectorAll('[data-calm-select]').forEach(sel => sel.addEventListener('change', () => { if (sel.value) pickCalm(sel.dataset.calmSelect, sel.value); }));
  // Ajout d'un amant : bouton « Ajouter » ou touche Entrée du clavier (téléphone compris).
  const addLover = (raw, alsoTonight) => {
    const v = (raw || '').trim(); if (!v) return;
    const who = charByName(v) || v;
    if (who !== id && !loversOf(id).includes(who) && who !== partnerOf(id)) loversOf(id).push(who);
    if (isChar(who) && who !== partnerOf(id) && !loversOf(who).includes(id)) loversOf(who).push(id);   // réciproque
    if (alsoTonight) setNight(id, true, who);
    state[id].loversOpen = true; state[id].loverMsg = `${whoLabel(who)} ajouté${isChar(who) && isFem(who) ? 'e' : ''}${alsoTonight ? ' et choisi' + (isChar(who) && isFem(who) ? 'e' : '') + ' pour cette nuit' : ''}.`;
    renderChar(id);
  };
  const onEnter = (el, fn) => el?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); fn(); } });
  const loverEl = document.getElementById('lover-new-'+id);
  document.getElementById('lover-add-'+id)?.addEventListener('click', () => addLover(loverEl.value, false));
  onEnter(loverEl, () => addLover(loverEl.value, false));
  document.querySelector('.lovers')?.addEventListener('toggle', e => { state[id].loversOpen = e.target.open; });
  document.querySelectorAll('[data-lover-del]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.loverDel; LOVERS[id] = loversOf(id).filter(x => x !== l);
    if (isChar(l)) LOVERS[l] = loversOf(l).filter(x => x !== id);
    state[id].loversOpen = true; renderChar(id);
  }));
  document.getElementById('violet-'+id)?.addEventListener('change', e => { s.violet = e.target.checked; renderChar(id); });
  document.getElementById('rp-'+id)?.addEventListener('change', e => { setRp(id, e.target.checked, partnerOf(id)); renderNav(); renderChar(id); });
  document.getElementById('rp-with-'+id)?.addEventListener('change', e => { setRp(id, true, e.target.value); renderNav(); renderChar(id); });
  document.getElementById('shell-'+id)?.addEventListener('change', e => { s.shell = e.target.checked; renderChar(id); });
  document.getElementById('film-'+id)?.addEventListener('change', e => { filmed[filmKey(id)] = e.target.checked; filmNotify(id); renderChar(id); });
  document.getElementById('protect-'+id)?.addEventListener('change', e => setProtect(id, e.target.checked));
  document.getElementById('protect-pnj-'+id)?.addEventListener('change', e => { lastProtect['pnj:' + id + ':' + nightOf(id).with] = e.target.checked; if (e.target.checked) dropNews(pairKeys(id, nightOf(id).with).slice(1)); checkRisk(id); });
  document.getElementById('addplace-'+id)?.addEventListener('click', () => {
    const v = document.getElementById('place-'+id).value.trim(); if (!v || !s.region) return;
    PLACE_REGION[v] ||= s.region; if (s.zone) ZONE_OF[v] ||= s.zone;
    if (!c.places.includes(v)) { c.places.push(v); (c.customPlaces ||= []).push({ name: v, region: s.region, zone: s.zone || null }); }
    s.places.add(v); renderChar(id);
  });
  document.getElementById('wx-'+id)?.addEventListener('change', e => { weatherOn[HOME_OF[id]] = e.target.checked; renderChar(id); });
  document.querySelectorAll('[data-hunt-mode]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.huntMode; s.huntSet ||= {};
    if (b.dataset.v === 'draw') delete s.huntSet[l];
    else if (!Array.isArray(s.huntSet[l])) s.huntSet[l] = (huntFor(id, l)?.catches || []).map(x => ({ ...x }));   // part du tirage, à modifier
    renderChar(id);
  }));
  document.querySelectorAll('[data-hunt-add]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.huntAdd, row = b.closest('.special-row');
    const name = row.querySelector('[data-hunt-name]').value.trim(), qty = Math.max(1, +row.querySelector('[data-hunt-qty]').value || 1); if (!name) return;
    const list = (s.huntSet ||= {})[l] ||= [], same = list.find(x => x.name.toLowerCase() === name.toLowerCase());
    same ? same.qty += qty : list.push({ name, qty }); renderChar(id);
  }));
  document.querySelectorAll('[data-hunt-del]').forEach(b => b.addEventListener('click', () => { s.huntSet[b.dataset.huntDel].splice(+b.dataset.i, 1); renderChar(id); }));
  document.querySelectorAll('[data-act]').forEach(cb => cb.addEventListener('change', e => {
    const l = e.target.dataset.act;
    if (l === 'Voyage') return setTrip(e.target.checked);
    if (l === CONTRACT_ACT) { s.contractOff = !e.target.checked;
      if (e.target.checked && !activeContract(id)) CONTRACTS[id] = { start: isoDay(rpDay) };
      if (!e.target.checked && CONTRACTS[id]?.start === isoDay(rpDay)) delete CONTRACTS[id]; }   // contrat créé par erreur aujourd'hui
    if (e.target.checked) { s.checked.add(l); if (!s.slots[l] && guessSlot(l)) s.slots[l] = [...guessSlot(l)]; if (RANDOM_ACTS[l] && !s.details?.[l]) (s.details ||= {})[l] = l === JUNK_ACT && JUNK_DUO.includes(id) && junkShared.dish || drawFor(l); }
    else { s.checked.delete(l); ilohProjUncheck(id, l); delete s.slots[l]; clearWith(id, l); clearPrivWith(id, l); if (RANDOM_ACTS[l] && s.details) delete s.details[l]; if (s.huntSet) delete s.huntSet[l]; s.hideIloh?.delete(l); s.hideS9?.delete(l); }
    if (l === JUNK_ACT && JUNK_DUO.includes(id)) setJunk(e.target.checked ? s.details[l] : null);
    renderChar(id);
  }));
  document.querySelectorAll('[data-priv-with]').forEach(b => b.addEventListener('click', () => {
    setPrivWith(id, b.dataset.privAct, b.dataset.privWith, b.getAttribute('aria-pressed') !== 'true'); renderChar(id); }));
  document.querySelectorAll('[data-priv-other]').forEach(b => b.addEventListener('click', () => {
    const k = id + ':' + b.dataset.privOther; privOtherOpen.has(k) ? privOtherOpen.delete(k) : privOtherOpen.add(k); renderChar(id);
    document.querySelector(`[data-priv-name="${CSS.escape(b.dataset.privOther)}"]`)?.focus(); }));
  const privAdd = l => { const inp = document.querySelector(`[data-priv-name="${CSS.escape(l)}"]`), v = inp?.value.trim(); if (!v) return;
    const w = charByName(v) || v; if (w === id) return;
    (privExtra[id + ':' + l] ||= new Set()).add(w); setPrivWith(id, l, w, true); privOtherOpen.delete(id + ':' + l); renderChar(id); };
  document.querySelectorAll('[data-priv-add]').forEach(b => b.addEventListener('click', () => privAdd(b.dataset.privAdd)));
  document.querySelectorAll('[data-priv-name]').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); privAdd(i.dataset.privName); } }));
  document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', () => {
    setWith(id, b.dataset.shareAct, b.dataset.share, b.getAttribute('aria-pressed') !== 'true'); renderChar(id);
  }));
  document.querySelectorAll('details[data-with-fold]').forEach(d => d.addEventListener('toggle', () => { const k = id + ':' + d.dataset.withFold; d.open ? withOpen.add(k) : withOpen.delete(k); }));
  document.querySelectorAll('[data-join-from]').forEach(b => b.addEventListener('click', () => { joinAct(id, b.dataset.joinFrom, b.dataset.joinAct); renderChar(id); }));
  document.querySelectorAll('[data-slot]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.for;
    const cur = new Set(s.slots[l] || []), id2 = b.dataset.slot;
    cur.has(id2) ? cur.delete(id2) : cur.add(id2);
    s.slots[l] = SLOTS.map(x => x.id).filter(x => cur.has(x));
    if (s.slots[l].length) lastSlot[l] = s.slots[l]; else delete s.slots[l];
    renderChar(id);
  }));
  document.getElementById('manage-acts-'+id)?.addEventListener('click', () => { s.manageActs = !s.manageActs; s.renaming = null; renderChar(id); });
  document.querySelectorAll('details[data-night-fold]').forEach(d => d.addEventListener('toggle', () => setNightOpen(d.dataset.nightFold, d.open)));
  document.querySelectorAll('details[data-fold]').forEach(d => d.addEventListener('toggle', () => setFolded(id, d.dataset.fold, !d.open)));
  document.querySelectorAll('[data-fold-all]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('details[data-fold]').forEach(d => { setFolded(id, d.dataset.fold, b.dataset.foldAll === '1'); d.open = b.dataset.foldAll !== '1'; });
  }));
  document.querySelectorAll('[data-act-cat]').forEach(sel => sel.addEventListener('change', () => { moveAct(c, sel.dataset.actCat, sel.value); renderChar(id); }));
  document.querySelectorAll('[data-rename]').forEach(b => b.addEventListener('click', () => { s.renaming = b.dataset.rename; renderChar(id); document.getElementById('rename-'+id)?.focus(); }));
  document.querySelectorAll('[data-rename-cancel]').forEach(b => b.addEventListener('click', () => { s.renaming = null; renderChar(id); }));
  const renameOk = k => {
    const v = document.getElementById('rename-'+id).value.trim(); if (!v) return;
    if (catsOf(c).some(x => x !== k && catLabel(c, x).toLowerCase() === v.toLowerCase())) return;
    renameCat(c, k, v); s.renaming = null; renderChar(id);
  };
  document.querySelectorAll('[data-rename-ok]').forEach(b => b.addEventListener('click', () => renameOk(b.dataset.renameOk)));
  document.getElementById('rename-'+id)?.addEventListener('keydown', e => { if (e.key === 'Enter') renameOk(s.renaming); });
  document.querySelectorAll('[data-cat-del]').forEach(b => b.addEventListener('click', () => { c.customCats = (c.customCats || []).filter(x => x.key !== b.dataset.catDel); renderChar(id); }));
  document.getElementById('newcat-add-'+id)?.addEventListener('click', () => {
    const v = document.getElementById('newcat-'+id).value.trim(); if (!v) return;
    if (catsOf(c).some(k => catLabel(c, k).toLowerCase() === v.toLowerCase())) return;
    (c.customCats ||= []).push({ key: 'cat-' + Date.now().toString(36), label: v }); renderChar(id);
  });
  document.querySelectorAll('[data-act-remove]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.actRemove; s.actDel = null;
    // Définitif : retirée de la liste (et des activités ajoutées) ; masquée pour de bon si elle vient de la fiche de base.
    c.removedActs.add(l); pullAct(c, l); c.addedActs = (c.addedActs || []).filter(x => x !== l); if (c.actCat) delete c.actCat[l];
    s.checked.delete(l); delete s.slots[l]; renderChar(id); }));
  document.querySelectorAll('[data-special-remove]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.specialRemove; s.actDel = null; s.specials = s.specials.filter(x => x !== l); s.checked.delete(l); delete s.slots[l]; renderChar(id); }));
  document.querySelectorAll('[data-act-del]').forEach(b => b.addEventListener('click', () => { s.actDel = b.dataset.actDel; renderChar(id); }));
  // Iloh Khurdan ou S9 Interact' : masquer une activité ce jour-là, ou toujours
  document.querySelectorAll('[data-iloh-hide]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.ilohHide, k = hideKeyOf(id); s[k] ||= new Set(); s[k].has(l) ? s[k].delete(l) : s[k].add(l); renderChar(id); }));
  document.querySelectorAll('[data-iloh-always]').forEach(b => b.addEventListener('click', () => {
    const l = b.dataset.ilohAlways, set = alwaysOf(id)[id] ||= new Set(); set.has(l) ? set.delete(l) : set.add(l); renderChar(id); }));
  document.querySelectorAll('[data-priv]').forEach(b => b.addEventListener('click', () => {
    setPrivAct(b.dataset.priv, b.getAttribute('aria-pressed') !== 'true'); renderChar(id); }));
  // « Activité intime » cochée d'office selon les mots tapés, tant que le joueur n'a pas touché la case.
  const privBox = document.getElementById('priv-'+id);
  privBox.addEventListener('change', () => { privBox.dataset.touched = '1'; });
  document.getElementById('special-'+id).addEventListener('input', e => { if (!privBox.dataset.touched) privBox.checked = looksIntime(e.target.value); });
  document.getElementById('add-'+id).addEventListener('click', () => {
    const inp = document.getElementById('special-'+id), v = inp.value.trim(); if (!v) return;
    if (privBox.checked) setPrivAct(v, true);
    if (document.getElementById('keep-'+id).checked) { c.removedActs?.delete(v); (c.acts.quotidien ||= []).push(v); (c.addedActs ||= []).push(v); }
    else s.specials.push(v);
    s.checked.add(v); renderChar(id);
  });
  document.getElementById('done-'+id).addEventListener('click', () => { s.done = true; s.doneAt ??= Date.now(); huntFreeze(id); renderNav(); renderChar(id); window.RP_SYNC?.saveNow(); window.RP_DISCORD?.send(id); });
}

function go(id) { resetSpacer(); lastPage = null; current = id; renderNav(); id === 'home' ? renderHome() : renderChar(id); window.scrollTo({ top:0 }); if (ilohRepostIds.has(id)) ilohRepost(id); }
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-wrap-open]'); if (!b) return;
  const id = b.dataset.wrapOpen; Object.assign(state[id], { view: 'history', wrap: true });
  b.disabled = true;
  if (window.RP_SYNC) { await RP_SYNC.loadYear(wrapYear()); Object.keys(hotDuoCache).forEach(k => delete hotDuoCache[k]); }
  go(id);
});
document.addEventListener('click', e => { if (e.target.closest('#signout')) window.RP_SYNC?.signOut(); });
document.addEventListener('click', e => {
  const sm = e.target.closest('.news-day summary'); if (sm) { newsDayOpen = !sm.parentElement.open; return; }
  if (e.target.closest('#news-read')) { myNews().forEach(n => n.read = true); go(current); return; }
  const b = e.target.closest('.news [data-go]'); if (b) myNews().filter(n => n.charId === b.dataset.go).forEach(n => n.read = true);
});
document.querySelectorAll('.nav-filter button').forEach(b => b.addEventListener('click', () => {
  const row = b.dataset.f ? '[data-f]' : '[data-g]';
  if (b.dataset.f) filter = b.dataset.f; else groupFilter = b.dataset.g;
  document.querySelectorAll('.nav-filter button' + row).forEach(x => x.setAttribute('aria-pressed', x === b));
  if (current !== 'home' && !C.some(c => c.id === current && shown(c))) current = 'home';
  go(current);
}));
initPlaces();

// ---------- Persistance : ce que sync.js lit et enregistre dans Firestore ----------
// Journée d'un personnage (champs enregistrés ; le reste de state[id] ne sert qu'à l'affichage).
const ENTRY_KEYS = ['withFrom', 'mood', 'checked', 'specials', 'slots', 'places', 'region', 'zone', 'trip', 'done', 'doneAt', 'phys', 'physNote',
  'details', 'mental', 'stateNotes', 'nightStates', 'nightNote', 'nightNotes', 'intime', 'intimeWith', 'huntSet', 'faits', 'dayEvents', 'infos', 'violet', 'jais', 'set', 'setLate', 'lateAt', 'wait', 'door', 'callPartner', 'returnHour', 'contractOff', 'discordMsg', 'hideIloh', 'hideS9', 'withActs', 'privWith', 'reopens', 'ilohOps', 'joinedOf', 'huntCrew', 'huntRes'];
const freshEntry = () => ({ mood:'', checked:new Set(), specials:[], slots:{}, places:new Set(), done:false, phys:new Set(), mental:new Set(), stateNotes:{}, nightStates:new Set() });
// Firestore ne connaît ni les Set ni les Date : on les encode.
const enc = v => v instanceof Set ? { $set: [...v].map(enc) } : v instanceof Date ? { $date: v.toISOString() }
  : Array.isArray(v) ? v.map(enc)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, enc(x)]))
  : v === undefined ? null : v;
const dec = v => Array.isArray(v) ? v.map(dec)
  : v && typeof v === 'object' ? (Array.isArray(v.$set) ? new Set(v.$set.map(dec)) : typeof v.$date === 'string' ? new Date(v.$date)
    : typeof v.toDate === 'function' ? v.toDate() : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)])))
  : v;
const replaceObj = (target, src) => { Object.keys(target).forEach(k => delete target[k]); Object.assign(target, src || {}); };
const replaceArr = (target, src) => { target.length = 0; (src || []).forEach(x => target.push(x)); };
const owns = id => C.find(c => c.id === id)?.player === me;
// Activités et lieux privés : jamais copiés dans l'encart public « Aujourd'hui » des fiches.
// Activités intimes : les prévues (« Sexe avec … », Moonstone) et celles marquées « intime » à la création (PRIV_ACTS, partagé).
// Jamais recopiées dans Iloh Khurdan ni S9 Interact', sans « Avec d'autres personnages ? ».
const PRIV_ACTS = new Set();
const isPrivateAct = a => /^Sexe avec /.test(a) || a === 'Plaisir en solo sur Moonstone' || PRIV_ACTS.has(a);

const entryOf = id => {
  const s = state[id], o = {};
  ENTRY_KEYS.forEach(k => { if (s[k] !== undefined) o[k] = s[k]; });
  const n = nightOf(id);
  o.night = { hot: !!n.hot, with: n.hot ? (n.with || null) : null };   // pour l'historique
  if (FILM_PAIR.includes(id)) { o.film = isFilmed(id); o.filmLivreur = o.film && withDelivery(id); }
  o.rp = rpPlayed[id] || null;
  o.calmWith = calmBy[id]?.with || null;
  if (id === NEF.host || id === NEF.partner) o.nefaste = nefText() || null;   // présence néfaste (texte, pour l'historique)                              // nuit calme : avec qui                                        // journée jouée en RP (et avec qui)                  // vidéo publiée (wrap d'Echo et Prism)
  // Nouvelles en attente de la validation : gardées avec la fiche, pour qu'un rechargement de l'appli avant
  // « J'ai terminé » ne les perde pas (elles ne vivaient qu'en mémoire jusque-là).
  const pend = NEWS.filter(x => x.src === id && !x.sent && !newsReady(x));
  if (pend.length) o.pendingNews = pend.map(x => ({ to: x.to, text: x.text, charId: x.charId, key: x.key, at: x.at || null }));
  return enc(o);
};
const isEmptyVal = v => v === '' || v === false || v === null || v === undefined || (Array.isArray(v) && !v.length)
  || (v && typeof v === 'object' && (Array.isArray(v.$set) ? !v.$set.length : !Object.keys(v).length));
const meaningful = e => !!e && (e.night?.hot || Object.entries(e).some(([k, v]) => k !== 'night' && !isEmptyVal(v)));
const applyEntry = (id, e) => {
  const s = state[id];
  ENTRY_KEYS.forEach(k => delete s[k]);
  const d = dec(e || {}); delete d.night; delete d.film; delete d.filmLivreur; delete d.rp; delete d.calmWith; delete d.nefaste;
  const pend = d.pendingNews; delete d.pendingNews;
  if (owns(id)) {
    // La fiche reçue fait foi (autre appareil du même joueur) : une nouvelle en attente qu'elle n'a plus a été retirée là-bas.
    const keep = new Set((pend || []).map(n => n?.key));
    for (let i = NEWS.length - 1; i >= 0; i--) { const x = NEWS[i]; if (x.src === id && !x.sent && !keep.has(x.key)) NEWS.splice(i, 1); }
    (pend || []).forEach(n => { if (n?.key && !NEWS.some(x => x.key === n.key)) NEWS.unshift({ ...n, at: n.at || Date.now(), read: false, src: id }); });
  }
  Object.assign(s, freshEntry(), d);
  // Anciennes fiches : le moral était rangé avec l'état physique.
  MORAL.forEach(m => { if (s.phys?.has?.(m)) { s.phys.delete(m); s.mental.add(m); } });
};
const charDocOf = c => enc({ addedActs: c.addedActs || [], removedActs: [...(c.removedActs || [])],
  addedRegions: [...(c.added || [])], customPlaces: c.customPlaces || [], customCats: c.customCats || [], actCat: c.actCat || {}, catNames: c.catNames || {} });
const applyChar = (c, d) => {
  if (!d) return;
  (d.addedActs || []).forEach(a => { if (!allActs(c).includes(a)) (c.acts.quotidien ||= []).push(a); });
  c.addedActs = [...(d.addedActs || [])];
  c.removedActs = new Set(d.removedActs || []);
  (d.addedRegions || []).forEach(r => { if (REGIONS[r] && !c.regions.includes(r)) { c.regions = REGION_ORDER.filter(x => x === r || c.regions.includes(x)); (c.added ||= new Set()).add(r); } });
  c.customPlaces = [...(d.customPlaces || [])];
  c.customPlaces.forEach(p => { PLACE_REGION[p.name] ||= p.region; if (p.zone) ZONE_OF[p.name] ||= p.zone; if (!c.places.includes(p.name)) c.places.push(p.name); });
  c.customCats = [...(d.customCats || [])]; c.actCat = { ...(d.actCat || {}) }; c.catNames = { ...(d.catNames || {}) }; applyActLayout(c);
};
const globalOf = () => enc({ lovers: LOVERS, protect: lastProtect, alerts, events: EVENTS, arcs: ARCS, arcSeq,
  milestones: MILESTONES, contracts: CONTRACTS, workdays: WORKDAYS, hideIloh: ILOH_HIDE_ALWAYS, hideS9: S9_HIDE_ALWAYS, privActs: PRIV_ACTS });
const applyGlobal = g => {
  const d = dec(g || {});
  if ('lovers' in d) replaceObj(LOVERS, d.lovers);
  if ('protect' in d) replaceObj(lastProtect, d.protect);
  if ('alerts' in d) replaceObj(alerts, d.alerts);
  if ('events' in d) replaceArr(EVENTS, d.events);
  if ('arcs' in d) replaceObj(ARCS, d.arcs);
  if ('arcSeq' in d) arcSeq = Math.max(arcSeq, d.arcSeq || 1);
  if ('milestones' in d) replaceObj(MILESTONES, d.milestones);
  if ('contracts' in d) replaceObj(CONTRACTS, d.contracts);
  if ('workdays' in d) { replaceObj(WORKDAYS, d.workdays); WORKDAYS.khopses ||= new Set(); }
  if ('hideIloh' in d) replaceObj(ILOH_HIDE_ALWAYS, d.hideIloh);
  if ('hideS9' in d) replaceObj(S9_HIDE_ALWAYS, d.hideS9);
  if ('privActs' in d) { PRIV_ACTS.clear(); [...(d.privActs || [])].forEach(a => typeof a === 'string' && PRIV_ACTS.add(a)); }
};
const dayOf = () => enc({ nights: nightsBy, calm: calmBy, nefaste, filmed, weather: weatherOn, rp: rpPlayed, junk: junkShared.dish,
  protect: Object.fromEntries(C.map(c => [c.id, !!state[c.id].protect])),
  shell: Object.fromEntries(C.map(c => [c.id, !!state[c.id].shell])) });
// Heure de création d'une nouvelle venue de Firestore (horodatage serveur, ou texte ISO dans les tests).
const newsAt = n => n.createdAt?.toMillis?.() ?? (n.createdAt ? Date.parse(n.createdAt) : null);
const applyDay = g => {
  const d = dec(g || {});
  if ('nights' in d) replaceObj(nightsBy, d.nights);
  if ('filmed' in d) replaceObj(filmed, d.filmed);
  if ('rp' in d) replaceObj(rpPlayed, d.rp);
  if ('nefaste' in d) Object.assign(nefaste, { on: false, ctx: [], host: [], inj: true }, d.nefaste);
  if ('calm' in d) { const was = new Set(Object.keys(calmBy)); replaceObj(calmBy, d.calm); C.forEach(c => { if (calmBy[c.id] || was.has(c.id)) syncCalmState(c.id); }); }
  if ('weather' in d) replaceObj(weatherOn, d.weather);
  // Commande d'Echo / Prism reçue de l'autre joueur : on l'enregistre aussi sur la fiche de son propre personnage.
  if ('junk' in d && d.junk !== junkShared.dish) { setJunk(d.junk); setTimeout(() => window.RP_SYNC?.save?.(), 0); }
  if (d.protect) C.forEach(c => { if (c.id in d.protect) state[c.id].protect = !!d.protect[c.id]; });
  if (d.shell) C.forEach(c => { if (c.id in d.shell) state[c.id].shell = !!d.shell[c.id]; });
};
// Encart public « Aujourd'hui » : humeur, activités publiques et lieu, seulement une fois la journée validée.
const todayOf = id => {
  const s = state[id]; if (!s.done) return null;
  const place = [...s.places].find(pl => !PRIVATE_PLACES[pl]) || (s.zone && zoneOf(s)?.label) || (s.region && REGIONS[s.region]?.label) || '';
  return { mood: s.mood || '', activities: [...s.checked].filter(a => !isPrivateAct(a)), place };
};
const dayNum = String(rpDay.getDate());
const curYm = `${rpDay.getFullYear()}-${String(rpDay.getMonth() + 1).padStart(2, '0')}`;
let typingDirty = false;
// Données reçues de l'autre joueur : réaffichage, sauf pendant une saisie de texte (repris quand on quitte le champ).
// Une case à cocher ou un bouton qui garde le focus (Firefox) ne bloque pas le réaffichage.
const isTyping = f => f && document.getElementById('view').contains(f)
  && (f.tagName === 'TEXTAREA' || f.tagName === 'SELECT' || (f.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset|range|color)$/.test(f.type)));
let pointerDown = false;
document.addEventListener('pointerdown', () => { pointerDown = true; }, true);
document.addEventListener('pointerup', () => { pointerDown = false; if (typingDirty) setTimeout(rerender, 0); }, true);
const rerender = () => {
  if (isTyping(document.activeElement)) { typingDirty = true; return; }
  // Jamais entre l'appui et le relâchement : la fiche serait remplacée sous le pointeur et le clic tomberait à côté.
  if (pointerDown) { typingDirty = true; return; }
  typingDirty = false; renderNav(); current === 'home' ? renderHome() : renderChar(current);
};
document.addEventListener('focusout', () => setTimeout(() => { if (typingDirty && !pointerDown) rerender(); }, 0));

window.RP_APP = {
  ids: C.map(c => c.id),
  owned: () => C.filter(c => c.player === me).map(c => c.id),
  setMe: m => { me = m; },
  iso: isoDay(rpDay), ym: curYm, day: dayNum,
  meaningful,
  hydrate: ({ global, day, chars, news }) => {
    applyGlobal(global); applyDay(day);
    C.forEach(c => applyChar(c, chars[c.id]));
    replaceArr(NEWS, (news || []).map(n => ({ to: n.to, text: n.text, charId: n.charId, key: n.key, read: !!n.read, at: newsAt(n) })));
  },
  // data : { '30': entrée, … } d'un document days/{id}/months/{AAAA-MM}
  // Retour d'Iloh Khurdan (iloh/{id}/months/{ym}) ou de S9 Interact' (s9/{id}/months/{ym}) : remplace les jours de ce mois.
  applyIloh: (id, ym, data) => {
    const m = (ILOH_BACK[id] ||= {}), where = destOf(id)?.where;
    Object.keys(m).filter(k => k.startsWith(ym + ':')).forEach(k => delete m[k]);
    Object.entries(data || {}).forEach(([d, x]) => { m[ym + ':' + d] = { ...x, where }; });
  },
  applyShot: (id, img) => { SHOTS[id] = img || null; },
  applyIlohLive: d => { ILOH_LIVE = d; ilohApplyJoins(); },
  applyIlohNames: (d, coll = 'iloh') => coll === 's9' ? setS9Only(d?.chars) : setIlohOnly(d?.chars),
  ilohIds: () => C.filter(c => sendsToIloh(c.id)).map(c => c.id),
  // Collection du retour pour chaque personnage recopié (iloh ou s9), et collections des listes de noms.
  backColl: id => destOf(id)?.coll || 'iloh',
  backColls: () => Object.values(DESTS).map(d => d.coll),
  applyMonth: (id, ym, data, withToday) => {
    const [y, m] = ym.split('-').map(Number);
    const h = HISTORY[id] ||= {};
    Object.entries(data || {}).forEach(([d, e]) => { h[`${y}-${m}-${+d}`] = dec(e); });
    if (withToday && ym === curYm && data?.[dayNum]) applyEntry(id, data[dayNum]);
  },
  applyGlobal, applyDay,
  applyNews: list => {
    list.forEach(n => {
      const x = NEWS.find(o => o.key === n.key);
      if (x) x.read = !!n.read; else NEWS.unshift({ to: n.to, text: n.text, charId: n.charId, key: n.key, read: !!n.read, at: newsAt(n) || Date.now() });
    });
  },
  snapshot: () => {
    const mine = C.filter(c => c.player === me);
    return {
      global: globalOf(), day: dayOf(),
      entries: Object.fromEntries(mine.map(c => [c.id, entryOf(c.id)])),
      chars: Object.fromEntries(mine.map(c => [c.id, charDocOf(c)])),
      today: Object.fromEntries(mine.map(c => [c.id, todayOf(c.id)])),
      news: NEWS.filter(newsReady).map(n => { n.sent = true; return n; }).map(n => ({ to: n.to, text: n.text, charId: n.charId, key: n.key, read: !!n.read })),
    };
  },
  rerender,
  start: () => { if (!openFromLink()) go('home'); },
};

// ---------- Mise à jour de l'appli : un téléphone qui la garde ouverte des jours entiers charge quand même la dernière version ----------
// En revenant sur l'appli (et toutes les 10 min), on relit index.html : si app.js a changé, on recharge
// (au retour sur l'appli, sauf texte en cours de saisie) ou on propose « Mettre à jour » dans un bandeau.
(() => {
  const mine = () => document.querySelector('script[src*="app.js?v="]')?.getAttribute('src');
  let shown = false, last = 0;
  const typing = () => { const a = document.activeElement;
    return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes(a.type))) && !!a.value; };
  const reload = async () => { try { await window.RP_SYNC?.saveNow?.(); } catch {} location.reload(); };
  const check = async wake => {
    if (Date.now() - last < 60e3) return; last = Date.now();
    const cur = mine(); if (!cur) return;
    let html; try { html = await (await fetch('index.html?maj=' + Date.now(), { cache: 'no-store' })).text(); } catch { return; }
    const m = html.match(/src="(app\.js\?v=[^"]+)"/); if (!m || m[1] === cur) return;
    if (wake && !typing()) return reload();
    if (shown) return; shown = true;
    const bar = document.createElement('div'); bar.className = 'update-bar'; bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:fixed;z-index:9999;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:center;padding:.55rem .9rem;border-radius:12px;background:#1b2333;color:#f0e6d6;border:1px solid #c9ae8f;box-shadow:0 6px 18px rgba(0,0,0,.45);font-size:.92rem;text-align:center';
    bar.innerHTML = '<span>Une nouvelle version de l’appli est disponible.</span><button type="button" style="font:inherit;font-weight:600;color:#1b2333;background:#c9ae8f;border:0;border-radius:999px;padding:.35rem .8rem;cursor:pointer">Mettre à jour</button>';
    bar.querySelector('button').addEventListener('click', reload); document.body.appendChild(bar);
  };
  window.RP_UPDATE = { check: w => { last = 0; return check(w); } };   // pour les tests
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(true); });
  addEventListener('pageshow', e => { if (e.persisted) check(true); });
  setInterval(() => check(false), 10 * 60e3);
  setTimeout(() => check(false), 30e3);
})();

// ---------- Discord : un embed par journée validée, avec l'image du récap ----------
// L'adresse du webhook n'est pas dans le code public : elle est rangée dans Firestore (shared/discord),
// lisible seulement par les deux joueurs. Un message par personnage et par jour ; revalider le même jour
// met à jour le message existant au lieu d'en poster un nouveau.
const APP_URL = 'https://nonomisu.github.io/journee-rp/';
const TEXT_GLYPH = { alamhigo:'◆', viggo:'▲', spectre:'✧', kha:'▼' };   // glyphes dessinés : équivalent texte pour Discord
const glyphText = t => TEXT_GLYPH[Object.keys(THEMES).find(k => THEMES[k] === t)] || (String(t.glyph).startsWith('<') ? '◆' : t.glyph);
const discordState = {};   // id → 'sending' | 'sent' | 'error'
const SLOT_ORDER = ['aube', 'matin', 'midi', 'aprem', 'soir', 'nuit'];
const clip = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;

// Embed : le nom du personnage et la date en titre (lien vers la fiche), puis l'image du récap.
// Bande de couleur : rose pour les personnages de Jynette, bleu pour ceux de Nono.
const PLAYER_COLOR = { elle: 0xe38fa8, corentin: 0x4f8fd6 };
const embedFor = id => {
  const c = C.find(x => x.id === id), t = THEMES[c.theme];
  return {
    title: `${glyphText(t)} ${c.name}${c.surname ? ' ' + c.surname : ''} — ${today}`,
    url: `${APP_URL}?fiche=${id}&jour=${isoDay(rpDay)}`,
    color: PLAYER_COLOR[c.player],
    image: { url: 'attachment://recap.png' },
  };
};
// Libellé d'activité avec ses précisions (chasse, contrat, visite…), comme dans le résumé.
const dispLabelOf = (id, l) => {
  const s = state[id];
  if (l === CONTRACT_ACT && activeContract(id)) return l + contractText(activeContract(id));
  if (s.details?.[l] && (DETAIL_ACTS[l] || RANDOM_ACTS[l])) return `${l} : ${s.details[l]}`;
  const h = huntFor(id, l); if (h) return `${l} (${huntText(h)})`;
  return l;
};

const recapBlob = async () => {
  const card = document.querySelector('#view .recap'); if (!card) throw new Error('récap introuvable');
  const h2i = await loadH2I(); await document.fonts.ready;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#111';
  card.classList.add('capturing');
  try { return await h2i.toBlob(card, { pixelRatio: 2, backgroundColor: bg, cacheBust: true }); }
  finally { card.classList.remove('capturing'); }
};

// Un salon par joueur : shared/discord → webhooks.corentin / webhooks.elle (l'ancien « webhook » unique sert de secours).
const hookFor = player => window.RP_DISCORD.webhooks?.[player] || window.RP_DISCORD.webhook || null;
const anyHook = () => !!(window.RP_DISCORD.webhook || Object.values(window.RP_DISCORD.webhooks || {}).some(Boolean));
// Un seul envoi à la fois par fiche : un second appel pendant l'envoi (reprise de vie intime juste après « J'ai terminé »…)
// attend la fin du premier puis met à jour le même message, au lieu d'en poster un deuxième.
const discordBusy = {};
const sendDiscord = id => {
  if (discordBusy[id]) { discordBusy[id].again = true; return discordBusy[id].p; }
  const run = { again: false };
  run.p = (async () => { do { run.again = false; await sendDiscordOnce(id); } while (run.again); delete discordBusy[id]; })();
  discordBusy[id] = run; return run.p;
};
const sendDiscordOnce = async id => {
  const hook = hookFor(C.find(x => x.id === id)?.player);
  if (!hook || !owns(id) || !state[id].done) return;
  discordState[id] = 'sending'; if (current === id) rerender();
  try {
    await new Promise(r => setTimeout(r, 300));          // laisse le récap s'afficher
    const c = C.find(x => x.id === id);
    const blob = await recapBlob();
    const form = new FormData();
    const payload = { username: `${c.name} · Journée RP`, avatar_url: APP_URL + 'icon-512.png', embeds: [embedFor(id)],
      attachments: [{ id: 0, filename: 'recap.png' }] };
    form.append('payload_json', JSON.stringify(payload));
    form.append('files[0]', blob, 'recap.png');
    const prev = state[id].discordMsg;
    let res = prev ? await fetch(`${hook}/messages/${prev}`, { method: 'PATCH', body: form }) : null;
    // Nouveau message seulement si l'ancien a été supprimé (404) : une autre erreur (Discord surchargé, réseau…) ne crée
    // jamais de doublon, la fiche affiche « Réessayer ».
    if (res && !res.ok && res.status !== 404) throw new Error('Discord ' + res.status);
    if (!res || !res.ok) {
      const f2 = new FormData(); f2.append('payload_json', JSON.stringify(payload)); f2.append('files[0]', blob, 'recap.png');
      res = await fetch(`${hook}?wait=true`, { method: 'POST', body: f2 });
    }
    if (!res.ok) throw new Error('Discord ' + res.status);
    const msg = await res.json().catch(() => null);
    if (msg?.id) state[id].discordMsg = msg.id;
    discordState[id] = 'sent';
    (window.RP_SYNC?.saveNow || window.RP_SYNC?.save)?.();   // tout de suite : une appli fermée juste après ne perd pas le n° du message
  } catch (e) { console.error(e); discordState[id] = 'error'; }
  if (current === id) rerender();
};

window.RP_DISCORD = {
  webhook: null,
  webhooks: {},
  send: id => sendDiscord(id),
  status: id => !hookFor(C.find(x => x.id === id)?.player) ? '' : ({
    sending: ' · Envoi sur Discord…',
    sent: ' · Envoyé sur Discord',
    error: ' · Échec de l\'envoi sur Discord <button type="button" class="link" data-discord-retry="' + id + '">Réessayer</button>',
  })[discordState[id]] || (state[id].discordMsg ? ' · Envoyé sur Discord' : ''),
  // Réglage (Nono uniquement) : un webhook par salon — fiches de Nono, fiches de Jynette.
  settingsHtml: () => `<details class="discord-set"><summary>${icon('bell')}Discord ${anyHook() ? '· relié ✓' : '· à relier'}</summary>
    <p class="reserved">Adresse du webhook de chaque salon (Paramètres du salon → Intégrations → Webhooks → Copier l'URL du webhook).</p>
    ${[['corentin', 'Salon des fiches de Nono'], ['elle', 'Salon des fiches de Jynette']].map(([pl, lb]) => `<label class="hook-row"><span>${lb}${window.RP_DISCORD.webhooks?.[pl] ? ' ✓' : window.RP_DISCORD.webhook ? ' <small>(salon commun pour l\'instant)</small>' : ''}</span>
    <div class="special-row"><input type="url" id="discord-hook-${pl}" placeholder="https://discord.com/api/webhooks/…" value="${window.RP_DISCORD.webhooks?.[pl] ? '••••••••' : ''}">
    <button type="button" class="btn" data-discord-save="${pl}">Enregistrer</button></div></label>`).join('')}
    <p class="reserved" id="discord-msg"></p></details>`,
};
document.addEventListener('click', async e => {
  const r = e.target.closest('[data-discord-retry]'); if (r) return sendDiscord(r.dataset.discordRetry);
  const sv = e.target.closest('[data-discord-save]'); if (!sv) return;
  const pl = sv.dataset.discordSave, v = document.getElementById('discord-hook-' + pl).value.trim(), msg = document.getElementById('discord-msg');
  if (!/^https:\/\/(canary\.|ptb\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(v)) { msg.textContent = 'Cette adresse ne ressemble pas à un webhook Discord.'; return; }
  try {
    const t = await fetch(v); if (!t.ok) throw new Error();
    await window.RP_SYNC.setWebhook(v, pl); (window.RP_DISCORD.webhooks ||= {})[pl] = v;
    msg.textContent = `Webhook enregistré : les prochaines fiches ${pl === 'elle' ? 'de Jynette' : 'de Nono'} partiront sur ce salon.`;
  } catch { msg.textContent = 'Discord ne reconnaît pas ce webhook. Vérifie l\'adresse copiée.'; }
});

// Lien direct depuis Discord : ?fiche=eoor&jour=AAAA-MM-JJ
const openFromLink = () => {
  try {
    const q = new URLSearchParams(location.search), id = q.get('fiche'), jour = q.get('jour');
    if (!id || !C.some(c => c.id === id)) return false;
    if (jour && jour !== isoDay(rpDay)) {
      const [y, m, d] = jour.split('-').map(Number);
      Object.assign(state[id], { view: 'history', cal: { y, m: m - 1 }, calSel: new Date(y, m - 1, d) });
    }
    history.replaceState(null, '', location.pathname + location.hash);
    go(id); return true;
  } catch { return false; }
};

// ---------- Wraps de l'année : envoyés une seule fois, à la première ouverture de l'appli à partir du 26 décembre ----------
// Chaque wrap est affiché comme dans l'onglet Historique, converti en image et posté sur le webhook du salon.
// Un verrou dans Firestore (shared/wraps-AAAA) empêche les deux appareils de les envoyer en double ;
// s'il est interrompu (appli fermée), le prochain lancement reprend où il s'était arrêté, 10 minutes plus tard.
// Test : avec l'aperçu secret (#apercu-wrap), Nono peut les envoyer sur un autre salon, sans toucher au verrou.
const wrapDayReal = () => (rpDay.getMonth() === 11 && rpDay.getDate() >= 26) || (rpDay.getMonth() === 0 && rpDay.getDate() <= 9);
const pause = ms => new Promise(r => setTimeout(r, ms));
const secretPreview = () => { try { return location.hash === '#apercu-wrap'; } catch { return false; } };
const HOOK_RE = /^https:\/\/(canary\.|ptb\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;

// Écran affiché pendant l'envoi (les fiches défilent derrière pour être photographiées).
const wrapOverlay = txt => {
  let o = document.getElementById('wrap-sending');
  if (txt == null) { o?.remove(); return; }
  if (!o) {
    o = document.createElement('div'); o.id = 'wrap-sending';
    o.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:2rem;text-align:center;background:#14161c;color:#d4af6a;font:500 1.05rem/1.5 Georgia,serif';
    document.body.appendChild(o);
  }
  o.textContent = txt;
};
const wrapBlob = async ratio => {
  const card = document.querySelector('#view article.wrap'); if (!card) throw new Error('wrap introuvable');
  const h2i = await loadH2I(); await document.fonts.ready;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#111';
  return h2i.toBlob(card, { pixelRatio: ratio, backgroundColor: bg, cacheBust: true });
};
// Envoi d'un message avec image ; respecte la limite de débit de Discord (code 429).
const postHook = async (hook, payload, blob, name) => {
  for (let i = 0; i < 5; i++) {
    const f = new FormData(); f.append('payload_json', JSON.stringify(payload)); f.append('files[0]', blob, name);
    const res = await fetch(`${hook}?wait=true`, { method: 'POST', body: f });
    if (res.status === 429) { const j = await res.json().catch(() => ({})); await pause((j.retry_after || 2) * 1000 + 300); continue; }
    if (!res.ok) throw new Error('Discord ' + res.status);
    return (await res.json().catch(() => null))?.id || 'ok';
  }
  throw new Error('Discord : trop de requêtes');
};

const sendWraps = async ({ hook, sent = {}, test = false }) => {
  const y = wrapYear(), back = { current, sim: simulateWrapDay, st: {} };
  const label = test ? 'Test des wraps' : `Les wraps ${y} partent sur Discord`;
  wrapOverlay(label + '…');
  try {
    if (window.RP_SYNC) await RP_SYNC.loadYear(y);
    Object.keys(hotDuoCache).forEach(k => delete hotDuoCache[k]);
    const days = Array.from({ length: 366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y);
    const list = C.filter(c => statsFor(c, days).filled > 0);   // seulement les personnages qui ont vécu cette année
    simulateWrapDay = true;                                     // le test peut avoir lieu avant le 26 décembre
    let n = 0;
    for (const c of list) {
      n++;
      if (sent[c.id]) continue;
      wrapOverlay(`${label}… ${n} / ${list.length}`);
      back.st[c.id] = { view: state[c.id].view, wrap: state[c.id].wrap };
      Object.assign(state[c.id], { view: 'history', wrap: true });
      go(c.id); await pause(600);
      let blob = await wrapBlob(2);
      if (blob.size > 9.5e6) blob = await wrapBlob(1.2);          // limite de Discord : 10 Mo par fichier
      const payload = { username: `${c.name} · Journée RP`, avatar_url: APP_URL + 'icon-512.png',
        embeds: [{ title: `${test ? '[Test] ' : ''}${glyphText(THEMES[c.theme])} ${c.name}${c.surname ? ' ' + c.surname : ''} — L'année ${y}`,
          url: `${APP_URL}?fiche=${c.id}`, color: PLAYER_COLOR[c.player], image: { url: 'attachment://wrap.png' } }],
        attachments: [{ id: 0, filename: 'wrap.png' }] };
      const msg = await postHook(test ? hook : hookFor(c.player), payload, blob, 'wrap.png');
      if (!test) await RP_SYNC.wrapSent(y, c.id, msg);
      await pause(1200);
    }
    return list.length;
  } finally {
    simulateWrapDay = back.sim;
    Object.entries(back.st).forEach(([id, v]) => Object.assign(state[id], v));
    go(back.current); wrapOverlay(null);
  }
};

let wrapsRunning = false;
const autoWraps = async () => {
  if (wrapsRunning || !anyHook() || !wrapDayReal() || !window.RP_SYNC?.wrapClaim) return;
  wrapsRunning = true;
  try {
    const y = wrapYear(), sent = await RP_SYNC.wrapClaim(y);
    if (!sent) return;                       // déjà envoyés, ou envoi en cours sur l'autre appareil
    await sendWraps({ sent });
    await RP_SYNC.wrapDone(y);
  } catch (e) { console.error('Wraps :', e); }
  finally { wrapsRunning = false; }
};
window.RP_DISCORD.autoWraps = autoWraps;

// Aperçu secret seulement : bouton de test dans le réglage Discord (en bas de l'accueil).
const baseSettings = window.RP_DISCORD.settingsHtml;
window.RP_DISCORD.settingsHtml = () => !secretPreview() ? baseSettings() : baseSettings().replace(/<\/details>$/, `
    <p class="reserved">Aperçu secret — tester l'envoi des wraps sur un <b>autre</b> salon, que Jynette ne voit pas :</p>
    <div class="special-row"><input type="url" id="wrap-test-hook" placeholder="Webhook du salon de test">
    <button type="button" class="btn" id="wrap-test-go">Tester</button></div>
    <p class="reserved" id="wrap-test-msg"></p></details>`);
document.addEventListener('click', async e => {
  if (!e.target.closest('#wrap-test-go')) return;
  const v = document.getElementById('wrap-test-hook').value.trim();
  const say = t => { document.querySelector('.discord-set')?.setAttribute('open', ''); const m = document.getElementById('wrap-test-msg'); if (m) m.textContent = t; };
  if (!HOOK_RE.test(v)) return say('Cette adresse ne ressemble pas à un webhook Discord.');
  if (v === window.RP_DISCORD.webhook || Object.values(window.RP_DISCORD.webhooks || {}).includes(v)) return say('C\'est le webhook du salon principal : utilise un salon de test, sinon la surprise est gâchée.');
  try { const n = await sendWraps({ hook: v, test: true }); say(`Test terminé : ${n} wrap${n > 1 ? 's' : ''} envoyé${n > 1 ? 's' : ''} sur le salon de test.`); }
  catch (err) { console.error(err); say('Échec du test : ' + err.message); }
});

// ---------- Notifications push (iPhone/iPad : appli ouverte depuis l'écran d'accueil, iOS 16.4 ou plus) ----------
// L'abonnement de l'appareil est rangé dans Firestore (pushSubs/{joueur}/subs) par sync.js. Le service du VPS
// envoie une notification pour chaque nouvelle destinée à ce joueur, et une de bienvenue à l'activation.
// Si les notifications étaient actives sur cet appareil et ont disparu sans qu'on les coupe (iOS le fait parfois),
// l'appli tente de les rétablir seule à l'ouverture ; si elle n'y arrive pas, un bandeau en haut de l'accueil le signale.
const pushView = { st: null, busy: false, msg: '' };
const PUSH_FLAG = 'rp-push-on';
const pushFlag = v => { try { if (v === undefined) return localStorage.getItem(PUSH_FLAG) === '1'; v ? localStorage.setItem(PUSH_FLAG, '1') : localStorage.removeItem(PUSH_FLAG); } catch { return false; } };
let pushHealAt = 0;
const refreshPush = async (heal) => {
  if (heal && window.RP_SYNC?.pushHeal && Date.now() - pushHealAt > 60e3) { pushHealAt = Date.now(); try { await RP_SYNC.pushHeal(); } catch {} }
  try { pushView.st = window.RP_SYNC?.pushState ? await RP_SYNC.pushState() : 'unsupported'; } catch { pushView.st = 'unsupported'; }
  if (pushView.st === 'on') pushFlag(true);
  if (current === 'home') go('home');
};
const pushLost = () => pushView.st === 'off' && pushFlag();
// Bandeau en haut de l'accueil quand les notifications se sont coupées toutes seules.
new MutationObserver(() => {
  const v = document.getElementById('view'); if (!v || current !== 'home' || !pushLost() || document.getElementById('push-lost')) return;
  const h = v.querySelector('header'); if (!h) return;
  h.insertAdjacentHTML('afterend', `<p class="push-lost" id="push-lost">${icon('bell')}<span>Les notifications se sont coupées sur cet appareil (cela arrive parfois tout seul sur iPhone).</span><button type="button" class="btn" id="push-on">Les réactiver</button></p>`);
}).observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshPush(true); });
window.RP_PUSH = {
  refresh: refreshPush,
  html: () => {
    const st = pushView.st; if (!st) return '';
    const body = {
      unsupported: `<p class="reserved">Notifications : sur iPhone ou iPad, ouvre Journée RP depuis son icône sur l'écran d'accueil (iOS 16.4 ou plus) pour pouvoir les activer.</p>`,
      denied: `<p class="reserved">Notifications refusées sur cet appareil. Pour les réactiver : Réglages › Notifications › Journée RP.</p>`,
      off: `<button type="button" class="btn" id="push-on" ${pushView.busy ? 'disabled' : ''}>${icon('bell')}${pushView.busy ? 'Activation…' : 'Activer les notifications sur cet appareil'}</button>`,
      on: `<p class="reserved">${icon('bell')} Notifications activées sur cet appareil ✓ <button type="button" class="link ico-btn" id="push-off" title="Désactiver" aria-label="Désactiver les notifications">${icon('minus')}</button></p>`,
    }[st];
    return `<div class="push-set" style="margin-top:1rem">${body}${pushView.msg ? `<p class="reserved">${esc(pushView.msg)}</p>` : ''}</div>`;
  },
};
document.addEventListener('click', async e => {
  const on = e.target.closest('#push-on'), off = e.target.closest('#push-off'); if (!on && !off) return;
  pushView.busy = true; pushView.msg = '';
  try {
    // iOS n'accepte la demande d'autorisation que pendant le geste : on l'appelle tout de suite, sans rien afficher avant.
    if (on) { await RP_SYNC.enablePush(); pushView.msg = 'C\'est fait : une notification de bienvenue va arriver d\'ici quelques secondes.'; }
    else { await RP_SYNC.disablePush(); pushFlag(false); }
  } catch (err) { console.error(err); pushView.msg = 'Impossible d\'activer les notifications : ' + (err.message || err); }
  pushView.busy = false; refreshPush();
});
