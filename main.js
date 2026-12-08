// Gallery lightbox: show the clicked picture in the modal
document.querySelectorAll('.gallery-item').forEach(function (item) {
  item.addEventListener('click', function () {
    var img = item.querySelector('img');
    document.getElementById('lightboxImg').src = item.dataset.full || img.src;
    document.getElementById('lightboxImg').alt = img.alt;
    document.getElementById('lightboxCaption').textContent = item.dataset.caption;
  });
});

// Close the mobile menu after a link is tapped
document.querySelectorAll('#menu a').forEach(function (link) {
  link.addEventListener('click', function () {
    var menu = document.getElementById('menu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Counters count up when they scroll into view
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    var el = entry.target;
    var target = parseInt(el.dataset.target, 10);
    var start = null;
    function step(time) {
      if (!start) start = time;
      var progress = Math.min((time - start) / 1500, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    observer.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(function (c) { observer.observe(c); });

// Countdown to the next Thursday game night at 18:00
function nextGameNight() {
  var now = new Date();
  var next = new Date(now);
  next.setHours(18, 0, 0, 0);
  var daysAhead = (4 - now.getDay() + 7) % 7; // 4 = Thursday
  if (daysAhead === 0 && now >= next) daysAhead = 7;
  next.setDate(now.getDate() + daysAhead);
  return next;
}
function updateCountdown() {
  var diff = nextGameNight() - new Date();
  var d = Math.floor(diff / 86400000);
  var h = Math.floor(diff / 3600000) % 24;
  var m = Math.floor(diff / 60000) % 60;
  var s = Math.floor(diff / 1000) % 60;
  document.getElementById('countdown').textContent = d + 'd ' + h + 'h ' + m + 'm ' + s + 's';
}
updateCountdown();
setInterval(updateCountdown, 1000);
