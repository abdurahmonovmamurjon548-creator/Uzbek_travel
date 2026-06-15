/* =========================================
   UzTravel — shared site behaviour
   ========================================= */

/* ---------- MODAL POPUP ---------- */
function showModal(icon, title, text) {
  var overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  document.getElementById('modalIcon').textContent = icon;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalText').textContent = text;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  var overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.getElementById('modalOverlay');
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
});

/* ---------- SMOOTH SCROLL (kept for in-page anchors) ---------- */
function scrollToId(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- BOOK TOUR ---------- */
function bookTour(name, price) {
  var priceText = price ? ' (' + price + ' / person)' : '';
  showModal(
    '🧳',
    'Booking Request Sent',
    'Thank you for your interest in the "' + name + '" tour' + priceText + '. ' +
    'Our team in Andijan has received your request and will reach out within 24 hours ' +
    'to confirm availability and arrange the next steps.'
  );
}

/* ---------- FORUM ---------- */
var forumTopics = {
  'best-time': {
    title: 'Best Time to Visit Samarkand',
    text: 'Started by Leila A. · 14 replies. Most travellers agree that spring (April–May) ' +
          'and autumn (September–October) offer the best weather — mild temperatures and ' +
          'far fewer crowds at the major sites. Head to the Community page to read the full thread.'
  },
  'visa-tips': {
    title: 'Visa Tips for the Central Asia Grand Circuit',
    text: 'Started by Tomas B. · 9 replies. Travellers share advice on visa requirements for ' +
          'Uzbekistan, Kazakhstan, Tajikistan and Kyrgyzstan, plus tips on document preparation ' +
          'and border crossings. Open the Community page to join the conversation.'
  },
  'packing': {
    title: 'What to Pack for the Silk Road',
    text: 'Started by Anna M. · 22 replies. A popular thread covering layered clothing, modest ' +
          'dress for religious sites, comfortable walking shoes, and essentials for desert heat ' +
          'and cool evenings.'
  },
  'food': {
    title: 'Must-Try Dishes in Bukhara',
    text: 'Started by Davron I. · 31 replies. Travellers recommend plov, shashlik, samsa and ' +
          'fresh non bread from local bakeries — plus tips on the best tea houses and ' +
          'family-run restaurants.'
  }
};

function openForum(topic) {
  var t = forumTopics[topic] || {
    title: 'Discussion Thread',
    text: 'This thread is open for discussion. Visit the Community page to read more and join the conversation.'
  };
  showModal('💬', t.title, t.text);
}

function joinForum() {
  showModal(
    '🤝',
    'Join the Community',
    'Thanks for your interest! Send us a short message through the Contact page ' +
    'and our team will get back to you with an invite to the UzTravel community forum.'
  );
}

/* ---------- CONTACT FORM ---------- */
function clearFieldError(input, errorEl) {
  input.classList.remove('invalid');
  if (errorEl) errorEl.classList.remove('visible');
}

function submitForm(event) {
  if (event) event.preventDefault();

  var nameInput = document.getElementById('contactName');
  var emailInput = document.getElementById('contactEmail');
  var tourInput = document.getElementById('contactTour');
  var messageInput = document.getElementById('contactMessage');

  var nameError = document.getElementById('contactNameError');
  var emailError = document.getElementById('contactEmailError');

  var name = nameInput.value.trim();
  var email = emailInput.value.trim();
  var tour = tourInput.value.trim();

  var valid = true;

  clearFieldError(nameInput, nameError);
  clearFieldError(emailInput, emailError);

  if (!name) {
    nameInput.classList.add('invalid');
    if (nameError) nameError.classList.add('visible');
    valid = false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    emailInput.classList.add('invalid');
    if (emailError) emailError.classList.add('visible');
    valid = false;
  }

  if (!valid) {
    showModal('⚠️', 'Missing Information', 'Please check the highlighted fields — we need at least your name and a valid email address to get in touch.');
    return;
  }

  showModal(
    '✉️',
    'Enquiry Sent',
    'Thank you, ' + name + '! We\'ve received your enquiry' +
    (tour ? ' about the "' + tour + '"' : '') +
    ' and will get back to you at ' + email + ' within 24 hours.'
  );

  document.getElementById('contactForm').reset();
  clearFieldError(nameInput, nameError);
  clearFieldError(emailInput, emailError);
}
