/* Harmony Healthcare - Scroll reveal, counters, progress bar */
var io = new IntersectionObserver(function(es) {
  es.forEach(function(x) {
    if (!x.isIntersecting) return;
    var el = x.target;
    io.unobserve(el);
    el.classList.add('in');
    var b = el.querySelector && el.tagName === 'DIV' && el.parentNode.className === 'sg' ? el.querySelector('b') : null;
    if (b) count(b);
    setTimeout(function() {
      el.classList.remove('rv', 'in');
      el.style.transitionDelay = ''
    }, 1100 + (parseFloat(el.style.transitionDelay) || 0) * 1000)
  })
}, {
  threshold: .15
});
document.querySelectorAll('.sg>div,.about>*,.card,.cr,form,section h2,section .eyebrow,.ct>*').forEach(function(el, i) {
  el.classList.add('rv');
  el.style.transitionDelay = ((i % 4) * .12) + 's';
  io.observe(el)
});

function count(b) {
  var n = parseInt(b.textContent);
  if (isNaN(n)) return;
  var t0 = null;

  function s(t) {
    t0 = t0 || t;
    var k = Math.min((t - t0) / 1400, 1);
    b.textContent = Math.round(n * k);
    if (k < 1) requestAnimationFrame(s)
  }
  requestAnimationFrame(s)
}
window.addEventListener('scroll', function() {
  var h = document.documentElement;
  document.getElementById('pg').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'
}, {
  passive: true
});
document.querySelector('.fl a').style.animation = 'ring 2s infinite';
