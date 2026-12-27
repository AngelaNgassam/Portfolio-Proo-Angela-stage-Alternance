const $ = (i) => document.getElementById(i),
  R = document.documentElement,
  RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
R.classList.add("js");
let still = RM;
$("theme").onclick = () => {
  const d = R.dataset.theme
    ? R.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;
  R.dataset.theme = d ? "light" : "dark";
  try {
    localStorage.setItem("t", R.dataset.theme);
  } catch (e) {}
};
const svg = document.querySelector("#loop svg");
function pause(v) {
  still = v;
  R.classList.toggle("still", v);
  v ? svg.pauseAnimations() : svg.unpauseAnimations();
  $("anim").textContent = v ? "▶" : "⏸";
  $("anim").setAttribute("aria-pressed", v);
  $("anim").setAttribute(
    "aria-label",
    v ? "Relancer les animations" : "Mettre les animations en pause",
  );
}
if (RM) {
  pause(true);
  $("dot").remove();
}
$("anim").onclick = () => pause(!still);
const li = (a) =>
  '<ul class="tags">' + a.map((x) => "<li>" + x + "</li>").join("") + "</ul>";
/* boucle */
const S = [
  [
    "Planifier",
    "d",
    14,
    22,
    "Je recueille les besoins et je rédige le cahier des charges.",
    ["Jira", "UML", "Figma"],
  ],
  [
    "Coder",
    "d",
    31,
    14,
    "J’écris des applications web et mobiles et des API REST.",
    ["JavaScript", "Python", "C#", "C++", "PHP", "React", "Flutter"],
  ],
  [
    "Construire",
    "d",
    31,
    86,
    "Je conteneurise pour que l’application tourne partout de la même façon.",
    ["Docker", "Docker Desktop"],
  ],
  [
    "Tester",
    "d",
    14,
    78,
    "Je vérifie le code et les API avant de livrer.",
    ["Postman", "Tests automatisés", "SonarCloud"],
  ],
  [
    "Publier",
    "o",
    69,
    14,
    "Je versionne et je publie les images.",
    ["Git/GitHub", "Docker Hub"],
  ],
  [
    "Déployer",
    "o",
    86,
    22,
    "J’automatise la chaîne de livraison.",
    ["CI/CD", "GitHub Actions"],
  ],
  [
    "Exploiter",
    "o",
    86,
    78,
    "Je travaille sur des systèmes Linux.",
    ["Linux (Debian)"],
  ],
  [
    "Superviser",
    "o",
    69,
    86,
    "J’ai des notions de supervision, que j’approfondis.",
    ["Prometheus", "Grafana", "Kibana"],
  ],
];
let cur = 0,
  auto = true;
const bt = S.map((s, i) => {
  const b = document.createElement("button");
  b.className = "st";
  b.textContent = s[0];
  b.style.cssText = `left:${s[2]}%;top:${s[3]}%;--c:var(--${s[1] == "d" ? "dev" : "ops"})`;
  b.onclick = () => {
    auto = false;
    step(i);
  };
  $("loop").appendChild(b);
  return b;
});
function step(i) {
  cur = i;
  const s = S[i];
  bt.forEach((b, j) => b.setAttribute("aria-pressed", i == j));
  $("out").setAttribute("aria-live", auto ? "off" : "polite");
  $("out").style.setProperty("--c", `var(--${s[1] == "d" ? "dev" : "ops"})`);
  $("out").innerHTML = `<h3>${s[0]}</h3><p>${s[4]}</p>${li(s[5])}`;
}
step(0);
setInterval(() => {
  if (auto && !still) step((cur + 1) % 8);
}, 3000);
/* projets */
const P = [
  [
    "appsa_backend",
    "ops dev",
    "big",
    "Cloud / DevOps",
    "Backend Laravel conteneurisé, contrôlé à chaque modification par un pipeline avant publication.",
    ["Laravel", "MySQL", "Docker", "Nginx", "GitHub Actions"],
    [
      "Code poussé sur GitHub",
      "Tests automatisés",
      "Analyse de sécurité",
      "Contrôle qualité",
      "Image publiée sur Docker Hub",
    ],
    "appsa_backend",
  ],
  [
    "appcs_laravel",
    "ops dev",
    "big",
    "Cloud / DevOps",
    "Application web livrée automatiquement, du commit à l’hébergement o2switch.",
    ["Laravel", "Angular", "MySQL", "Docker", "SonarCloud"],
    [
      "Vérification du style",
      "Tests MySQL",
      "Analyse SonarCloud",
      "Build Angular",
      "Docker Hub",
      "Mise en ligne o2switch",
    ],
    "appcs_laravel",
  ],
  [
    "CliniqueStock",
    "dev",
    "",
    "Application web",
    "Gestion des stocks de médicaments avec suivi FIFO et alertes.",
    ["Django REST", "React", "TypeScript", "PostgreSQL", "Docker"],
    [
      "Mouvements FIFO",
      "Alertes de stock",
      "Alertes de péremption",
      "Génération de PDF",
    ],
    "cliniquestock",
  ],
  [
    "BelgoLink",
    "dev",
    "",
    "Application mobile, stage",
    "Relie les éleveurs au personnel de BELGOCAM. Projet retenu par l’entreprise.",
    ["Flutter", "Node.js", "MongoDB Atlas", "API Gemini"],
    [
      "Cahier des charges",
      "Modélisation UML",
      "Maquettes Figma",
      "API REST",
      "Chatbot Gemini",
    ],
    "Belgolink",
  ],
  [
    "SGEE",
    "dev",
    "",
    "Projet fil rouge",
    "Automatiser et sécuriser l’inscription académique des étudiants.",
    ["Django REST", "React"],
    ["Collecte", "Vérification", "Inscription", "Documents officiels"],
    "frontendfilrouge",
  ],
  [
    "Jeux en C#",
    "dev",
    "",
    "Programmation",
    "Jeu du numéro porte-bonheur et CasinoGame.",
    ["C#"],
    null,
    null,
  ],
];
$("grid").innerHTML = P.map(
  (p, i) =>
    `<article class="pj ${p[2]} ${p[1].startsWith("ops") ? "ops" : ""}" data-t="${p[1]}"><p class="k">${p[3]}</p><h3>${p[0]}</h3><p>${p[4]}</p>${li(p[5])}${p[6] ? `<ol class="pipe" id="s${i}" hidden>${p[6].map((x) => "<li>" + x + "</li>").join("")}</ol><div class="acts"><button aria-expanded="false" aria-controls="s${i}">▶ Voir les étapes</button><a href="https://github.com/AngelaNgassam/${p[7]}">Code de ${p[0]}</a></div>` : ""}</article>`,
).join("");
$("grid").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const o = $(b.getAttribute("aria-controls")),
    open = o.hidden;
  o.hidden = !open;
  b.setAttribute("aria-expanded", open);
  b.textContent = open ? "Masquer les étapes" : "▶ Voir les étapes";
  [...o.children].forEach((x, j) => {
    x.classList.remove("ok");
    if (open)
      setTimeout(() => x.classList.add("ok"), still ? 0 : 250 + j * 330);
  });
};
$("seg").onclick = (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  [...$("seg").children].forEach((b) =>
    b.setAttribute("aria-pressed", b == e.target),
  );
  const go = () =>
    document
      .querySelectorAll(".pj")
      .forEach((c) => (c.hidden = f != "all" && !c.dataset.t.includes(f)));
  document.startViewTransition && !still
    ? document.startViewTransition(go)
    : go();
};
$("sk").innerHTML = [
  ["Langages", "Python,JavaScript,C#,C++,PHP,HTML/CSS"],
  ["Front-end et mobile", "React,Flutter"],
  ["Back-end et API", "Node.js,ASP.NET,Django REST Framework,API REST"],
  ["Bases de données", "MySQL,PostgreSQL,MongoDB"],
  ["Cloud et DevOps", "CI/CD,GitHub Actions,Docker,Docker Hub,SonarCloud"],
  [
    "Systèmes et supervision",
    "Linux (Debian),Prometheus (notions),Grafana (notions),Kibana (notions)",
  ],
  ["Gestion de projet", "Git/GitHub,Jira,UML (Visual Paradigm)"],
  ["Outils", "Docker Desktop,Postman,VS Code,Visual Studio,Figma,WAMP"],
]
  .map((g) => `<div><h3>${g[0]}</h3>${li(g[1].split(","))}</div>`)
  .join("");
$("tl").insertAdjacentHTML(
  "beforeend",
  [
    [
      "Depuis septembre 2026",
      "Cycle préparatoire ingénieur informatique",
      "CESI, École d’ingénieurs, Nancy",
    ],
    [
      "Octobre 2025 à juin 2026",
      "Bachelor en développement web Full Stack",
      "Université de Limoges, formation délocalisée à l’IUC, Douala",
    ],
    [
      "Juin à septembre 2025",
      "Stage : développeuse d’applications mobiles",
      "BELGOCAM, Douala",
    ],
    [
      "Octobre 2023 à juillet 2025",
      "DEC en programmation et applications mobiles",
      "CCNB (Canada), formation délocalisée à l’IUC, Douala",
    ],
    [
      "13 juin 2023",
      "ILEAD Global Youth",
      "Développement personnel et leadership",
    ],
  ]
    .map((x) => `<li><time>${x[0]}</time><h3>${x[1]}</h3><p>${x[2]}</p></li>`)
    .join(""),
);
$("copy").onclick = () =>
  navigator.clipboard.writeText("angela.ngassam@outlook.fr").then(
    () => ($("msg").textContent = "Adresse copiée."),
    () =>
      ($("msg").textContent =
        "Copie impossible. Adresse : angela.ngassam@outlook.fr"),
  );
/* effets */
document.querySelectorAll(".pj").forEach(
  (c) =>
    (c.onpointermove = (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", e.clientX - r.left + "px");
      c.style.setProperty("--y", e.clientY - r.top + "px");
    }),
);
$("ph").onpointermove = (e) => {
  if (still) return;
  const r = $("ph").getBoundingClientRect();
  $("tilt").style.transform =
    `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 24}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 24}deg)`;
};
$("ph").onpointerleave = () => ($("tilt").style.transform = "");
const scr = () => {
  $("bar").style.transform =
    `scaleX(${scrollY / (R.scrollHeight - innerHeight || 1)})`;
  const r = $("tl").getBoundingClientRect();
  $("draw").style.transform =
    `scaleY(${Math.max(0, Math.min(1, (innerHeight * 0.75 - r.top) / r.height))})`;
};
addEventListener("scroll", scr, { passive: true });
scr();
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("on");
        io.unobserve(e.target);
      }
    }),
  { rootMargin: "0px 0px -40px" },
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));
/* réseau */
const cv = $("net"),
  x = cv.getContext("2d");
let W,
  H,
  N = [],
  m = { x: -999, y: -999 };
function size() {
  W = cv.width = cv.offsetWidth;
  H = cv.height = cv.offsetHeight;
  N = Array.from({ length: Math.min(70, (W / 18) | 0) }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    a: (Math.random() - 0.5) * 0.35,
    b: (Math.random() - 0.5) * 0.35,
  }));
}
size();
addEventListener("resize", size);
cv.parentNode.onpointermove = (e) => {
  const r = cv.getBoundingClientRect();
  m = { x: e.clientX - r.left, y: e.clientY - r.top };
};
(function draw() {
  x.clearRect(0, 0, W, H);
  const c = getComputedStyle(R).getPropertyValue("--dev");
  x.fillStyle = x.strokeStyle = c;
  N.forEach((n, i) => {
    if (!still) {
      n.x = (n.x + n.a + W) % W;
      n.y = (n.y + n.b + H) % H;
    }
    x.globalAlpha = 0.45;
    x.beginPath();
    x.arc(n.x, n.y, 2, 0, 7);
    x.fill();
    [...N.slice(i + 1), m].forEach((o) => {
      const d = Math.hypot(n.x - o.x, n.y - o.y);
      if (d < 120) {
        x.globalAlpha = (1 - d / 120) * 0.3;
        x.beginPath();
        x.moveTo(n.x, n.y);
        x.lineTo(o.x, o.y);
        x.stroke();
      }
    });
  });
  requestAnimationFrame(draw);
})();
