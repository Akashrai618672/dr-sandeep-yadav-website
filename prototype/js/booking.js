/* Harmony Healthcare - Appointment form, date rules and open/closed status */
var d = document.getElementById('d'),
  now = new Date(),
  pad = function(x) {
    return String(x).padStart(2, '0')
  };
d.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
var h = now.getHours() + now.getMinutes() / 60,
  day = now.getDay(),
  st = document.getElementById('st');
if (day !== 0 && h >= 19 && h < 21.5) {
  st.textContent = 'Open now'
} else {
  st.textContent = 'Closed now';
  st.className = 'st c'
}
document.getElementById('f').addEventListener('submit', function(e) {
  e.preventDefault();
  var n = v('n'),
    p = v('p'),
    dt = d.value,
    m = document.getElementById('msg');
  if (!n || !p || !dt) {
    m.textContent = 'Please fill in your name, phone and preferred date.';
    return
  }
  if (new Date(dt + 'T00:00').getDay() === 0) {
    m.textContent = 'The clinic is closed on Sundays. Please choose Monday to Saturday.';
    return
  }
  var txt = 'Hello Dr. Sandeep Yadav, I would like to book an appointment.\nName: ' + n + '\nPhone: ' + p + '\nDate: ' + dt + '\nTime: ' + v('t') + (v('m') ? '\nReason: ' + v('m') : '');
  var a = document.createElement('a');
  a.href = 'https://wa.me/916294536602?text=' + encodeURIComponent(txt);
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  m.textContent = 'Opening WhatsApp. The clinic will confirm your appointment.';
});

function v(i) {
  return document.getElementById(i).value.trim()
}
