// Scroll reveal (IntersectionObserver)
const inView = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      inView.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-animate]').forEach(el => inView.observe(el));

// Set year in footer
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Make all package buttons link to sign-in (already set in HTML).
// You can enhance by adding redirect back param: ?next=pricing#pro etc.
// Example (client-only) — adds return param automatically:
document.querySelectorAll('a.btn').forEach(btn => {
  // Only adjust if this is a "Further Details" button going to signin.html
  try {
    const href = btn.getAttribute('href') || '';
    if (href.includes('signin.html')) {
      // If clicked from a package, attach current hash so signin can redirect back
      btn.addEventListener('click', (ev) => {
        // append redirect hash param
        const next = location.hash || '#pricing';
        btn.href = `signin.html?next=${encodeURIComponent(next)}`;
      });
    }
  } catch (e) {}
});
