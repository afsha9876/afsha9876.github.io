// ===== 1. EDIT YOUR LINKS HERE (empty ones stay hidden) =====
const CONFIG = {
  email: "rehmateafsha@gmail.com",     // "yourname@gmail.com"
  phone: "+91 XXXXXXXXXX",     // "+91XXXXXXXXXX" (paste your number inside the quotes)
  github: "https://github.com/afsha9876",    // "https://github.com/your-username"
  linkedin: "https://linkedin.com/in/rehmate-afsha-636164384",  // "https://linkedin.com/in/your-profile"
  resume: ""     // "resume.pdf" after you upload the file
};

// ===== 2. EDIT YOUR PROJECTS HERE =====
// type: "java", "react" or "other". Put the repo URL in link.
const PROJECTS = [
  { name: "HireHub (in progress)", type: "java", text: "Job portal backend with secure login.", tech: ["Spring Boot", "JWT", "PostgreSQL"], link: "" },
  { name: "Banking Application", type: "java", text: "Banking app with a relational database layer.", tech: ["Spring Boot", "PostgreSQL", "JPA/Hibernate"], link: "" },
  { name: "ShopEase", type: "react", text: "E-commerce app with routing and shared state.", tech: ["React", "React Router", "Context API"], link: "" },
  { name: "Real Estate Management", type: "java", text: "System for managing real estate records.", tech: ["Java", "MySQL"], link: "" },
  { name: "FinTrack", type: "other", text: "Finance tracking project.", tech: [], link: "" },
  { name: "Cam Defender", type: "other", text: "Android application.", tech: ["Android"], link: "" }
];

const $ = (id) => document.getElementById(id);

// Project cards and filters
function showProjects(filter) {
  $("projectGrid").innerHTML = PROJECTS
    .filter((p) => filter === "all" || p.type === filter)
    .map((p) => `<article class="card">
      <h4>${p.name}</h4><p>${p.text}</p>
      <ul class="tags">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
      ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">View code →</a>` : ""}
    </article>`)
    .join("");
}
showProjects("all");
$("projectCount").textContent = PROJECTS.length;

$("filters").addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("active", b === button));
  showProjects(button.dataset.filter);
});

// Contact buttons and resume
[["Email me", CONFIG.email && `mailto:${CONFIG.email}`], ["Call me", CONFIG.phone && `tel:${CONFIG.phone.replace(/\s/g, "")}`], ["GitHub", CONFIG.github], ["LinkedIn", CONFIG.linkedin]]
  .filter(([, url]) => url)
  .forEach(([label, url]) => {
    const a = Object.assign(document.createElement("a"), { textContent: label, href: url, className: "btn" });
    $("socials").appendChild(a);
  });
if (CONFIG.resume) {
  $("resumeLink").href = CONFIG.resume;
  $("resumeLink").hidden = false;
}

// Typing effect
const roles = ["Java Developer", "Spring Boot Developer", "Full Stack Developer"];
let role = 0, length = 0, deleting = false;
function type() {
  const word = roles[role];
  length += deleting ? -1 : 1;
  $("typing").textContent = word.slice(0, length);
  let delay = deleting ? 45 : 90;
  if (!deleting && length === word.length) { deleting = true; delay = 1500; }
  else if (deleting && length === 0) { deleting = false; role = (role + 1) % roles.length; }
  setTimeout(type, delay);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  $("typing").textContent = "";
  type();
}

// Interactive terminal
const commands = {
  help: () => "Commands: about, skills, projects, contact, theme, clear",
  about: () => "Rehmate Afsha, B.E. CSE graduate and Java developer.",
  skills: () => "Java, Spring Boot, React, Node.js, SQL, PostgreSQL, MySQL",
  projects: () => PROJECTS.map((p) => "• " + p.name).join("\n"),
  contact: () => [CONFIG.email, CONFIG.phone, CONFIG.github, CONFIG.linkedin].filter(Boolean).join("\n") || "See the Contact section.",
  theme: () => { toggleTheme(); return "Theme changed."; }
};
$("termForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("cmd").value.trim().toLowerCase();
  $("cmd").value = "";
  if (!input) return;
  if (input === "clear") { $("output").textContent = ""; return; }
  const reply = Object.hasOwn(commands, input) ? commands[input]() : 'Unknown command. Type "help".';
  $("output").textContent += `\n\n$ ${input}\n${reply}`;
  $("output").scrollTop = $("output").scrollHeight;
});

// Dark / light theme (remembered)
function toggleTheme() {
  const light = document.documentElement.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
}
try { if (localStorage.getItem("theme") === "light") document.documentElement.classList.add("light"); } catch {}
$("themeBtn").addEventListener("click", toggleTheme);

// Mobile menu
function setMenu(open) {
  $("nav").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").addEventListener("click", () => setMenu(!$("nav").classList.contains("open")));
$("nav").addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Scroll progress bar
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max ? (scrollY / max) * 100 : 0) + "%";
});

// Reveal sections on scroll
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach((s) => observer.observe(s));
}

$("year").textContent = new Date().getFullYear();
