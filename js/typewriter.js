const words = ['Data Analyst', 'SQL Developer', 'Python Enthusiast', 'Power BI Developer'];
let wi = 0, ci = 0, deleting = false;
const el = document.getElementById('typedText');
function type() {
  if (!el) return;
  const word = words[wi];
  el.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
  if (!deleting && ci === word.length + 1) { deleting = true; setTimeout(type, 1500); return; }
  if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
  setTimeout(type, deleting ? 60 : 100);
}
document.addEventListener('DOMContentLoaded', type);
