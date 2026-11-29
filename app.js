const API_URL = "https://gazprix-votes.gazprix-2026.workers.dev";
const TURNSTILE_SITEKEY = "0x4AAAAAAGYYWPpAF0Sfx1JM";

const NOMINATIONS = [
  { id: "n1", title: "Участник года", participants: [
    { id: "n1p1", name: "Гилл Бейтс", img: "img/Гилл Бейтс.jpg" }, { id: "n1p2", name: "D-lerts", img: "img/D-lerts.jpg" },
    { id: "n1p3", name: " Dmitriy nuclear", img: "img/Dmitriy nuclear.jpg" }, { id: "n1p4", name: "Dockronic", img: "img/Dockronic.jpg" },
    { id: "n1p5", name: "FluffyAmoeba", img: "img/FluffyAmoeba.jpg" }, { id: "n1p6", name: "MalinKisel", img: "img/MalinKisel.jpg" },
    { id: "n1p7", name: "NekamenTverwy", img: "img/NekamenTverwy.jpg" }, { id: "n1p8", name: "NormiION", img: "img/NormiION.jpg" },
    { id: "n1p10", name: "Пашанатр3000", img: "img/Пашанатр3000.jpg" }, { id: "n1p11", name: "Qwartira", img: "img/Qwartira.jpg" }, 
	{ id: "n1p12", name: "Shadetrower", img: "img/Shadetrower.jpg" }, { id: "n1p14", name: "Снеговик из Сочи", img: "img/Снеговик из Сочи.jpg" },
    { id: "n1p15", name: "Urr Pradod", img: "img/Urr Pradod.jpg" }, { id: "n1p16", name: "Японский Петушара", img: "img/Японский Петушара.jpg" } ] },
	
  { id: "n3", title: "Художник года", participants: [
	{ id: "n3p1", name: "FifFifich", img: "img/FifFifich.jpg" }, { id: "n3p2", name: "Dockronic", img: "img/Dockronic.jpg" }, 
	{ id: "n3p3", name: "Linestars", img: "img/Linestars.jpg" }, { id: "n3p4", name: "Luchok2334", img: "img/Luchok2334.jpg" }, 
	{ id: "n3p5", name: "MalinKisel", img: "img/MalinKisel.jpg" }, { id: "n3p6", name: "Packodoo", img: "img/Packodoo.jpg" }, 
	{ id: "n3p7", name: "Red.vine23", img: "img/Red.vine23.jpg" }, { id: "n3p8", name: "Ray-EMZ", img: "img/Ray-EMZ.jpg" }, 
	{ id: "n3p9", name: "Rubave2200", img: "" }, { id: "n3p10", name: "Тафф", img: "img/Тафф.jpg" } ] },
	
  { id: "n7", title: "Редактор года", participants: [
    { id: "n7p1", name: "Den4ikGDBS228", img: "img/Den4ikGDBS228.jpg" }, { id: "n7p2", name: "Dmitriy nuclear", img: "img/Dmitriy nuclear.jpg" },
    { id: "n7p3", name: "KIRILLANCHISK", img: "img/KIRILLANCHISK.jpg" }, { id: "n7p4", name: "Лука Про", img: "img/Лука Про.jpg" },
    { id: "n7p5", name: "Пашанатр3000", img: "img/Пашанатр3000.jpg" }, { id: "n7p6", name: "Роман Фещенко", img: "img/Роман Фещенко.jpg" } ] },
	
  { id: "n4", title: "Модератор года", participants: [
    { id: "n4p1", name: "D-lerts", img: "img/D-lerts.jpg" }, { id: "n4p2", name: "Dmitriy nuclear", img: "img/Dmitriy nuclear.jpg" },
    { id: "n4p3", name: "Dockronic", img: "img/Dockronic.jpg" }, { id: "n4p4", name: "KIRILLANCHISK", img: "img/KIRILLANCHISK.jpg" },
    { id: "n4p5", name: "Лука Про", img: "img/Лука Про.jpg" }, { id: "n4p6", name: "Снеговик из Сочи", img: "img/Снеговик из Сочи.jpg" } ] },
	
  { id: "n2", title: "Игрок года", participants: [
    { id: "n2p1", name: "Astrix921", img: "img/Astrix921.jpg" }, { id: "n2p2", name: "D-lerts", img: "img/D-lerts.jpg" },
    { id: "n2p3", name: "KIRILLANCHISK", img: "img/KIRILLANCHISK.jpg" }, { id: "n2p4", name: "МаКов", img: "img/МаКов.jpg" },
	{ id: "n2p5", name: "Packodoo", img: "img/Packodoo.jpg" }, { id: "n2p6", name: "Urr Pradod", img: "img/Urr Pradod.jpg" } ] },
	
  { id: "n5", title: "Мемодел года", participants: [
    { id: "n5p1", name: "Крашнутый Дэррил", img: "img/Крашнутый Дэррил.jpg" }, { id: "n5p2", name: "NormiION", img: "img/NormiION.jpg" },
	{ id: "n5p3", name: "Рико бравл старс", img: "" }, { id: "n5p4", name: "Semon4ik", img: "img/Semon4ik.jpg" }, 
	{ id: "n5p5", name: "Снеговик из Сочи", img: "img/Снеговик из Сочи.jpg" }, { id: "n5p6", name: "Shadetrower", img: "img/Shadetrower.jpg" } ] },
	
  { id: "n6", title: "Клоун года", participants: [
    { id: "n6p1", name: "Astrix921", img: "img/Astrix921.jpg" }, { id: "n6p2", name: "EviEvita", img: "img/EviEvita.jpg" },
    { id: "n6p3", name: "Крашнутый Дэррил", img: "img/Крашнутый Дэррил.jpg" }, { id: "n6p4", name: "Эльф Макс", img: "img/Эльф Макс.jpg" } ] },
];

const SQUAD = [
  { name: "D-lerts", desc: "Гунер сквада", img: "img/D-lerts.jpg" },
  { name: "Dockronic", desc: "Основатель сквада", img: "img/Dockronic.jpg" },
  { name: "KIRILLANCHISK", desc: "Лицо сквада", img: "img/KIRILLANCHISK.jpg" },
  { name: "MalinKisel", desc: "Дизайнер сквада", img: "img/MalinKisel.jpg" },
  { name: "Пашанатр3000", desc: "Мозг сквада", img: "img/Пашанатр3000.jpg" },
  { name: "Urr Pradod", desc: "Аурафармер сквада", img: "img/Urr Pradod.jpg" },
];

const $ = id => document.getElementById(id);
const $noms = $("noms"), $send = $("send"), $toast = $("toast"), dlg = $("dlg");
let state = { mine: {}, sel: {}, locked: false };
const isDone = () => Object.keys(state.mine).length > 0;
const off = () => isDone() || state.locked;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function toast(t) { $toast.textContent = t; $toast.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => $toast.classList.remove("on"), 2800); }
const pic = (img, name) => img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<div class="ph" aria-hidden="true">${esc(name.slice(-1))}</div>`;

function deviceId() {
  let id = null;
  try { id = localStorage.getItem("gp_dev"); } catch {}
  if (!/^[a-f0-9]{32}$/.test(id || "")) id = (document.cookie.match(/(?:^|; )gp_dev=([a-f0-9]{32})/) || [])[1] || null;
  if (!id) id = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join("");
  try { localStorage.setItem("gp_dev", id); } catch {}
  document.cookie = `gp_dev=${id}; max-age=63072000; path=/; SameSite=Lax`;
  return id;
}
const DEV = deviceId();

async function load() {
  if (!API_URL) { try { state.mine = JSON.parse(localStorage.getItem("gp_demo2")) || {}; } catch { state.mine = {}; } return; }
  try {
    const d = await (await fetch(`${API_URL}/votes?d=${DEV}`)).json();
    state.mine = d.mine || {}; state.locked = !!d.locked;
  } catch { toast("Не удалось загрузить данные"); }
}
async function send(votes, cf) {
  if (!API_URL) return localStorage.setItem("gp_demo2", JSON.stringify(votes));
  const r = await fetch(API_URL + "/vote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ votes, dev: DEV, cf }) });
  if (r.status === 409) throw "already";
  if (r.status === 403) throw "captcha";
  if (!r.ok) throw "fail";
}

function card(n, p) {
  const done = isDone(), on = (done ? state.mine : state.sel)[n.id] === p.id;
  return `<button class="card${on ? " sel" : ""}" data-nom="${n.id}" data-part="${p.id}" aria-pressed="${on}" ${off() ? "disabled" : ""} aria-label="${esc(n.title)}: ${esc(p.name)}">
    <span class="im">${pic(p.img, p.name)}${on ? `<span class="badge">${done ? "выбран" : "выбрать"}</span>` : ""}</span><span class="name">${esc(p.name)}</span></button>`;
}
function renderSend() {
  const n = Object.keys(state.sel).length, t = NOMINATIONS.length;
  $send.innerHTML = isDone() ? `<span>Результат отправлен. Изменить его нельзя.</span>`
    : state.locked ? `<span>Ты уже голосовал с этого устройства или IP.</span>`
    : `<span>Выбрано ${n} из ${t}</span><button class="btn" id="sendBtn" ${n < t ? "disabled" : ""}>Отправить результат</button>`;
}
function render() {
  $noms.innerHTML = NOMINATIONS.map(n => `<section class="nom" aria-labelledby="t-${n.id}">
    <header class="nh"><h2 id="t-${n.id}">${esc(n.title)}</h2>${isDone() ? '<span class="meta">голос принят</span>' : ""}</header>
    ${n.desc ? `<p class="desc">${esc(n.desc)}</p>` : ""}
    <div class="grid">${n.participants.map(p => card(n, p)).join("")}</div></section>`).join("");
  renderSend();
}
$("squad").innerHTML = SQUAD.map(m => `<article class="sq"><div class="pic">${pic(m.img, m.name)}</div><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p></article>`).join("");

$noms.addEventListener("click", e => {
  const b = e.target.closest(".card"); if (!b || off()) return;
  state.sel[b.dataset.nom] = b.dataset.part;
  b.closest(".nom").querySelectorAll(".card").forEach(c => {
    const on = c === b; c.classList.toggle("sel", on); c.setAttribute("aria-pressed", on);
    c.querySelector(".badge")?.remove();
    if (on) c.querySelector(".im").insertAdjacentHTML("beforeend", '<span class="badge">выбран</span>');
  });
  renderSend();
});

let tsId = null, cf = "";
const useTs = () => API_URL && TURNSTILE_SITEKEY;
function resetTs() { cf = ""; if (tsId !== null && window.turnstile) turnstile.reset(tsId); }

$send.addEventListener("click", e => {
  if (!e.target.closest("#sendBtn")) return;
  $("sum").innerHTML = NOMINATIONS.map(n => `<li><b>${esc(n.title)}:</b> ${esc(n.participants.find(p => p.id === state.sel[n.id]).name)}</li>`).join("");
  const yes = $("yes");
  if (useTs()) {
    if (!window.turnstile) return toast("Не загрузилась проверка. Обнови страницу");
    yes.disabled = true;
    if (tsId === null) tsId = turnstile.render("#ts", {
      sitekey: TURNSTILE_SITEKEY, theme: "dark",
      callback: t => { cf = t; yes.disabled = false; },
      "expired-callback": () => { cf = ""; yes.disabled = true; },
      "error-callback": () => toast("Проверка не пройдена, попробуй ещё раз"),
    });
    else resetTs();
  }
  dlg.showModal();
});
$("no").onclick = () => dlg.close();
$("yes").onclick = async () => {
  const y = $("yes"); y.disabled = true;
  try { await send(state.sel, cf); toast("Результат отправлен"); }
  catch (err) {
    toast(err === "already" ? "Ты уже голосовал с этого устройства или IP"
      : err === "captcha" ? "Проверка не пройдена, попробуй ещё раз" : "Ошибка, попробуй ещё раз");
  }
  resetTs(); dlg.close(); await load(); render(); y.disabled = false;
};

const logo = document.querySelector(".logo");
logo.classList.add("g"); setTimeout(() => logo.classList.remove("g"), 900);
load().then(render);
