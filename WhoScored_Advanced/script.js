let pageHistory = ["page-live"];
let currentPage = "page-live";

function showPage(pageId) {
  const current = document.getElementById(currentPage);
  const next = document.getElementById(pageId);
  if (!next) return;
  if (current) current.classList.remove("active");
  next.classList.add("active");
  pageHistory.push(pageId);
  currentPage = pageId;
  window.scrollTo(0, 0);
}

function goBack() {
  if (pageHistory.length > 1) {
    pageHistory.pop();
    const prev = pageHistory[pageHistory.length - 1];
    const current = document.getElementById(currentPage);
    const prevEl = document.getElementById(prev);
    if (current) current.classList.remove("active");
    if (prevEl) prevEl.classList.add("active");
    currentPage = prev;
  }
}

function showMainPage(tab) {
  const pages = { live: "page-live", stats: "page-stats", news: "page-news", dream: "page-dream" };
  const pageId = pages[tab];
  ["page-live","page-stats","page-news","page-dream"].forEach(id => { document.getElementById(id)?.classList.remove("active"); });
  ["page-match-detail","page-team-stats","page-player-stats","page-search","page-filter","page-fav-team","page-fav-player"].forEach(id => { document.getElementById(id)?.classList.remove("active"); });
  document.getElementById(pageId)?.classList.add("active");
  pageHistory = [pageId];
  currentPage = pageId;
}

function switchDetailTab(tabName, el) {
  document.querySelectorAll(".detail-tab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  document.getElementById("tab-" + tabName)?.classList.add("active");
}

function showLineup(team) {
  document.getElementById("lineup-home").style.display = team === "home" ? "block" : "none";
  document.getElementById("lineup-away").style.display = team === "away" ? "block" : "none";
  const homeBtn = document.getElementById("lineup-btn-indo");
  const awayBtn = document.getElementById("lineup-btn-arg");
  if (team === "home") {
    homeBtn.style.borderColor = "var(--accent)"; homeBtn.style.background = "var(--accent-dim)"; homeBtn.style.color = "var(--accent)";
    awayBtn.style.borderColor = "var(--border)"; awayBtn.style.background = "transparent"; awayBtn.style.color = "var(--text-secondary)";
  } else {
    awayBtn.style.borderColor = "var(--accent)"; awayBtn.style.background = "var(--accent-dim)"; awayBtn.style.color = "var(--accent)";
    homeBtn.style.borderColor = "var(--border)"; homeBtn.style.background = "transparent"; homeBtn.style.color = "var(--text-secondary)";
  }
}

function switchFavTab(showId, hideId, btn) {
  document.getElementById(showId).style.display = 'block';
  document.getElementById(hideId).style.display = 'none';
  btn.closest('.favorites-tabs').querySelectorAll('.fav-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

function toggleCheck(item) { item.querySelector(".checkbox").classList.toggle("checked"); }
function toggleChip(chip) { chip.classList.toggle("active"); }
function selectRadio(item, group) {
  document.querySelectorAll(`.radio[data-group="${group}"]`).forEach(r => r.classList.remove("checked"));
  item.querySelector(".radio").classList.add("checked");
}


document.querySelectorAll(".filter-tab").forEach(tab => { tab.addEventListener("click", function() { document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active")); this.classList.add("active"); }); });
document.querySelectorAll(".stats-filter-btn").forEach(btn => { btn.addEventListener("click", function() { if (!this.textContent.includes("FAVORITES") && !this.textContent.includes("FILTER")) { document.querySelectorAll(".stats-filter-btn").forEach(b => b.classList.remove("active")); this.classList.add("active"); } }); });
document.querySelectorAll(".news-filter-btn").forEach(btn => { btn.addEventListener("click", function() { document.querySelectorAll(".news-filter-btn").forEach(b => b.classList.remove("active")); this.classList.add("active"); }); });


const LINEUPS = {
  INDONESIA: {
    formation: "4-2-3-1",
    primary: "#CE1126", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Paes",      num:1,  rating:7.1, pos:"GK" }],
      [{ name:"K.Diks",   num:22, rating:6.8, pos:"RB" }, { name:"Idzes",     num:5,  rating:7.2, pos:"CB" }, { name:"Ridho",     num:4,  rating:6.9, pos:"CB" }, { name:"Verdonk",  num:12, rating:6.7, pos:"LB" }],
      [{ name:"T.Haye",   num:8,  rating:7.0, pos:"CM" }, { name:"I.Jenner",  num:6,  rating:7.1, pos:"CM" }],
      [{ name:"Oratmangoen",num:7,rating:6.8,pos:"RW"  }, { name:"Reijnders", num:10, rating:7.3, pos:"AM",star:true }, { name:"Marselino", num:14, rating:7.0, pos:"LW" }],
      [{ name:"Ole Romeny",num:9,  rating:7.8, pos:"ST", star:true }],
    ],
    bench: [{ num:23,name:"Ernando Ari",pos:"GK"},{num:13,name:"J.Hubner",pos:"CB"},{num:17,name:"S.Walsh",pos:"RB"},{num:16,name:"Struick",pos:"MF"},{num:11,name:"H.Caraka",pos:"FW"},{num:19,name:"Egy Maulana",pos:"FW"}]
  },
  ARGENTINA: {
    formation: "4-3-3",
    primary: "#74ACDF", secondary: "#FFFFFF", stripe: true,
    rows: [
      [{ name:"E.Martínez",num:23,rating:7.8,pos:"GK",star:true }],
      [{ name:"Molina",   num:26,rating:7.1,pos:"RB"},{name:"Otamendi", num:19,rating:7.0,pos:"CB"},{name:"Romero",   num:13,rating:7.5,pos:"CB"},{name:"Tagliafico",num:3,rating:6.9,pos:"LB"}],
      [{ name:"Mac Allister",num:20,rating:7.4,pos:"CM"},{name:"Paredes",  num:5, rating:7.2,pos:"CM"},{name:"E.Fernández",num:24,rating:7.6,pos:"CM",star:true}],
      [{ name:"Messi",    num:10,rating:9.0,pos:"RW",star:true},{name:"Álvarez",  num:9, rating:7.8,pos:"ST"},{name:"Almada",    num:18,rating:7.3,pos:"LW"}],
    ],
    bench: [{num:12,name:"G.Rulli",pos:"GK"},{num:6,name:"G.Pezzella",pos:"CB"},{num:7,name:"De Paul",pos:"MF"},{num:11,name:"Di María",pos:"FW"},{num:22,name:"L.Martínez",pos:"FW"},{num:14,name:"Palacios",pos:"MF"}]
  },
  NETHERLANDS: {
    formation: "4-2-3-1",
    primary: "#FF6600", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Verbruggen",num:1, rating:7.3,pos:"GK" }],
      [{ name:"Dumfries",  num:22,rating:7.2,pos:"RB"},{name:"Van Dijk",  num:4, rating:7.8,pos:"CB",star:true},{name:"Aké",       num:5, rating:7.3,pos:"CB"},{name:"Van de Ven",num:12,rating:7.1,pos:"LB"}],
      [{ name:"F.De Jong", num:21,rating:7.5,pos:"DM",star:true},{name:"Gravenberch",num:8,rating:7.4,pos:"DM"}],
      [{ name:"Malen",     num:11,rating:7.0,pos:"RW"},{name:"Reijnders",num:14,rating:7.6,pos:"AM"},{name:"Gakpo",    num:10,rating:7.7,pos:"LW",star:true}],
      [{ name:"Depay",     num:9, rating:7.9,pos:"ST",star:true}],
    ],
    bench: [{num:13,name:"Flekken",pos:"GK"},{num:3,name:"Blind",pos:"CB"},{num:16,name:"Schouten",pos:"MF"},{num:17,name:"Bergwijn",pos:"FW"},{num:7,name:"Frimpong",pos:"RB"},{num:19,name:"Weghorst",pos:"FW"}]
  },
  FRANCE: {
    formation: "4-2-3-1",
    primary: "#002395", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Maignan",   num:16,rating:7.7,pos:"GK",star:true }],
      [{ name:"Koundé",    num:5, rating:7.3,pos:"RB"},{name:"Saliba",    num:12,rating:7.6,pos:"CB"},{name:"Upamecano",num:4, rating:7.2,pos:"CB"},{name:"Hernandez",num:22,rating:7.4,pos:"LB"}],
      [{ name:"Rabiot",    num:14,rating:7.2,pos:"DM"},{name:"Tchouameni",num:8, rating:7.5,pos:"DM",star:true}],
      [{ name:"Dembelé",   num:11,rating:7.8,pos:"RW"},{name:"Olise",     num:10,rating:7.7,pos:"AM",star:true},{name:"Doué",      num:17,rating:7.5,pos:"LW"}],
      [{ name:"Mbappé",    num:9, rating:9.1,pos:"ST",star:true }],
    ],
    bench: [{num:1,name:"Lloris",pos:"GK"},{num:3,name:"L.Digne",pos:"LB"},{num:6,name:"Camavinga",pos:"MF"},{num:13,name:"Griezmann",pos:"FW"},{num:15,name:"Fofana",pos:"MF"},{num:20,name:"Thuram",pos:"FW"}]
  },
  PORTUGAL: {
    formation: "4-3-3",
    primary: "#006600", secondary: "#FF0000", stripe: false,
    rows: [
      [{ name:"Costa",     num:1, rating:7.5,pos:"GK",star:true }],
      [{ name:"Cancelo",   num:20,rating:7.4,pos:"RB"},{name:"R.Dias",    num:3, rating:7.8,pos:"CB",star:true},{name:"Inácio",    num:5, rating:7.3,pos:"CB"},{name:"N.Mendes",  num:19,rating:7.5,pos:"LB"}],
      [{ name:"J.Neves",   num:8, rating:7.6,pos:"CM"},{name:"Vitinha",   num:16,rating:7.7,pos:"CM",star:true},{name:"B.Fernandes",num:10,rating:8.0,pos:"CM",star:true}],
      [{ name:"B.Silva",   num:20,rating:8.2,pos:"RW",star:true},{name:"C.Ronaldo", num:7, rating:8.5,pos:"ST",star:true},{name:"João Félix",  num:11,rating:7.9,pos:"LW"}],
    ],
    bench: [{num:12,name:"Rui Patrício",pos:"GK"},{num:2,name:"Pedro",pos:"CB"},{num:4,name:"Danilo",pos:"MF"},{num:14,name:"W.Carvalho",pos:"MF"},{num:17,name:"G.Ramos",pos:"FW"},{num:9,name:"André Silva",pos:"FW"}]
  },
  BRAZIL: {
    formation: "4-4-2",
    primary: "#009C3B", secondary: "#FFDF00", stripe: false,
    rows: [
      [{ name:"Alisson",   num:1, rating:7.9,pos:"GK",star:true }],
      [{ name:"Wesley",    num:2, rating:7.2,pos:"RB"},{name:"Marquinhos",num:4, rating:7.8,pos:"CB",star:true},{name:"Gabriel M.", num:3, rating:7.5,pos:"CB"},{name:"D.Santos",   num:6, rating:7.1,pos:"LB"}],
      [{ name:"L.Henrique",num:11,rating:7.4,pos:"RM"},{name:"Casemiro",  num:5, rating:7.3,pos:"CM"},{name:"B.Guimarães",num:18,rating:7.7,pos:"CM",star:true},{name:"Raphinha",   num:10,rating:7.9,pos:"LM",star:true}],
      [{ name:"Vinicius Jr",num:7,rating:8.8,pos:"ST",star:true},{name:"Cunha",     num:9, rating:7.6,pos:"ST"}],
    ],
    bench: [{num:12,name:"Bento",pos:"GK"},{num:14,name:"Danilo",pos:"RB"},{num:8,name:"Fabinho",pos:"MF"},{num:15,name:"Paquetá",pos:"MF"},{num:20,name:"Endrick",pos:"FW"},{num:17,name:"Martinelli",pos:"FW"}]
  },
  ENGLAND: {
    formation: "4-2-3-1",
    primary: "#FFFFFF", secondary: "#CC0000", stripe: false,
    rows: [
      [{ name:"Pickford",  num:1, rating:7.4,pos:"GK" }],
      [{ name:"James",     num:2, rating:7.3,pos:"RB"},{name:"Guehi",     num:6, rating:7.5,pos:"CB"},{name:"Konsa",     num:5, rating:7.3,pos:"CB"},{name:"O'Reilly",  num:3, rating:7.0,pos:"LB"}],
      [{ name:"Anderson",  num:8, rating:7.2,pos:"DM"},{name:"Rice",      num:4, rating:7.8,pos:"DM",star:true}],
      [{ name:"Saka",      num:7, rating:8.0,pos:"RW",star:true},{name:"Bellingham",num:10,rating:8.5,pos:"AM",star:true},{name:"Eze",       num:11,rating:7.6,pos:"LW"}],
      [{ name:"Kane",      num:9, rating:8.3,pos:"ST",star:true }],
    ],
    bench: [{num:13,name:"Ramsdale",pos:"GK"},{num:12,name:"Trippier",pos:"RB"},{num:14,name:"Phillips",pos:"MF"},{num:15,name:"Alexander-Arnold",pos:"MF"},{num:17,name:"Foden",pos:"FW"},{num:19,name:"Gordon",pos:"FW"}]
  },
  JAPAN: {
    formation: "3-4-2-1",
    primary: "#00308F", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Suzuki",    num:1, rating:7.3,pos:"GK" }],
      [{ name:"Tomiyasu",  num:5, rating:7.2,pos:"CB"},{name:"Taniguchi",  num:3, rating:7.0,pos:"CB"},{name:"Itakura",   num:4, rating:7.3,pos:"CB"}],
      [{ name:"Doan",      num:8, rating:7.5,pos:"RM"},{name:"Endo",       num:6, rating:7.8,pos:"CM",star:true},{name:"Tanaka",     num:17,rating:7.4,pos:"CM"},{name:"Nakamura",  num:11,rating:7.2,pos:"LM"}],
      [{ name:"Kubo",      num:14,rating:8.1,pos:"SS",star:true},{name:"Ito",        num:7, rating:7.6,pos:"SS"}],
      [{ name:"Ueda",      num:9, rating:7.7,pos:"ST",star:true }],
    ],
    bench: [{num:12,name:"Gonda",pos:"GK"},{num:16,name:"Yoshida",pos:"CB"},{num:20,name:"Mitoma",pos:"FW"},{num:10,name:"Kamada",pos:"MF"},{num:13,name:"Furuhashi",pos:"FW"},{num:15,name:"Minamino",pos:"FW"}]
  },
  ITALY: {
    formation: "4-3-3",
    primary: "#003399", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Donnarumma",num:1, rating:7.9,pos:"GK",star:true }],
      [{ name:"Di Lorenzo", num:2, rating:7.3,pos:"RB"},{name:"Calafiori",  num:3, rating:7.4,pos:"CB"},{name:"Bastoni",    num:23,rating:7.6,pos:"CB",star:true},{name:"Dimarco",   num:17,rating:7.3,pos:"LB"}],
      [{ name:"Barella",    num:18,rating:7.9,pos:"CM",star:true},{name:"Locatelli",  num:5, rating:7.2,pos:"CM"},{name:"Tonali",     num:8, rating:7.7,pos:"CM"}],
      [{ name:"Politano",   num:16,rating:7.1,pos:"RW"},{name:"Retegui",    num:9, rating:7.8,pos:"ST",star:true},{name:"Zaccagni",   num:10,rating:7.5,pos:"LW"}],
    ],
    bench: [{num:12,name:"Meret",pos:"GK"},{num:4,name:"Gatti",pos:"CB"},{num:6,name:"Cristante",pos:"MF"},{num:14,name:"Frattesi",pos:"MF"},{num:11,name:"Raspadori",pos:"FW"},{num:7,name:"Orsolini",pos:"FW"}]
  },
  SPAIN: {
    formation: "4-3-3",
    primary: "#AA151B", secondary: "#F1BF00", stripe: false,
    rows: [
      [{ name:"Simón",     num:1, rating:7.7,pos:"GK",star:true }],
      [{ name:"Llorente",  num:2, rating:7.1,pos:"RB"},{name:"Cubarsí",    num:14,rating:7.5,pos:"CB"},{name:"Laporte",    num:4, rating:7.3,pos:"CB"},{name:"Cucurella",  num:22,rating:7.2,pos:"LB"}],
      [{ name:"Pedri",     num:16,rating:8.3,pos:"CM",star:true},{name:"Rodri",      num:16,rating:8.5,pos:"CM",star:true},{name:"F.Ruiz",     num:8, rating:7.8,pos:"CM"}],
      [{ name:"L.Yamal",   num:19,rating:8.8,pos:"RW",star:true},{name:"Oyarzabal",  num:7, rating:7.9,pos:"ST"},{name:"N.Williams",  num:11,rating:7.9,pos:"LW",star:true}],
    ],
    bench: [{num:13,name:"Raya",pos:"GK"},{num:3,name:"Gayà",pos:"LB"},{num:5,name:"G.Ruiz",pos:"MF"},{num:9,name:"Morata",pos:"FW"},{num:17,name:"Fermín López",pos:"MF"},{num:10,name:"Dani Olmo",pos:"FW"}]
  },
  BELGIUM: {
    formation: "4-2-3-1",
    primary: "#EF3340", secondary: "#000000", stripe: false,
    rows: [
      [{ name:"Courtois",  num:1, rating:8.0,pos:"GK",star:true }],
      [{ name:"Castagne",  num:2, rating:7.1,pos:"RB"},{name:"Debast",     num:4, rating:7.3,pos:"CB"},{name:"Theate",     num:5, rating:7.4,pos:"CB"},{name:"De Cuyper",  num:15,rating:7.1,pos:"LB"}],
      [{ name:"Tielemans", num:8, rating:7.5,pos:"DM"},{name:"Onana",      num:17,rating:7.3,pos:"DM"}],
      [{ name:"Doku",      num:11,rating:7.8,pos:"RW",star:true},{name:"De Bruyne",  num:7, rating:8.7,pos:"AM",star:true},{name:"Trossard",   num:19,rating:7.6,pos:"LW"}],
      [{ name:"De Ketelaere",num:9,rating:7.9,pos:"ST",star:true }],
    ],
    bench: [{num:12,name:"Casteels",pos:"GK"},{num:3,name:"Vertonghen",pos:"CB"},{num:6,name:"Witsel",pos:"MF"},{num:10,name:"Lukaku",pos:"FW"},{num:14,name:"Vanaken",pos:"MF"},{num:16,name:"Openda",pos:"FW"}]
  },
  NORWAY: {
    formation: "4-3-3",
    primary: "#EF2B2D", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Nyland",    num:1, rating:7.2,pos:"GK" }],
      [{ name:"Ryerson",   num:2, rating:7.1,pos:"RB"},{name:"Heggem",     num:5, rating:7.2,pos:"CB"},{name:"Østigård",   num:6, rating:7.3,pos:"CB"},{name:"Wolfe",      num:3, rating:7.0,pos:"LB"}],
      [{ name:"Thorstvedt",num:8, rating:7.4,pos:"CM"},{name:"Berg",       num:15,rating:7.3,pos:"CM"},{name:"Berge",      num:13,rating:7.6,pos:"CM",star:true}],
      [{ name:"Sørloth",   num:11,rating:7.7,pos:"RW"},{name:"Haaland",    num:9, rating:9.0,pos:"ST",star:true},{name:"Nusa",       num:20,rating:7.8,pos:"LW",star:true}],
    ],
    bench: [{num:12,name:"Ørjan Nyland",pos:"GK"},{num:4,name:"Ajer",pos:"CB"},{num:7,name:"Elyounoussi",pos:"FW"},{num:10,name:"Ødegaard",pos:"MF"},{num:16,name:"Ostigard",pos:"CB"},{num:19,name:"Hauge",pos:"FW"}]
  },
  "SAUDIA ARABIA": {
    formation: "4-3-3",
    primary: "#006C35", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Al-Aqidi",  num:1, rating:7.0,pos:"GK" }],
      [{ name:"Boushal",   num:22,rating:6.8,pos:"RB"},{name:"Tambakti",   num:5, rating:7.0,pos:"CB"},{name:"Al-Amri",    num:4, rating:6.9,pos:"CB"},{name:"Al-Harbi",   num:3, rating:6.8,pos:"LB"}],
      [{ name:"Kanno",     num:8, rating:7.1,pos:"CM",star:true},{name:"Al-Khaibari",num:6,rating:6.9,pos:"CM"},{name:"N.Al-Dawsari",num:10,rating:7.2,pos:"CM"}],
      [{ name:"Mandash",   num:11,rating:6.9,pos:"RW"},{name:"Al-Buraikan",num:9,rating:7.4,pos:"ST",star:true},{name:"S.Al-Dawsari",num:7,rating:7.5,pos:"LW",star:true}],
    ],
    bench: [{num:12,name:"Al-Owais",pos:"GK"},{num:13,name:"Al-Shahrani",pos:"LB"},{num:14,name:"Al-Malki",pos:"MF"},{num:15,name:"Al-Najei",pos:"FW"},{num:16,name:"Asiri",pos:"MF"},{num:17,name:"Bahebri",pos:"FW"}]
  },
  TURKEY: {
    formation: "3-4-2-1",
    primary: "#E30A17", secondary: "#FFFFFF", stripe: false,
    rows: [
      [{ name:"Çakır",     num:1, rating:7.4,pos:"GK",star:true }],
      [{ name:"Demiral",   num:3, rating:7.5,pos:"CB"},{name:"Kabak",      num:5, rating:7.2,pos:"CB"},{name:"Bardakçı",   num:4, rating:7.3,pos:"CB"}],
      [{ name:"Çelik",     num:2, rating:7.1,pos:"RWB"},{name:"Çalhanoğlu",num:10,rating:8.2,pos:"CM",star:true},{name:"Kökcü",      num:8, rating:7.5,pos:"CM"},{name:"Özer",       num:14,rating:7.0,pos:"LWB"}],
      [{ name:"Güler",     num:7, rating:8.3,pos:"SS",star:true},{name:"Yıldız",     num:11,rating:8.0,pos:"SS",star:true}],
      [{ name:"Aktürkoğlu",num:9, rating:7.7,pos:"ST" }],
    ],
    bench: [{num:12,name:"Bayındır",pos:"GK"},{num:6,name:"Kadıoğlu",pos:"LWB"},{num:13,name:"Yüksek",pos:"MF"},{num:17,name:"Yazıcı",pos:"FW"},{num:16,name:"Ünder",pos:"FW"},{num:20,name:"Barış Alper",pos:"FW"}]
  },
};


function jerseyHTML(primary, secondary, stripe, num, size=44) {
  const s = size;
  const half = s/2;
 
  let stripeEl = '';
  if (stripe) {
    stripeEl = `
      <defs>
        <pattern id="str${num}" x="0" y="0" width="${s*0.22}" height="${s}" patternUnits="userSpaceOnUse">
          <rect width="${s*0.11}" height="${s}" fill="${secondary}" opacity="0.9"/>
        </pattern>
      </defs>`;
  }
  const bodyFill = stripe ? `url(#str${num})` : primary;

  return `<svg viewBox="0 0 44 44" width="${s}" height="${s}" xmlns="http://www.w3.org/2000/svg">
  ${stripeEl}
  <!-- body -->
  <path d="M8,10 L3,18 L10,20 L10,40 L34,40 L34,20 L41,18 L36,10 L29,14 C29,14 26,16 22,16 C18,16 15,14 15,14 Z" fill="${primary}" stroke="${secondary}22" stroke-width="0.5"/>
  ${stripe ? `<path d="M8,10 L3,18 L10,20 L10,40 L34,40 L34,20 L41,18 L36,10 L29,14 C29,14 26,16 22,16 C18,16 15,14 15,14 Z" fill="${bodyFill}" opacity="0.85"/>` : ''}
  <!-- collar -->
  <path d="M15,14 C15,14 18,18 22,18 C26,18 29,14 29,14" fill="none" stroke="${secondary}" stroke-width="1.5" stroke-linecap="round"/>
  <!-- sleeves -->
  <path d="M8,10 L3,18 L10,20 L12,12 Z" fill="${secondary}" opacity="0.85"/>
  <path d="M36,10 L41,18 L34,20 L32,12 Z" fill="${secondary}" opacity="0.85"/>
  <!-- number -->
  <text x="22" y="32" text-anchor="middle" font-size="10" font-weight="800" font-family="'Exo 2',sans-serif" fill="${secondary}" opacity="0.95">${num}</text>
</svg>`;
}


function buildPitchHTML(teamKey) {
  const data = LINEUPS[teamKey];
  if (!data) return `<div style="padding:20px;text-align:center;color:var(--text-secondary)">Lineup not available</div>`;

  const { primary, secondary, stripe, rows, bench, formation } = data;


  const pitchLines = `
  <svg viewBox="0 0 300 460" xmlns="http://www.w3.org/2000/svg" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;">
    <!-- outer -->
    <rect x="10" y="10" width="280" height="440" rx="3" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <!-- halfway -->
    <line x1="10" y1="230" x2="290" y2="230" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
    <!-- centre circle -->
    <circle cx="150" cy="230" r="50" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
    <circle cx="150" cy="230" r="2" fill="rgba(255,255,255,0.3)"/>
    <!-- penalty box top -->
    <rect x="72" y="10" width="156" height="68" rx="1" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <!-- goal box top -->
    <rect x="110" y="10" width="80" height="28" rx="1" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <!-- goal top -->
    <rect x="123" y="6" width="54" height="9" rx="1" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
    <!-- penalty arc top -->
    <path d="M108,78 A30,30 0 0,1 192,78" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <!-- penalty box bottom -->
    <rect x="72" y="382" width="156" height="68" rx="1" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <!-- goal box bottom -->
    <rect x="110" y="422" width="80" height="28" rx="1" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <!-- goal bottom -->
    <rect x="123" y="445" width="54" height="9" rx="1" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
    <!-- penalty arc bottom -->
    <path d="M108,382 A30,30 0 0,0 192,382" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <!-- corner arcs -->
    <path d="M10,18 A8,8 0 0,1 18,10" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <path d="M282,10 A8,8 0 0,1 290,18" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <path d="M10,442 A8,8 0 0,0 18,450" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
    <path d="M282,450 A8,8 0 0,0 290,442" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  </svg>`;

  
  const pitchBg = `
    <div style="position:absolute;top:0;left:0;width:100%;height:100%;background:repeating-linear-gradient(180deg,#1a5c2a 0px,#1a5c2a 46px,#1d6830 46px,#1d6830 92px);border-radius:14px;"></div>`;


  const totalRows = rows.length;
  const pitchH = 420; // px
  const paddingTop = 30;
  const paddingBottom = 24;
  const usableH = pitchH - paddingTop - paddingBottom;

  let rowsHTML = '';

  const yPadTop = 7;  
  const yPadBot = 7;    
  const yRange  = 100 - yPadTop - yPadBot;

  rows.forEach((row, ri) => {
    const yFrac = rows.length === 1 ? 0.5 : ri / (rows.length - 1);

    const yPct = yPadTop + (1 - yFrac) * yRange;

    const n = row.length;
   
    const xPadSide = 8; // %
    const xRange   = 100 - xPadSide * 2;

    let nodesHTML = '';
    row.forEach((p, pi) => {
      const xFrac = n === 1 ? 0.5 : pi / (n - 1);
      const xPct  = n === 1 ? 50 : xPadSide + xFrac * xRange;
      const ratingColor = p.rating >= 8.5 ? '#FFD700' : p.rating >= 7.5 ? '#00e676' : p.rating >= 7.0 ? '#FFC107' : '#FF5252';
      const glowStyle = p.star ? `filter:drop-shadow(0 0 6px ${primary}cc);` : '';
      nodesHTML += `
        <div style="position:absolute;left:${xPct}%;top:${yPct}%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:3px;z-index:2;">
          <div style="position:relative;${glowStyle}">
            ${jerseyHTML(primary, secondary, stripe, p.num, p.star ? 46 : 42)}
            <div style="position:absolute;top:-5px;right:-5px;background:${ratingColor};color:#000;font-size:7.5px;font-weight:900;padding:1px 3.5px;border-radius:5px;font-family:'Exo 2',sans-serif;line-height:1.4;box-shadow:0 1px 3px rgba(0,0,0,0.5);">${p.rating.toFixed(1)}</div>
            ${p.star ? `<div style="position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);font-size:7px;">⭐</div>` : ''}
          </div>
          <div style="font-size:8.5px;color:#fff;font-weight:700;font-family:'Exo 2',sans-serif;text-align:center;max-width:54px;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.9),0 0 8px rgba(0,0,0,0.6);">${p.name}</div>
          <div style="font-size:7px;color:rgba(255,255,255,0.6);font-family:'Exo 2',sans-serif;text-shadow:0 1px 3px rgba(0,0,0,0.8);">${p.pos}</div>
        </div>`;
    });
    rowsHTML += nodesHTML;
  });


  let benchHTML = '';
  if (bench && bench.length) {
    const benchItems = bench.map(b => `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border);transition:background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.04)'" onmouseout="this.style.background='transparent'">
        <div style="width:28px;height:28px;min-width:28px;border-radius:50%;background:${primary}22;border:1.5px solid ${primary}66;display:flex;align-items:center;justify-content:center;">
          ${jerseyHTML(primary, secondary, stripe, b.num, 22)}
        </div>
        <div style="flex:1;">
          <div style="font-size:12px;font-weight:700;color:var(--text-primary);font-family:'Exo 2',sans-serif;">${b.name}</div>
          <div style="font-size:10px;color:var(--text-secondary);margin-top:1px;">${b.pos}</div>
        </div>
        <div style="font-size:11px;color:var(--text-secondary);font-weight:600;">#${b.num}</div>
      </div>`).join('');
    benchHTML = `
      <div style="margin-top:16px;">
        <div style="font-family:'Rajdhani',sans-serif;font-size:13px;font-weight:700;letter-spacing:2px;color:var(--text-secondary);text-align:center;margin-bottom:10px;text-transform:uppercase;">— BENCH —</div>
        <div style="background:var(--bg-card);border-radius:12px;border:1px solid var(--border);overflow:hidden;">${benchItems}</div>
      </div>`;
  }

  return `
    <div style="text-align:center;margin-bottom:10px;">
      <span style="display:inline-block;background:${primary}22;border:1px solid ${primary}55;color:${primary === '#FFFFFF' ? '#ccc' : primary};font-size:11px;font-weight:800;font-family:'Exo 2',sans-serif;letter-spacing:2px;padding:3px 14px;border-radius:20px;">${formation}</span>
    </div>
    <div style="position:relative;width:100%;padding-top:153%;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);box-shadow:0 4px 24px rgba(0,0,0,0.5);">
      ${pitchBg}
      <div style="position:absolute;top:0;left:0;width:100%;height:100%;">
        ${pitchLines}
        ${rowsHTML}
      </div>
    </div>
    ${benchHTML}`;
}


function showMatchDetail(homeTeam, homeClass, homeScore, awayTeam, awayClass, awayScore, status, statusType, pageTitle) {
  const navTitle = document.querySelector('#page-match-detail .nav-title');
  if (navTitle) navTitle.textContent = pageTitle || 'MATCH DETAIL';

  const teamNames = document.querySelectorAll('#page-match-detail .match-team-name');
  if (teamNames[0]) { teamNames[0].textContent = homeTeam; teamNames[0].className = 'match-team-name ' + (homeClass||''); }
  if (teamNames[1]) { teamNames[1].textContent = awayTeam; teamNames[1].className = 'match-team-name ' + (awayClass||''); }

  const scoreSpans = document.querySelectorAll('#page-match-detail .match-score-big span:not(.match-score-dash)');
  if (scoreSpans[0]) scoreSpans[0].textContent = homeScore;
  if (scoreSpans[1]) scoreSpans[1].textContent = awayScore;

  const minuteEl = document.querySelector('#page-match-detail .match-minute');
  if (minuteEl) {
    minuteEl.innerHTML = statusType === 'live'
      ? `<span class="live-dot"></span>${status}`
      : `<span style="color:var(--text-secondary);font-size:12px;font-weight:700;letter-spacing:1px;">${status}</span>`;
  }

  const colorMap = { 't-indo':'var(--red)','t-argentina':'var(--argentina-blue,#5b7fff)','t-france':'var(--blue)','t-netherlands':'var(--accent)','t-portugal':'#c8102e','t-brazil':'#009c3b','t-spain':'#c60b1e','t-italy':'#003399','t-belgium':'#c8102e','t-norway':'#ef2b2d' };
  const statsLabels = document.querySelectorAll('#tab-matchstats > div:first-child span');
  if (statsLabels[0]) { statsLabels[0].textContent = homeTeam; statsLabels[0].style.color = colorMap[homeClass]||'var(--text-primary)'; }
  if (statsLabels[1]) { statsLabels[1].textContent = awayTeam; statsLabels[1].style.color = colorMap[awayClass]||'var(--text-primary)'; }

  const lineupBtnHome = document.getElementById('lineup-btn-indo');
  const lineupBtnAway = document.getElementById('lineup-btn-arg');
  if (lineupBtnHome) lineupBtnHome.textContent = homeTeam;
  if (lineupBtnAway) lineupBtnAway.textContent = awayTeam;

  const homeLineup = document.getElementById('lineup-home');
  const awayLineup = document.getElementById('lineup-away');
  if (homeLineup) { homeLineup.innerHTML = buildPitchHTML(homeTeam); homeLineup.style.display = 'block'; }
  if (awayLineup) { awayLineup.innerHTML = buildPitchHTML(awayTeam); awayLineup.style.display = 'none'; }

  if (lineupBtnHome) { lineupBtnHome.style.borderColor='var(--accent)'; lineupBtnHome.style.background='var(--accent-dim)'; lineupBtnHome.style.color='var(--accent)'; }
  if (lineupBtnAway) { lineupBtnAway.style.borderColor='var(--border)'; lineupBtnAway.style.background='transparent'; lineupBtnAway.style.color='var(--text-secondary)'; }

  showPage('page-match-detail');
}

function showTeamStats(name, colorClass, flagSrc, rank, matches, wins, draws, losses, goals, conceded, shots, possession) {
  document.querySelector('#page-team-stats .team-flag-big').src = flagSrc;
  document.querySelector('#page-team-stats .team-name-big').textContent = name;
  document.querySelector('#page-team-stats .team-name-big').className = 'team-name-big ' + colorClass;
  document.querySelector('#page-team-stats .team-rank').textContent = rank;
  const recordVals = document.querySelectorAll('#page-team-stats .record-value');
  recordVals[0].textContent = matches; recordVals[1].textContent = wins; recordVals[2].textContent = draws; recordVals[3].textContent = losses;
  const statNames = document.querySelectorAll('#page-team-stats .key-stat-name');
  const statValues = document.querySelectorAll('#page-team-stats .key-stat-value');
  const statFills = document.querySelectorAll('#page-team-stats .key-stat-fill');
  statNames[0].textContent='Goals'; statValues[0].textContent=goals; statFills[0].style.width=Math.min(goals*4,100)+'%';
  statNames[1].textContent='Conceded'; statValues[1].textContent=conceded; statFills[1].style.width=Math.min(conceded*5,100)+'%';
  statNames[2].textContent='Shots'; statValues[2].textContent=shots; statFills[2].style.width=Math.min(shots,100)+'%';
  statNames[3].textContent='Possession'; statValues[3].textContent=possession+'%'; statFills[3].style.width=possession+'%';
  showPage('page-team-stats');
}


const newsData = {
  groupF: {
    tag: 'WORLD CUP 2026', tagClass: 'tag-wc',
    title: "WhoScored's World Cup 2026 Group F Preview & Prediction",
    byline: 'Harry Petterson · Today, 09:07',
    img: 'ASSEST/WC.jpg',
    body: `<p>Group F at the 2026 FIFA World Cup shapes up to be one of the most competitive and unpredictable groups of the entire tournament. With four nations boasting contrasting styles and ambitions, every match in this group promises to be a must-watch encounter.</p>
<p>The group's frontrunner on paper enters the tournament fresh off a strong qualifying campaign, with a well-drilled backline and a creative midfield that can unlock any defence on their day. Their set-piece delivery and pressing intensity will be key weapons throughout the group stage.</p>
<p>Their closest rivals bring a physically imposing squad with pace on the wings and a striker who has been in red-hot form all season. If they can keep their discipline and avoid early bookings, they have the squad depth to top the group.</p>
<p>The remaining two sides will be fighting tooth and nail for the third spot. One of them carries the hope of an entire nation — a debutant at this stage of the competition, eager to prove they belong among the world's elite. Expect tactical discipline, a compact defensive shape, and dangerous counter-attacks.</p>
<p><strong>Prediction:</strong> Based on current form and squad quality, WhoScored predicts a top-two finish for the favourites, with the final qualification spot being decided in a dramatic final matchday. Don't rule out a shock — World Cup group stages have a history of surprises.</p>`
  },
  groupE: {
    tag: 'ANALYSIS', tagClass: 'tag-analysis',
    title: 'World Cup 2026 Group E Preview & Prediction',
    byline: 'Tanmay Khanna · Today, 09:07',
    img: 'ASSEST/WC.jpg',
    body: `<p>Group E at the 2026 FIFA World Cup presents a fascinating tactical battle between tradition and ambition. This group features a former champion looking to recapture past glories alongside three hungry challengers who have spent years preparing for this moment.</p>
<p>The statistical analysis paints an interesting picture: the highest-rated side in the group has the best defensive record in qualifying, conceding an average of under 0.7 goals per game. However, their attack has shown occasional inconsistency against organised low-block defences — something at least two opponents in this group are expected to employ.</p>
<p>One of the dark horses in the group has the best xG (expected goals) rate among the four teams, suggesting they create high-quality chances even when the scoreboard doesn't fully reflect their dominance. Their midfield engine room has covered more ground per match than any team at this tournament's qualification phase.</p>
<p>Tactically, expect a mix of 4-3-3 and 3-5-2 formations as coaches adapt to different opposition. The team with the most versatile tactical approach is likely to benefit the most from the fluid nature of a group-stage schedule.</p>
<p><strong>Prediction:</strong> WhoScored's model gives a 68% chance of the top seed advancing as group winners, with a tightly contested race for second place. Expect at least one genuinely surprising result across the three matchdays.</p>`
  },
  groupD: {
    tag: 'WORLD CUP 2026', tagClass: 'tag-wc',
    title: 'World Cup 2026 Group D Preview & Prediction',
    byline: 'Tanmay Khanna · Today, 09:07',
    img: 'ASSEST/wc ball.jpg',
    body: `<p>If there is one group at the 2026 FIFA World Cup that has football fans genuinely baffled when predicting outcomes, it is Group D. Four nations separated by the thinnest of margins in quality, experience, and recent form — this group could realistically produce any two teams advancing to the Round of 16.</p>
<p>The group contains a South American powerhouse whose attacking trio is arguably the most lethal in the tournament, capable of dismantling any defensive setup on their best day. However, questions linger about their ability to recover when pressed by high-energy opponents in the opening exchanges.</p>
<p>Lining up against them is a European side built on relentless pressing and an electric transition game. Their average speed from regaining possession to shooting on goal in the qualifying phase was among the fastest of any team in the competition — a statistic that should concern every opponent in this group.</p>
<p>The remaining two teams represent two very different football philosophies: one a technically refined possession-based unit, the other a hardworking, organised side whose collective spirit consistently outperforms individual quality metrics.</p>
<p><strong>Prediction:</strong> Expect late drama in this group. WhoScored projects a final-day decider scenario with strong probabilities of all four teams still mathematically alive heading into their last group games. Goal difference could ultimately prove decisive.</p>`
  },
  neymar: {
    tag: 'WORLD CUP 2026', tagClass: 'tag-wc',
    title: 'Neymar got injured in training!',
    byline: 'Fabrizio Romano · Today, 09:07',
    img: 'ASSEST/fabrizio.jpg',
    body: `<p>Breaking news from Brazil's World Cup training camp — Neymar Jr. has suffered an injury during a routine training session today, casting serious doubt over his participation in the upcoming group stage fixtures at the 2026 FIFA World Cup.</p>
<p>Sources close to the Brazilian medical staff have confirmed that Neymar landed awkwardly following a challenge during a small-sided game this morning. He was immediately attended to by the team's physiotherapists and was seen leaving the training pitch on his own, though visibly in discomfort.</p>
<p>The Brazilian Football Confederation (CBF) is yet to release an official statement on the nature or severity of the injury. However, multiple insiders suggest that scans have been ordered and results are expected within the next 24 to 48 hours — a timeline that leaves the squad and millions of fans holding their breath.</p>
<p>Neymar's injury history has been a recurring concern throughout his career, with previous setbacks at World Cup tournaments having denied Brazil his services at crucial moments. The 32-year-old had appeared in excellent form throughout the qualifying campaign and Brazil's pre-tournament friendlies, renewing hope that this could finally be his year to lift the trophy.</p>
<p>Brazil head coach has remained cautious but optimistic in initial comments to the press: <em>"We are assessing the situation carefully. Neymar's wellbeing comes first, and we will have a clearer picture soon."</em> The full squad is fully aware of the situation and preparations continue with alternative tactical options being explored.</p>
<p>More updates to follow as this story develops. Stay with us for the latest. <strong>Here we go.</strong></p>`
  },
  indoFrance: {
    tag: 'PREVIEW', tagClass: 'tag-preview',
    title: 'Indonesia vs France Prediction & Match Preview',
    byline: 'Justin Lhaksana · Today, 09:07',
    img: 'ASSEST/jay.jpg',
    body: `<p>The moment Indonesian football fans have dreamed of is almost here. Garuda takes on Les Bleus in what promises to be one of the most emotionally charged matches of the entire 2026 FIFA World Cup group stage. For Indonesia, it is a historic clash that encapsulates the journey of a football nation finally arriving on the grandest stage.</p>
<p>France enter this match as the heavy favourites, ranked among the top three sides in the world and boasting a squad laden with Champions League winners and Ballon d'Or contenders. With Kylian Mbappé leading the line and a midfield of extraordinary depth, Didier Deschamps' side possess the firepower to overwhelm any opposition on any given night.</p>
<p>Yet Indonesia are not here simply to make up the numbers. Under their coaching setup that emphasises compact defending and swift vertical transitions, the Garuda have shown they can be difficult to break down and dangerous on the counter. Their cohesion, energy, and genuine belief have been evident throughout their qualifying journey — and that spirit will need to be at its absolute peak here.</p>
<p>The key battle will be in midfield. If Indonesia can win the battle for second balls and prevent France from playing through the lines with their usual fluency, they have a chance of making this a memorable contest. An organised defensive block, with wingers tracking back diligently, will be essential to limiting France's transition opportunities.</p>
<p>For Garuda supporters, the storyline could hardly be written better — and football has a beautiful habit of surprising those who underestimate the underdogs on a tournament stage.</p>
<p><strong>Prediction:</strong> France 2–0 Indonesia — but expect Garuda to make them work for it. History is being made regardless of the final score.</p>`
  }
};

function openNewsModal(key) {
  const d = newsData[key];
  if (!d) return;
  document.getElementById('news-modal-tag').textContent = d.tag;
  document.getElementById('news-modal-tag').className = 'news-modal-tag ' + d.tagClass;
  document.getElementById('news-modal-title').textContent = d.title;
  document.getElementById('news-modal-byline').textContent = d.byline;
  document.getElementById('news-modal-img').src = d.img;
  document.getElementById('news-modal-img').alt = d.title;
  document.getElementById('news-modal-body').innerHTML = d.body;
  document.getElementById('news-modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeNewsModal() {
  document.getElementById('news-modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeNewsModal();
});


const playerDB = {
  ole: {
    photo: 'ASSEST/ole.jpg', name: 'OLE ROMENY', subinfo: 'INDONESIA FORWARD · #10', number: '#10',
    matches: 10, goals: 4, assists: 3, rating: '8.21',
    minutes: 560, shots: 16, shotsOT: 7, pass: '72%', dribbles: '15 (61%)', yellow: 1, red: 0
  },
  vinicius: {
    photo: 'ASSEST/brazil.jpg', name: 'VINICIUS JR', subinfo: 'BRAZIL FORWARD · #7', number: '#7',
    matches: 9, goals: 6, assists: 6, rating: '8.74',
    minutes: 810, shots: 22, shotsOT: 11, pass: '81%', dribbles: '28 (68%)', yellow: 2, red: 0
  },
  yamal: {
    photo: 'ASSEST/spain.jpg', name: 'LAMINE YAMAL', subinfo: 'SPAIN FORWARD · #19', number: '#19',
    matches: 9, goals: 5, assists: 4, rating: '8.50',
    minutes: 770, shots: 18, shotsOT: 9, pass: '85%', dribbles: '21 (71%)', yellow: 0, red: 0
  },
  pedri: {
    photo: 'ASSEST/spain.jpg', name: 'PEDRI', subinfo: 'SPAIN MIDFIELDER · #8', number: '#8',
    matches: 9, goals: 2, assists: 5, rating: '8.12',
    minutes: 800, shots: 10, shotsOT: 4, pass: '91%', dribbles: '17 (76%)', yellow: 1, red: 0
  },
  thomhaye: {
    photo: 'ASSEST/INDO.jpg', name: 'THOM HAYE', subinfo: 'INDONESIA MIDFIELDER · #8', number: '#8',
    matches: 10, goals: 1, assists: 4, rating: '7.88',
    minutes: 730, shots: 8, shotsOT: 3, pass: '87%', dribbles: '11 (55%)', yellow: 2, red: 0
  },
  maarten: {
    photo: 'ASSEST/Maarten_Paes_2024.png', name: 'MAARTEN PAES', subinfo: 'INDONESIA GOALKEEPER · #1', number: '#1',
    matches: 10, goals: 0, assists: 0, rating: '8.40',
    minutes: 900, shots: 0, shotsOT: 0, pass: '68%', dribbles: '0 (0%)', yellow: 0, red: 0
  },
  ivar: {
    photo: 'ASSEST/ivar.jpg', name: 'IVAR JENNER', subinfo: 'INDONESIA MIDFIELDER · #14', number: '#14',
    matches: 10, goals: 3, assists: 2, rating: '7.95',
    minutes: 720, shots: 12, shotsOT: 5, pass: '84%', dribbles: '13 (58%)', yellow: 1, red: 0
  },
  kevin: {
    photo: 'ASSEST/kevin.jpg', name: 'KEVIN DIKS', subinfo: 'INDONESIA DEFENDER · #2', number: '#2',
    matches: 10, goals: 2, assists: 1, rating: '7.70',
    minutes: 850, shots: 6, shotsOT: 2, pass: '79%', dribbles: '8 (62%)', yellow: 2, red: 0
  }
};

function showPlayerStats(key) {
  const p = playerDB[key];
  if (!p) { showPage('page-player-stats'); return; }
  document.getElementById('ps-photo').src = p.photo;
  document.getElementById('ps-photo').alt = p.name;
  document.getElementById('ps-name').textContent = p.name;
  document.getElementById('ps-subinfo').textContent = p.subinfo;
  document.getElementById('ps-number').textContent = p.number;
  document.getElementById('ps-q-matches').textContent = p.matches;
  document.getElementById('ps-q-goals').textContent = p.goals;
  document.getElementById('ps-q-assists').textContent = p.assists;
  document.getElementById('ps-q-rating').textContent = p.rating;
  document.getElementById('ps-minutes').textContent = p.minutes;
  document.getElementById('ps-goals').textContent = p.goals;
  document.getElementById('ps-assists').textContent = p.assists;
  document.getElementById('ps-shots').textContent = p.shots;
  document.getElementById('ps-shots-ot').textContent = p.shotsOT;
  document.getElementById('ps-pass').textContent = p.pass;
  document.getElementById('ps-dribbles').textContent = p.dribbles;
  document.getElementById('ps-yellow').textContent = p.yellow;
  document.getElementById('ps-red').textContent = p.red;
  document.getElementById('ps-rating').textContent = p.rating;
  showPage('page-player-stats');
}


const scheduleData = {
  today: {
    wc: [
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'3', scoreA:'2', away:'ARGENTINA',   aClass:'t-argentina',   status:'87\'',  type:'live',  winner:'home' },
      { home:'NETHERLANDS',hClass:'t-netherlands',scoreH:'3', scoreA:'2', away:'FRANCE',      aClass:'t-france',     status:'FT',   type:'ft',    winner:'home' },
      { home:'PORTUGAL',  hClass:'t-portugal',   scoreH:'6', scoreA:'2', away:'BRAZIL',      aClass:'t-brazil',     status:'HT',   type:'ht',    winner:'home' },
      { home:'ENGLAND',   hClass:'',              scoreH:'2', scoreA:'0', away:'JAPAN',       aClass:'',             status:'FT',   type:'ft',    winner:'home' },
      { home:'ITALY',     hClass:'t-italy',      scoreH:'3', scoreA:'3', away:'SPAIN',       aClass:'t-spain',      status:'FT',   type:'ft',    winner:'draw' },
      { home:'BELGIUM',   hClass:'t-belgium',    scoreH:'3', scoreA:'0', away:'NORWAY',      aClass:'t-norway',     status:'FT',   type:'ft',    winner:'home' },
    ],
    friendly: [
      { home:'SAUDIA ARABIA',hClass:'',          scoreH:'3', scoreA:'2', away:'TURKEY',      aClass:'',             status:'FT',   type:'ft',    winner:'home' },
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'3', scoreA:'2', away:'JAPAN',       aClass:'',             status:'FT',   type:'ft',    winner:'home' },
      { home:'FRANCE',    hClass:'t-france',     scoreH:'6', scoreA:'2', away:'SPAIN',       aClass:'t-spain',      status:'FT',   type:'ft',    winner:'home' },
    ]
  },
  jun6: {
    wc: [
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'2', scoreA:'1', away:'NETHERLANDS', aClass:'t-netherlands',status:'FT',   type:'ft',    winner:'home' },
      { home:'BRAZIL',    hClass:'t-brazil',     scoreH:'3', scoreA:'0', away:'NORWAY',      aClass:'t-norway',     status:'FT',   type:'ft',    winner:'home' },
      { home:'SPAIN',     hClass:'t-spain',      scoreH:'1', scoreA:'1', away:'FRANCE',      aClass:'t-france',     status:'FT',   type:'ft',    winner:'draw' },
      { home:'ARGENTINA', hClass:'t-argentina',  scoreH:'4', scoreA:'1', away:'JAPAN',       aClass:'',             status:'FT',   type:'ft',    winner:'home' },
    ],
    friendly: [
      { home:'ITALY',     hClass:'t-italy',      scoreH:'2', scoreA:'0', away:'TURKEY',      aClass:'',             status:'FT',   type:'ft',    winner:'home' },
      { home:'ENGLAND',   hClass:'',             scoreH:'1', scoreA:'1', away:'BELGIUM',     aClass:'t-belgium',    status:'FT',   type:'ft',    winner:'draw' },
    ]
  },
  jun7: {
    wc: [
      { home:'FRANCE',    hClass:'t-france',     scoreH:'2', scoreA:'0', away:'BRAZIL',      aClass:'t-brazil',     status:'FT',   type:'ft',    winner:'home' },
      { home:'SPAIN',     hClass:'t-spain',      scoreH:'3', scoreA:'2', away:'INDONESIA',   aClass:'t-indo',       status:'FT',   type:'ft',    winner:'home' },
      { home:'PORTUGAL',  hClass:'t-portugal',   scoreH:'2', scoreA:'2', away:'NETHERLANDS', aClass:'t-netherlands',status:'FT',   type:'ft',    winner:'draw' },
      { home:'NORWAY',    hClass:'t-norway',     scoreH:'0', scoreA:'3', away:'ARGENTINA',   aClass:'t-argentina',  status:'FT',   type:'ft',    winner:'away' },
    ],
    friendly: [
      { home:'JAPAN',     hClass:'',             scoreH:'1', scoreA:'2', away:'ITALY',       aClass:'t-italy',      status:'FT',   type:'ft',    winner:'away' },
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'2', scoreA:'2', away:'BELGIUM',     aClass:'t-belgium',    status:'FT',   type:'ft',    winner:'draw' },
    ]
  },
  jun8: {
    wc: [
      { home:'BRAZIL',    hClass:'t-brazil',     scoreH:'',  scoreA:'',  away:'ARGENTINA',   aClass:'t-argentina',  status:'21:00',type:'up',    winner:'none' },
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'',  scoreA:'',  away:'FRANCE',      aClass:'t-france',     status:'18:00',type:'up',    winner:'none' },
      { home:'SPAIN',     hClass:'t-spain',      scoreH:'',  scoreA:'',  away:'PORTUGAL',    aClass:'t-portugal',   status:'15:00',type:'up',    winner:'none' },
    ],
    friendly: [
      { home:'ENGLAND',   hClass:'',             scoreH:'',  scoreA:'',  away:'NORWAY',      aClass:'t-norway',     status:'17:00',type:'up',    winner:'none' },
      { home:'ITALY',     hClass:'t-italy',      scoreH:'',  scoreA:'',  away:'NETHERLANDS', aClass:'t-netherlands',status:'19:30',type:'up',    winner:'none' },
    ]
  },
  jun9: {
    wc: [
      { home:'ARGENTINA', hClass:'t-argentina',  scoreH:'',  scoreA:'',  away:'NETHERLANDS', aClass:'t-netherlands',status:'20:00',type:'up',    winner:'none' },
      { home:'FRANCE',    hClass:'t-france',     scoreH:'',  scoreA:'',  away:'SPAIN',       aClass:'t-spain',      status:'17:00',type:'up',    winner:'none' },
      { home:'NORWAY',    hClass:'t-norway',     scoreH:'',  scoreA:'',  away:'PORTUGAL',    aClass:'t-portugal',   status:'21:30',type:'up',    winner:'none' },
      { home:'INDONESIA', hClass:'t-indo',       scoreH:'',  scoreA:'',  away:'BRAZIL',      aClass:'t-brazil',     status:'14:00',type:'up',    winner:'none' },
    ],
    friendly: [
      { home:'BELGIUM',   hClass:'t-belgium',    scoreH:'',  scoreA:'',  away:'JAPAN',       aClass:'',             status:'16:00',type:'up',    winner:'none' },
    ]
  },
  jun10: {
    wc: [
      { home:'SPAIN',     hClass:'t-spain',      scoreH:'',  scoreA:'',  away:'ARGENTINA',   aClass:'t-argentina',  status:'21:00',type:'up',    winner:'none' },
      { home:'BRAZIL',    hClass:'t-brazil',     scoreH:'',  scoreA:'',  away:'INDONESIA',   aClass:'t-indo',       status:'18:00',type:'up',    winner:'none' },
      { home:'FRANCE',    hClass:'t-france',     scoreH:'',  scoreA:'',  away:'PORTUGAL',    aClass:'t-portugal',   status:'15:00',type:'up',    winner:'none' },
    ],
    friendly: [
      { home:'ITALY',     hClass:'t-italy',      scoreH:'',  scoreA:'',  away:'NORWAY',      aClass:'t-norway',     status:'17:00',type:'up',    winner:'none' },
      { home:'NETHERLANDS',hClass:'t-netherlands',scoreH:'',scoreA:'',   away:'ENGLAND',     aClass:'',             status:'20:00',type:'up',    winner:'none' },
    ]
  }
};

function buildMatchRow(m, section) {
  const isLive  = m.type === 'live';
  const isUp    = m.type === 'up';
  const isDraw  = m.winner === 'draw';
  const hWin    = m.winner === 'home';
  const aWin    = m.winner === 'away';

  let statusHtml;
  if (isLive) {
    statusHtml = `<span class="status-live"><span class="live-dot"></span>${m.status}</span>`;
  } else if (m.type === 'ft') {
    statusHtml = `<span class="status-ft">FT</span>`;
  } else if (m.type === 'ht') {
    statusHtml = `<span class="status-ht">HT</span>`;
  } else {
    statusHtml = `<span style="font-size:11px;color:var(--text-dim);font-weight:600">${m.status}</span>`;
  }

  let scoreHtml;
  if (isUp) {
    scoreHtml = `<div class="score-block"><span class="score" style="color:var(--text-dim)">–</span></div>`;
  } else {
    const hCls = isDraw ? 'draw' : (hWin ? 'winner' : 'loser');
    const aCls = isDraw ? 'draw' : (aWin ? 'winner' : 'loser');
    scoreHtml = `<div class="score-block">
      <span class="score ${hCls}">${m.scoreH}</span>
      <span class="score-dash">–</span>
      <span class="score ${aCls}">${m.scoreA}</span>
    </div>`;
  }

  const onclick = isUp
    ? ''
    : `onclick="showMatchDetail('${m.home}','${m.hClass}','${m.scoreH}','${m.away}','${m.aClass}','${m.scoreA}','${m.status}','${m.type}','${section}')"`;

  return `<div class="match-row${isLive ? ' live-match' : ''}" ${onclick}>
    <div class="match-status">${statusHtml}</div>
    <div class="team-name home ${m.hClass}">${m.home}</div>
    ${scoreHtml}
    <div class="team-name away ${m.aClass}">${m.away}</div>
  </div>`;
}

function switchDate(btn, dateKey) {
  document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const data = scheduleData[dateKey];
  if (!data) return;

  const wcEl       = document.getElementById('wc-matches');
  const friendlyEl = document.getElementById('friendly-matches');
  const wcHeader   = document.getElementById('wc-section-header');
  const frHeader   = document.getElementById('friendly-section-header');


  if (data.wc && data.wc.length > 0) {
    wcEl.innerHTML = data.wc.map(m => buildMatchRow(m, 'WORLD CUP MATCH')).join('');
    wcHeader.style.display = '';
    wcEl.style.display = '';
  } else {
    wcHeader.style.display = 'none';
    wcEl.style.display = 'none';
  }


  if (data.friendly && data.friendly.length > 0) {
    friendlyEl.innerHTML = data.friendly.map(m => buildMatchRow(m, 'FRIENDLY MATCH')).join('');
    frHeader.style.display = '';
    friendlyEl.style.display = '';
  } else {
    frHeader.style.display = 'none';
    friendlyEl.style.display = 'none';
  }
}


function switchSearchTab(tab) {
  const isTeam = tab === 'team';
  document.getElementById('tab-team-btn').classList.toggle('active', isTeam);
  document.getElementById('tab-player-btn').classList.toggle('active', !isTeam);
  document.getElementById('search-team-panel').style.display = isTeam ? '' : 'none';
  document.getElementById('search-player-panel').style.display = isTeam ? 'none' : '';
  document.getElementById('search-nav-title').textContent = isTeam ? 'SEARCH TEAM' : 'SEARCH PLAYER';

  if (isTeam) { document.getElementById('search-team-input').value = ''; filterTeams(''); }
  else        { document.getElementById('search-player-input').value = ''; filterPlayers(''); }
}

function filterTeams(q) {
  const query = q.toLowerCase().trim();
  const items = document.querySelectorAll('#team-list .popular-item');
  let any = false;
  items.forEach(el => {
    const match = !query || el.dataset.name.includes(query);
    el.style.display = match ? '' : 'none';
    if (match) any = true;
  });
  document.getElementById('team-empty').style.display = any ? 'none' : '';
  document.getElementById('team-list').style.display = any ? '' : 'none';
}

function filterPlayers(q) {
  const query = q.toLowerCase().trim();
  const items = document.querySelectorAll('#player-list .popular-item');
  let any = false;
  items.forEach(el => {
    const match = !query || el.dataset.name.includes(query);
    el.style.display = match ? '' : 'none';
    if (match) any = true;
  });
  document.getElementById('player-empty').style.display = any ? 'none' : '';
  document.getElementById('player-list').style.display = any ? '' : 'none';
}

// DREAM XI FEATURE 

const DREAM_FORMATIONS = {
  '4-3-3': {
    rows: [
      { label: 'GK',  positions: ['GK'] },
      { label: 'DEF', positions: ['LB','CB','CB','RB'] },
      { label: 'MID', positions: ['CM','CM','CM'] },
      { label: 'FWD', positions: ['LW','ST','RW'] },
    ]
  },
  '4-4-2': {
    rows: [
      { label: 'GK',  positions: ['GK'] },
      { label: 'DEF', positions: ['LB','CB','CB','RB'] },
      { label: 'MID', positions: ['LM','CM','CM','RM'] },
      { label: 'FWD', positions: ['ST','ST'] },
    ]
  },
  '3-5-2': {
    rows: [
      { label: 'GK',  positions: ['GK'] },
      { label: 'DEF', positions: ['CB','CB','CB'] },
      { label: 'MID', positions: ['LM','CM','CM','CM','RM'] },
      { label: 'FWD', positions: ['ST','ST'] },
    ]
  }
};

const POS_ELIGIBLE = {
  GK:  ['GK'],
  CB:  ['CB','DEF'],
  LB:  ['LB','CB','DEF'],
  RB:  ['RB','CB','DEF'],
  CM:  ['CM','MID'],
  LM:  ['LM','CM','MID','LW'],
  RM:  ['RM','CM','MID','RW'],
  LW:  ['LW','LM','ST','MID'],
  RW:  ['RW','RM','ST','MID'],
  ST:  ['ST','LW','RW','FWD'],
};

const DREAM_PLAYERS = [
  // ── INDONESIA ──
  { id:'maarten',  name:'MAARTEN PAES',    short:'Paes',      pos:'GK',  img:'ASSEST/Maarten_Paes_2024.png', country:'Indonesia', rating:8.4, goals:0,  assists:0 },
  { id:'jay',      name:'JAY IDZES',       short:'Idzes',     pos:'CB',  img:'ASSEST/jay.jpg',               country:'Indonesia', rating:7.6, goals:1,  assists:0 },
  { id:'kevin',    name:'KEVIN DIKS',      short:'K.Diks',    pos:'RB',  img:'ASSEST/kevin.jpg',             country:'Indonesia', rating:7.5, goals:2,  assists:1 },
  { id:'verdonk',  name:'CALVIN VERDONK',  short:'Verdonk',   pos:'LB',  img:'ASSEST/verdonk.jpg',           country:'Indonesia', rating:7.2, goals:1,  assists:1 },
  { id:'ivar',     name:'IVAR JENNER',     short:'Jenner',    pos:'CM',  img:'ASSEST/ivar.jpg',              country:'Indonesia', rating:7.7, goals:3,  assists:2 },
  { id:'thomhaye', name:'THOM HAYE',       short:'T.Haye',    pos:'CM',  img:'ASSEST/INDO.jpg',              country:'Indonesia', rating:7.8, goals:1,  assists:4 },
  { id:'koci',     name:'EGY MAULANA',     short:'Egy',       pos:'LW',  img:'ASSEST/koci.jpg',              country:'Indonesia', rating:7.3, goals:2,  assists:2 },
  { id:'ole',      name:'OLE ROMENY',      short:'Romeny',    pos:'ST',  img:'ASSEST/ole.jpg',               country:'Indonesia', rating:8.1, goals:7,  assists:2 },
  // ── BRAZIL ──
  { id:'vinicius', name:'VINICIUS JR',     short:'Vinicius',  pos:'LW',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:8.4, goals:6,  assists:6 },
  { id:'rodrygo',  name:'RODRYGO',         short:'Rodrygo',   pos:'RW',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.8, goals:4,  assists:3 },
  { id:'paqueta',  name:'LUCAS PAQUETÁ',   short:'Paquetá',   pos:'CM',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.9, goals:3,  assists:5 },
  { id:'casemiro', name:'CASEMIRO',        short:'Casemiro',  pos:'CM',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.7, goals:1,  assists:2 },
  { id:'marquinhos',name:'MARQUINHOS',     short:'Marqui.',   pos:'CB',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.8, goals:1,  assists:0 },
  { id:'militao',  name:'MILITÃO',         short:'Militão',   pos:'CB',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.6, goals:0,  assists:0 },
  { id:'alisson',  name:'ALISSON',         short:'Alisson',   pos:'GK',  img:'ASSEST/brazil.jpg',            country:'Brazil',    rating:7.9, goals:0,  assists:0 },
  // ── SPAIN ──
  { id:'yamal',    name:'LAMINE YAMAL',    short:'Yamal',     pos:'RW',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:8.0, goals:5,  assists:3 },
  { id:'pedri',    name:'PEDRI',           short:'Pedri',     pos:'CM',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:7.9, goals:2,  assists:5 },
  { id:'morata',   name:'ÁLVARO MORATA',   short:'Morata',    pos:'ST',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:7.5, goals:4,  assists:1 },
  { id:'carvajal', name:'DANI CARVAJAL',   short:'Carvajal',  pos:'RB',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:7.4, goals:1,  assists:2 },
  { id:'laporte',  name:'AYMERIC LAPORTE', short:'Laporte',   pos:'CB',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:7.5, goals:0,  assists:0 },
  { id:'simon',    name:'UNAI SIMÓN',      short:'U.Simón',   pos:'GK',  img:'ASSEST/spain.jpg',             country:'Spain',     rating:7.3, goals:0,  assists:0 },
  // ── ARGENTINA ──
  { id:'messi',    name:'LIONEL MESSI',    short:'Messi',     pos:'RW',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:8.7, goals:5,  assists:7 },
  { id:'dimaria',  name:'DI MARÍA',        short:'Di María',  pos:'LW',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:7.6, goals:3,  assists:4 },
  { id:'depaularg',name:'DE PAUL',         short:'De Paul',   pos:'CM',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:7.8, goals:2,  assists:3 },
  { id:'enzo',     name:'ENZO FERNÁNDEZ',  short:'E.Fernánd', pos:'CM',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:7.7, goals:1,  assists:4 },
  { id:'romero',   name:'CRISTIAN ROMERO', short:'Romero',    pos:'CB',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:7.9, goals:1,  assists:0 },
  { id:'martinez', name:'LAUTARO MARTINEZ',short:'Lautaro',   pos:'ST',  img:'ASSEST/argen.jpg',             country:'Argentina', rating:8.2, goals:8,  assists:2 },
  { id:'dibu',     name:'EMILIANO MARTÍNEZ',short:'E.Martínez',pos:'GK', img:'ASSEST/argen.jpg',             country:'Argentina', rating:8.3, goals:0,  assists:0 },
  // ── FRANCE ──
  { id:'mbappe',   name:'KYLIAN MBAPPÉ',   short:'Mbappé',    pos:'ST',  img:'ASSEST/f.jpg',                 country:'France',    rating:8.5, goals:9,  assists:3 },
  { id:'griezmann',name:'GRIEZMANN',       short:'Griezmann', pos:'CM',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.9, goals:3,  assists:5 },
  { id:'tchouameni',name:'TCHOUAMÉNI',     short:'Tchouam.',  pos:'CM',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.7, goals:1,  assists:1 },
  { id:'hernandez',name:'T. HERNÁNDEZ',    short:'T.Hernánd', pos:'LB',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.6, goals:2,  assists:3 },
  { id:'kounderemp',name:'KOUNDE',         short:'Koundé',    pos:'RB',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.5, goals:0,  assists:2 },
  { id:'saliba',   name:'WILLIAM SALIBA',  short:'Saliba',    pos:'CB',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.8, goals:1,  assists:0 },
  { id:'maignan',  name:'MIKE MAIGNAN',    short:'Maignan',   pos:'GK',  img:'ASSEST/f.jpg',                 country:'France',    rating:7.9, goals:0,  assists:0 },

];

let dreamFormation = '4-3-3';
let dreamSquad = {};       
let dreamActiveSlot = null; 

function selectFormation(name, btn) {
  dreamFormation = name;
  dreamSquad = {};
  dreamActiveSlot = null;
  document.querySelectorAll('.dream-formation-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDreamPitch();
  renderDreamPool();
  updateDreamRating();
}

function renderDreamPitch() {
  const pitch = document.getElementById('dream-pitch');
  if (!pitch) return;
  const formation = DREAM_FORMATIONS[dreamFormation];

  let html = '';
  formation.rows.forEach((row, ri) => {
    html += `<div class="dream-row">`;
    row.positions.forEach((pos, ci) => {
      const key = `${ri}-${ci}`;
      const playerId = dreamSquad[key];
      const player = playerId ? DREAM_PLAYERS.find(p => p.id === playerId) : null;
      const isActive = dreamActiveSlot && dreamActiveSlot.key === key;
      if (player) {
        html += `<div class="dream-slot filled ${isActive ? 'active-slot' : ''}" onclick="selectSlot('${key}','${pos}')">
          <img class="dream-slot-avatar" src="${player.img}" alt="${player.short}" onerror="this.style.display='none'"/>
          <div class="dream-slot-name">${player.short}</div>
          <div class="dream-slot-rating">${player.rating}</div>
        </div>`;
      } else {
        html += `<div class="dream-slot empty ${isActive ? 'active-slot' : ''}" onclick="selectSlot('${key}','${pos}')">
          <div class="dream-slot-pos">${pos}</div>
          <div class="dream-slot-plus">+</div>
        </div>`;
      }
    });
    html += `</div>`;
  });
  pitch.innerHTML = html;
}

function selectSlot(key, pos) {
  dreamActiveSlot = { key, pos };
  renderDreamPitch();
  renderDreamPool(pos);
  const hint = document.getElementById('dream-pool-hint');
  if (hint) hint.textContent = `— picking ${pos}`;
}

function renderDreamPool(pos) {
  const pool = document.getElementById('dream-player-pool');
  if (!pool) return;
  if (!pos) {
    pool.innerHTML = '<div class="dream-pool-empty">Tap a position slot on the pitch to pick a player</div>';
    return;
  }
  const eligible = POS_ELIGIBLE[pos] || [pos];
  const usedIds = new Set(Object.values(dreamSquad));
 
  const sorted = [...DREAM_PLAYERS]
    .filter(p => eligible.some(e => p.pos === e || p.pos.includes(e)))
    .sort((a, b) => b.rating - a.rating);

  if (!sorted.length) {
    pool.innerHTML = '<div class="dream-pool-empty">No eligible players found</div>';
    return;
  }

  pool.innerHTML = sorted.map(p => {
    const inUse = usedIds.has(p.id) && dreamSquad[dreamActiveSlot?.key] !== p.id;
    const selected = dreamSquad[dreamActiveSlot?.key] === p.id;
    return `<div class="dream-player-card ${selected ? 'selected' : ''} ${inUse ? 'used' : ''}" onclick="${inUse ? '' : `pickPlayer('${p.id}')`}">
      <img class="dream-card-img" src="${p.img}" alt="${p.name}" onerror="this.style.display='none'"/>
      <div class="dream-card-info">
        <div class="dream-card-name">${p.name}</div>
        <div class="dream-card-sub">${p.pos} · <span class="dream-card-country">${p.country}</span></div>
        <div class="dream-card-stats">
          <span>⚽ ${p.goals}</span>
          <span>🅰 ${p.assists}</span>
        </div>
      </div>
      <div class="dream-card-rating ${p.rating >= 8.0 ? 'high' : p.rating >= 7.5 ? 'mid' : 'low'}">${p.rating}</div>
      ${inUse ? '<div class="dream-card-used-badge">In Squad</div>' : ''}
    </div>`;
  }).join('');
}

function pickPlayer(playerId) {
  if (!dreamActiveSlot) return;
  
  Object.keys(dreamSquad).forEach(k => {
    if (dreamSquad[k] === playerId) delete dreamSquad[k];
  });
  dreamSquad[dreamActiveSlot.key] = playerId;
  dreamActiveSlot = null;
  renderDreamPitch();
  renderDreamPool();
  updateDreamRating();
  const hint = document.getElementById('dream-pool-hint');
  if (hint) hint.textContent = '— tap a slot above first';
}

function updateDreamRating() {
  const el = document.getElementById('dream-team-rating');
  if (!el) return;
  const ids = Object.values(dreamSquad);
  if (!ids.length) { el.textContent = '—'; return; }
  const total = ids.reduce((sum, id) => {
    const p = DREAM_PLAYERS.find(x => x.id === id);
    return sum + (p ? p.rating : 0);
  }, 0);
  const avg = (total / ids.length).toFixed(2);
  el.textContent = avg;
 
  el.style.color = avg >= 8.0 ? 'var(--accent)' : avg >= 7.5 ? 'var(--gold)' : 'var(--text-primary)';
}

document.addEventListener('DOMContentLoaded', () => {
  renderDreamPitch();
});


const advancedPlayerDB = {
  ole: {
    metrics: { xG: 4.2, xA: 2.8, progPasses: 48, keyPasses: 22, pressures: 31, recoveries: 19 },
    radar:   { Passing: 68, Shooting: 82, Creativity: 71, Defending: 38, Dribbling: 76, Physical: 73 },
    trend:   [
      { opp:'ARG', rating: 8.8 },
      { opp:'NED', rating: 7.2 },
      { opp:'BRA', rating: 6.9 },
      { opp:'FRA', rating: 7.6 },
      { opp:'ESP', rating: 8.1 }
    ],
    strengths: ['Finishing Runs', 'Aerial Presence', 'Ball Hold-Up'],
    weaknesses: ['Defensive Tracking', 'Set Pieces', 'Left Foot Usage'],
    archetype: { name: 'Advanced Forward', icon: '⚡', desc: 'A goal-hungry striker who combines powerful physical play with intelligent movement in behind defensive lines.', traits: ['Goals', 'Pressing', 'Hold-Up', 'Aerial'] }
  },
  vinicius: {
    metrics: { xG: 5.1, xA: 5.6, progPasses: 62, keyPasses: 38, pressures: 44, recoveries: 28 },
    radar:   { Passing: 74, Shooting: 78, Creativity: 90, Defending: 42, Dribbling: 95, Physical: 68 },
    trend:   [
      { opp:'FRA', rating: 9.1 },
      { opp:'ARG', rating: 8.4 },
      { opp:'NOR', rating: 8.7 },
      { opp:'IDN', rating: 8.2 },
      { opp:'ITA', rating: 8.9 }
    ],
    strengths: ['Explosive Dribbling', 'Creative Flair', 'Key Passing'],
    weaknesses: ['Aerial Duels', 'Defensive Positioning', 'Consistency'],
    archetype: { name: 'Inverted Winger', icon: '🌪️', desc: 'A dynamite dribbler who cuts inside from the left, creating chaos with pace, skill, and unpredictability.', traits: ['Dribbling', 'Creativity', 'Speed', 'Pressing'] }
  },
  yamal: {
    metrics: { xG: 3.8, xA: 3.6, progPasses: 71, keyPasses: 41, pressures: 38, recoveries: 24 },
    radar:   { Passing: 82, Shooting: 72, Creativity: 93, Defending: 45, Dribbling: 89, Physical: 55 },
    trend:   [
      { opp:'BRA', rating: 8.6 },
      { opp:'POR', rating: 9.0 },
      { opp:'FRA', rating: 7.8 },
      { opp:'ARG', rating: 8.3 },
      { opp:'IDN', rating: 8.7 }
    ],
    strengths: ['Key Passing', 'Ball Progression', 'Press Resistance'],
    weaknesses: ['Aerial Duels', 'Defensive Positioning', 'Physicality'],
    archetype: { name: 'Playmaker', icon: '🎨', desc: 'A technically gifted creator who dictates tempo, threads impossible passes, and unlocks defences with vision beyond his years.', traits: ['Vision', 'Creativity', 'Dribbling', 'Ball Retention'] }
  },
  pedri: {
    metrics: { xG: 1.4, xA: 4.2, progPasses: 118, keyPasses: 55, pressures: 67, recoveries: 45 },
    radar:   { Passing: 93, Shooting: 58, Creativity: 88, Defending: 66, Dribbling: 82, Physical: 60 },
    trend:   [
      { opp:'BRA', rating: 8.2 },
      { opp:'NED', rating: 8.5 },
      { opp:'IDN', rating: 7.9 },
      { opp:'ARG', rating: 8.8 },
      { opp:'POR', rating: 8.1 }
    ],
    strengths: ['Key Passing', 'Ball Progression', 'Press Resistance'],
    weaknesses: ['Aerial Duels', 'Long Range Shooting', 'Power'],
    archetype: { name: 'Box-to-Box Midfielder', icon: '⚙️', desc: 'A relentless engine who covers every blade of grass, combining elite passing with the stamina to press and recover all game long.', traits: ['Passing', 'Work Rate', 'Press Resistance', 'Ball Recovery'] }
  },
  thomhaye: {
    metrics: { xG: 0.8, xA: 2.9, progPasses: 94, keyPasses: 31, pressures: 59, recoveries: 48 },
    radar:   { Passing: 87, Shooting: 45, Creativity: 74, Defending: 71, Dribbling: 66, Physical: 72 },
    trend:   [
      { opp:'ARG', rating: 8.0 },
      { opp:'NED', rating: 7.5 },
      { opp:'BRA', rating: 7.8 },
      { opp:'FRA', rating: 7.4 },
      { opp:'ESP', rating: 8.2 }
    ],
    strengths: ['Ball Recovery', 'Pass Distribution', 'Pressing'],
    weaknesses: ['Aerial Duels', 'Long Range Shooting', 'Final Third Impact'],
    archetype: { name: 'Ball-Playing Midfielder', icon: '🎯', desc: 'A disciplined deep midfielder who maintains possession under pressure and links defence to attack with precision and composure.', traits: ['Distribution', 'Recovery', 'Work Rate', 'Composure'] }
  },
  maarten: {
    metrics: { xG: 0.0, xA: 0.1, progPasses: 38, keyPasses: 4, pressures: 12, recoveries: 35 },
    radar:   { Passing: 68, Shooting: 10, Creativity: 22, Defending: 91, Dribbling: 15, Physical: 84 },
    trend:   [
      { opp:'ARG', rating: 8.4 },
      { opp:'NED', rating: 8.7 },
      { opp:'BRA', rating: 8.1 },
      { opp:'FRA', rating: 8.9 },
      { opp:'ESP', rating: 8.2 }
    ],
    strengths: ['Shot Stopping', 'Penalty Saves', 'Distribution'],
    weaknesses: ['Aerial Command', 'High Press Exposure', 'Cross Claims'],
    archetype: { name: 'Modern Sweeper-Keeper', icon: '🧤', desc: 'A commanding shot-stopper who acts as an extra outfielder, distributing quickly to initiate attacks from deep.', traits: ['Shot-Stopping', 'Distribution', 'Sweeping', 'Leadership'] }
  },
  ivar: {
    metrics: { xG: 2.1, xA: 1.8, progPasses: 76, keyPasses: 24, pressures: 55, recoveries: 52 },
    radar:   { Passing: 80, Shooting: 62, Creativity: 70, Defending: 75, Dribbling: 68, Physical: 79 },
    trend:   [
      { opp:'ARG', rating: 7.8 },
      { opp:'NED', rating: 8.1 },
      { opp:'BRA', rating: 7.5 },
      { opp:'FRA', rating: 8.0 },
      { opp:'ESP', rating: 8.3 }
    ],
    strengths: ['Ball Recovery', 'Progressive Carries', 'Defensive Duels'],
    weaknesses: ['Aerial Duels', 'Long Range Shooting', 'Key Pass Rate'],
    archetype: { name: 'Box-to-Box Midfielder', icon: '⚙️', desc: 'A dynamic all-action midfielder who excels at winning the ball back and immediately transitioning into dangerous forward positions.', traits: ['Stamina', 'Recovery', 'Driving', 'Duels'] }
  },
  kevin: {
    metrics: { xG: 1.2, xA: 0.9, progPasses: 55, keyPasses: 12, pressures: 28, recoveries: 38 },
    radar:   { Passing: 79, Shooting: 52, Creativity: 55, Defending: 82, Dribbling: 70, Physical: 80 },
    trend:   [
      { opp:'ARG', rating: 7.5 },
      { opp:'NED', rating: 7.8 },
      { opp:'BRA', rating: 7.2 },
      { opp:'FRA', rating: 7.6 },
      { opp:'ESP', rating: 8.0 }
    ],
    strengths: ['Defensive Positioning', 'Forward Overlapping', 'Recovery Runs'],
    weaknesses: ['Aerial Duels', 'Final Third Decision', 'Cross Accuracy'],
    archetype: { name: 'Attacking Full-Back', icon: '🏃', desc: 'A modern full-back who combines defensive solidity with the ability to drive forward and create width in the attacking phase.', traits: ['Overlapping', 'Defending', 'Crossing', 'Stamina'] }
  }
};

// Default for unlisted players
const defaultAdvanced = {
  metrics: { xG: 1.5, xA: 1.2, progPasses: 45, keyPasses: 18, pressures: 30, recoveries: 25 },
  radar:   { Passing: 70, Shooting: 60, Creativity: 65, Defending: 60, Dribbling: 62, Physical: 68 },
  trend:   [
    { opp:'M1', rating: 7.2 }, { opp:'M2', rating: 7.5 }, { opp:'M3', rating: 7.1 },
    { opp:'M4', rating: 7.8 }, { opp:'M5', rating: 7.4 }
  ],
  strengths: ['Work Rate', 'Tactical Awareness', 'Team Play'],
  weaknesses: ['Aerial Duels', 'Directness', 'Final Ball'],
  archetype: { name: 'Versatile Player', icon: '⭐', desc: 'A well-rounded player with qualities across multiple phases of play.', traits: ['Versatility', 'Tactical', 'Team Work'] }
};

function switchPlayerTab(tab, btn) {
  document.querySelectorAll('.player-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.player-tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('ptab-' + tab).classList.add('active');
}

function renderAdvMetrics(data) {
  const grid = document.getElementById('adv-metrics-grid');
  if (!grid) return;
  const m = data.metrics;
  const cells = [
    { val: m.xG.toFixed(2),  lbl: 'Expected Goals', sub: 'xG',  cls: 'gold',  pct: Math.min(m.xG * 14, 100) },
    { val: m.xA.toFixed(2),  lbl: 'Expected Assists', sub: 'xA', cls: 'blue',  pct: Math.min(m.xA * 16, 100) },
    { val: m.progPasses,     lbl: 'Progressive Passes', sub: '',  cls: '',      pct: Math.min(m.progPasses * 0.7, 100) },
    { val: m.keyPasses,      lbl: 'Key Passes',    sub: '',      cls: 'gold',  pct: Math.min(m.keyPasses * 2, 100) },
    { val: m.pressures,      lbl: 'Succ. Pressures', sub: '',    cls: 'blue',  pct: Math.min(m.pressures * 1.5, 100) },
    { val: m.recoveries,     lbl: 'Ball Recoveries', sub: '',    cls: '',      pct: Math.min(m.recoveries * 2.5, 100) },
  ];
  grid.innerHTML = cells.map(c => `
    <div class="adv-metric-cell">
      <div class="adv-metric-val ${c.cls}">${c.val}</div>
      <div class="adv-metric-lbl">${c.lbl}</div>
      <div class="adv-metric-bar"><div class="adv-metric-bar-fill" style="width:${c.pct}%"></div></div>
    </div>
  `).join('');
}

function renderAdvRadar(data) {
  const svg = document.getElementById('adv-radar-svg');
  if (!svg) return;
  const r = data.radar;
  const axes = Object.keys(r);
  const vals = Object.values(r);
  const cx = 150, cy = 145, maxR = 100;
  const n = axes.length;
  const angleStep = (Math.PI * 2) / n;
  const startAngle = -Math.PI / 2;

  function polarPt(i, pct, radius) {
    const angle = startAngle + i * angleStep;
    return { x: cx + Math.cos(angle) * radius * pct / 100, y: cy + Math.sin(angle) * radius * pct / 100 };
  }

  let gridSvg = '';
  [20, 40, 60, 80, 100].forEach(pct => {
    const pts = axes.map((_, i) => polarPt(i, pct, maxR));
    const d = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ') + 'Z';
    gridSvg += `<path d="${d}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>`;
  });


  axes.forEach((_, i) => {
    const pt = polarPt(i, 100, maxR);
    gridSvg += `<line x1="${cx}" y1="${cy}" x2="${pt.x}" y2="${pt.y}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
  });


  const avgPts = axes.map((_, i) => polarPt(i, 65, maxR));
  const avgD = avgPts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ') + 'Z';
  gridSvg += `<path d="${avgD}" fill="rgba(91,127,255,0.08)" stroke="rgba(91,127,255,0.3)" stroke-width="1" stroke-dasharray="4,3"/>`;

 
  const playerPts = vals.map((v, i) => polarPt(i, v, maxR));
  const playerD = playerPts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ') + 'Z';
  gridSvg += `<path d="${playerD}" fill="rgba(0,230,118,0.18)" stroke="#00e676" stroke-width="2"/>`;


  playerPts.forEach(p => {
    gridSvg += `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#00e676" stroke="var(--bg-card)" stroke-width="1.5"/>`;
  });


  axes.forEach((axis, i) => {
    const pt = polarPt(i, 120, maxR);
    const anchor = pt.x < cx - 5 ? 'end' : pt.x > cx + 5 ? 'start' : 'middle';
    gridSvg += `<text x="${pt.x}" y="${pt.y + 4}" text-anchor="${anchor}" font-size="10" font-weight="700" font-family="'Exo 2',sans-serif" fill="rgba(255,255,255,0.55)" letter-spacing="0.5">${axis}</text>`;

    const vpx = polarPt(i, vals[i], maxR);
    gridSvg += `<text x="${vpx.x}" y="${vpx.y - 6}" text-anchor="middle" font-size="9" font-weight="700" font-family="'Exo 2',sans-serif" fill="#00e676">${vals[i]}</text>`;
  });


  gridSvg += `
    <circle cx="18" cy="258" r="5" fill="rgba(0,230,118,0.18)" stroke="#00e676" stroke-width="1.5"/>
    <text x="28" y="262" font-size="9" fill="rgba(255,255,255,0.5)" font-family="'Exo 2',sans-serif">Player</text>
    <line x1="80" y1="258" x2="95" y2="258" stroke="rgba(91,127,255,0.5)" stroke-width="1.5" stroke-dasharray="4,3"/>
    <text x="100" y="262" font-size="9" fill="rgba(255,255,255,0.5)" font-family="'Exo 2',sans-serif">Average</text>`;

  svg.innerHTML = gridSvg;
}


function renderAdvTrend(data) {
  const trendSvg = document.getElementById('adv-trend-svg');
  const matchesEl = document.getElementById('adv-trend-matches');
  const summaryEl = document.getElementById('adv-trend-summary');
  if (!trendSvg || !matchesEl || !summaryEl) return;

  const matches = data.trend;
  const ratings = matches.map(m => m.rating);
  const n = matches.length;
  const padL = 20, padR = 20, padT = 14, padB = 10;
  const w = 320, h = 100;
  const usableW = w - padL - padR;
  const usableH = h - padT - padB;
  const minR = Math.min(...ratings) - 0.5;
  const maxR = Math.max(...ratings) + 0.5;

  function px(i) { return padL + (i / (n - 1)) * usableW; }
  function py(r) { return padT + usableH - ((r - minR) / (maxR - minR)) * usableH; }

  const pts = matches.map((m, i) => `${px(i)},${py(m.rating)}`);
  const areaD = `M${padL},${h - padB} L${pts.join(' L')} L${padL + usableW},${h - padB} Z`;


  const lineD = `M${pts.join(' L')}`;

  const first = ratings[0], last = ratings[n - 1];
  const diff = last - first;
  const trend = diff > 0.3 ? 'up' : diff < -0.3 ? 'down' : 'stable';
  const trendColor = trend === 'up' ? '#00e676' : trend === 'down' ? '#ff3d5a' : '#ffd700';

  let svgHtml = `
    <defs>
      <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${trendColor}" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="${trendColor}" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <path d="${areaD}" fill="url(#trendGrad)"/>
    <path d="${lineD}" fill="none" stroke="${trendColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;


  matches.forEach((m, i) => {
    const r = m.rating;
    const c = r >= 8.0 ? '#00e676' : r >= 7.5 ? '#ffd700' : '#ff3d5a';
    svgHtml += `<circle cx="${px(i)}" cy="${py(r)}" r="4" fill="${c}" stroke="rgba(13,17,23,0.8)" stroke-width="1.5"/>`;
  });

  trendSvg.innerHTML = svgHtml;


  matchesEl.innerHTML = matches.map((m, i) => {
    const r = m.rating;
    const c = r >= 8.0 ? 'var(--accent)' : r >= 7.5 ? 'var(--gold)' : 'var(--red)';
    return `<div class="adv-trend-match">
      <div class="adv-trend-dot" style="background:${c}; border-color:var(--bg-card)"></div>
      <div class="adv-trend-opp">${m.opp}</div>
      <div class="adv-trend-rating" style="color:${c}">${r.toFixed(1)}</div>
    </div>`;
  }).join('');

 
  const avg = (ratings.reduce((a, b) => a + b, 0) / n).toFixed(2);
  const trendIcon = trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';
  const trendMsg = trend === 'up' ? 'Form trending upward' : trend === 'down' ? 'Form declining recently' : 'Consistent performer';
  summaryEl.innerHTML = `
    <div class="adv-trend-arrow">${trendIcon}</div>
    <div class="adv-trend-text"><strong>${trendMsg}</strong> · Avg rating last 5 matches: <strong style="color:var(--accent)">${avg}</strong></div>`;
}


function renderAdvSW(data) {
  const el = document.getElementById('adv-sw-body');
  if (!el) return;
  const s = data.strengths.map(x => `<div class="adv-sw-item"><span class="adv-sw-icon green">✓</span>${x}</div>`).join('');
  const w = data.weaknesses.map(x => `<div class="adv-sw-item"><span class="adv-sw-icon red">✗</span>${x}</div>`).join('');
  el.innerHTML = `
    <div class="adv-sw-col">
      <div class="adv-sw-col-title green">Strengths</div>${s}
    </div>
    <div class="adv-sw-col">
      <div class="adv-sw-col-title red">Weaknesses</div>${w}
    </div>`;
}

function renderAdvArchetype(data, playerKey) {
  const el = document.getElementById('adv-archetype-body');
  const badgeEl = document.getElementById('adv-archetype-pos-badge');
  if (!el) return;
  const a = data.archetype;
  const posFromDB = playerDB[playerKey];
  const posText = posFromDB ? posFromDB.subinfo.split(' ')[1] || 'MID' : 'MID';
  if (badgeEl) badgeEl.textContent = posText;

  const chips = a.traits.map((t, i) =>
    `<span class="adv-trait-chip ${i === 0 ? 'highlight' : ''}">${t}</span>`
  ).join('');

  el.innerHTML = `
    <div class="adv-archetype-banner">
      <div class="adv-archetype-icon">${a.icon}</div>
      <div>
        <div class="adv-archetype-name">${a.name}</div>
        <div class="adv-archetype-desc">${a.desc}</div>
      </div>
    </div>
    <div class="adv-archetype-traits">${chips}</div>`;
}


function renderAllAdvanced(playerKey) {
  const data = advancedPlayerDB[playerKey] || defaultAdvanced;
  renderAdvMetrics(data);
  renderAdvRadar(data);
  renderAdvTrend(data);
  renderAdvSW(data);
  renderAdvArchetype(data, playerKey);
}


const _origShowPlayerStats = showPlayerStats;
showPlayerStats = function(key) {
  _origShowPlayerStats(key);

  document.querySelectorAll('.player-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.player-tab-panel').forEach(p => p.classList.remove('active'));
  const firstTab = document.querySelector('.player-tab');
  if (firstTab) firstTab.classList.add('active');
  const firstPanel = document.getElementById('ptab-overview');
  if (firstPanel) firstPanel.classList.add('active');

  renderAllAdvanced(key);
};
