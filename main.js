const byId = (id) => document.getElementById(id);
const pet = byId("pet");
const phrases = [
  "哎呀，叶子要歪啦。",
  "嘿嘿，你也歇一会儿吧。",
  "给你留了窗边的位置。",
  "今天过得怎么样呀？",
];
let taps = 0;
let timer;
pet.addEventListener("click", () => {
  byId("greeting").textContent = phrases[taps++ % phrases.length];
  pet.classList.add("patted");
  clearTimeout(timer);
  timer = setTimeout(() => pet.classList.remove("patted"), 1700);
});

const examples = [
  [byId("question").textContent, byId("response").textContent],
  [
    "上次说的建筑摄影，接着聊聊？",
    "你说想拍倒影嘛。我有点好奇，雨后路面上的楼，会不会比水里的更有意思？",
  ],
  [
    "怎么突然对建筑感兴趣了？",
    "本来只想学怎么画光。看着看着，反倒想弄明白，同一扇窗早晚怎么会差那么多。",
  ],
];
const choices = [...document.querySelectorAll(".samples button")];
choices.forEach((button, i) => {
  button.addEventListener("click", () => {
    choices.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    byId("question").textContent = examples[i][0];
    byId("response").textContent = examples[i][1];
  });
});

const scenes = [
  [
    "drink",
    "捧着茶",
    "08:20",
    "记忆与问候",
    byId("line").textContent,
    byId("detail").textContent,
    "#edf1df",
  ],
  [
    "draw",
    "在画画",
    "10:15",
    "桌面陪伴",
    "“你写你的，我画我的。”",
    "把小满拖到屏幕边上，她就只露出半张脸和一株小芽。鼠标停一会儿，她就探出身子。点开小气泡，和她聊两句。",
    "#f7ebd6",
  ],
  [
    "work",
    "在用电脑",
    "11:50",
    "定时提醒",
    "“说好要起来走走的，走吧？”",
    "随口说一句「十分钟后提醒我站起来」。只要应用在运行，到了时间小满就会提醒你。想听到她的声音，也能打开语音播报。",
    "#e2ede5",
  ],
  [
    "out",
    "带着相机出门",
    "15:30",
    "独立生活",
    "“今天想去巷口画那家小店。”",
    "小满有自己的作息、朋友和计划。今天没画好的光影，可能让她明天想带相机出门。你推荐的书，她也可能先放一放。",
    "#f7e7d9",
  ],
  [
    "music",
    "在听音乐",
    "17:45",
    "语音对话",
    "“到家啦？让我听听你的声音。”",
    "戴上耳机，和小满打个语音电话。你开口时可以打断她。坐在地铁上不方便说话，也能打字给她，听她用语音回答。",
    "#f2e6df",
  ],
  [
    "read",
    "在看书",
    "20:40",
    "探索手记",
    "“本来想学画光，结果迷上了建筑。”",
    "开启现实探索后，小满有时会顺着自己的兴趣查资料。翻开她愿意分享的手记，看看她的想法从哪儿来，再一起聊下去。",
    "#efe9d5",
  ],
  [
    "sleep",
    "趴在桌上睡觉",
    "23:10",
    "晚安与免打扰",
    "“剩下的，明天再聊吧。”",
    "到免打扰时间，小满会暂停主动问候。你安排的定时提醒仍会送达。明早打开聊天，那句没说完的话还留在那里。",
    "#e5e9f0",
  ],
];
const tabs = [...document.querySelectorAll(".tabs button")];
let index = 0;
function showScene(n) {
  index = (n + scenes.length) % scenes.length;
  const [file, alt, time, topic, title, text, tint] = scenes[index];
  byId("scene").src = "assets/" + file + ".webp";
  byId("scene").alt = alt + "的小满";
  byId("moment").textContent = time;
  byId("topic").textContent = topic;
  byId("line").textContent = title;
  byId("detail").textContent = text;
  byId("diary").style.backgroundColor = tint;
  tabs.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === index)),
  );
}
tabs.forEach((button, i) => {
  button.addEventListener("click", () => showScene(i));
  button.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    showScene(i + (e.key === "ArrowRight" ? 1 : -1));
    tabs[index].focus();
  });
});
byId("prev").onclick = () => showScene(index - 1);
byId("next").onclick = () => showScene(index + 1);
const menu = byId("menu");
const toggle = (open) => {
  byId("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggle(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggle(false);
    menu.focus();
  }
});
function expand(id) {
  const panel = byId(id.slice(1));
  if (panel?.tagName === "DETAILS") panel.open = true;
}
for (const a of document.querySelectorAll('a[href^="#"]')) {
  a.addEventListener("click", () => expand(a.hash));
}
window.addEventListener("hashchange", () => expand(location.hash));
expand(location.hash);
