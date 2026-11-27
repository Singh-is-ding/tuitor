// WhatsApp number in international format: 91 + 7895370615
const WA_NUMBER = '917895370615';
const WA_MESSAGE = 'Hi Aditya, I saw your teaching profile and want to know about classes.';
const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
document.querySelectorAll('[data-wa]').forEach(a => (a.href = waUrl));
document.getElementById('year').textContent = new Date().getFullYear();

// Book animation: opens, then flips pages on its own. Click or Enter flips manually.
const book = document.getElementById('book');
const leaves = [...book.querySelectorAll('.leaf')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let state = 0, timer;

function go(n) {
  state = n;
  leaves.forEach((leaf, i) => leaf.classList.toggle('flipped', i < n));
  book.classList.toggle('open', n > 0);
}
function next() { go(state < leaves.length ? state + 1 : 0); }
function manual() { clearInterval(timer); next(); }

book.addEventListener('click', manual);
book.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); manual(); }
});

if (reduce) {
  go(1);
} else {
  setTimeout(() => {
    next();
    timer = setInterval(() => {
      next();
      if (state === leaves.length) clearInterval(timer);
    }, 2400);
  }, 700);
}
