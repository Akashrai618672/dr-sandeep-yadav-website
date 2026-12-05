/* Harmony Healthcare - Blog cards and article reader modal */
var bg = document.getElementById('bg'),
  mo = document.getElementById('mo'),
  mb = document.getElementById('mb');
posts.forEach(function(p, i) {
  var c = document.createElement('div');
  c.className = 'card bl';
  c.tabIndex = 0;
  c.innerHTML = '<div class="bc" style="background:linear-gradient(135deg,' + cols[i] + ')">' + ico + '</div><span class="tag">' + p[0].toUpperCase() + ' · ' + p[2] + ' MIN READ</span><h3>' + p[1] + '</h3><p>' + p[3] + '</p><b class="rm">Read article →</b>';
  c.onclick = function() {
    op(i)
  };
  c.onkeydown = function(e) {
    if (e.key === 'Enter') op(i)
  };
  bg.appendChild(c)
});

function op(i) {
  var p = posts[i];
  mb.innerHTML = '<button class="mx" aria-label="Close">×</button><span class="tag">' + p[0].toUpperCase() + ' · ' + p[2] + ' MIN READ</span><h2>' + p[1] + '</h2>' + p[4] + '<div class="dc">This article is general information and not a substitute for medical advice. If you have symptoms, please consult a doctor. <a href="#book" class="cl" style="color:var(--s);font-weight:600">Book an appointment with Dr. Sandeep Yadav →</a></div>';
  mo.classList.add('on');
  mo.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  mb.querySelector('.mx').onclick = cl;
  mb.querySelector('.cl').onclick = cl
}

function cl() {
  mo.classList.remove('on');
  document.body.style.overflow = ''
}
mo.addEventListener('click', function(e) {
  if (e.target === mo) cl()
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') cl()
});
