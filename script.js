// Close the mobile menu after a link is tapped
document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    var menu = document.getElementById('menu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Highlight the nav link of the section currently in view
var sections = document.querySelectorAll('section[id]');
var links = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', function () {
  var current = '';
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(function (l) {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});

// Contact form check (opens the user's email app with the message filled in)
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();
  var status = document.getElementById('formStatus');

  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    status.className = 'mt-3 mb-0 err';
    status.textContent = 'Please fill in all fields with a valid email address.';
    return;
  }

  var subject = encodeURIComponent('Portfolio message from ' + name);
  var body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
  window.location.href = 'mailto:2024cs0055@svce.ac.in?subject=' + subject + '&body=' + body;
  status.className = 'mt-3 mb-0 ok';
  status.textContent = 'Opening your email app to send the message.';
  this.reset();
});