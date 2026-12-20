const projectData = {
  rehabsense: {
    badge: 'Featured Project 01 · IoT & Web',
    title: 'RehabSense',
    label: 'Project Overview',
    desc: 'RehabSense is a wearable IoT-based rehabilitation monitoring system designed to track finger and wrist movements. It uses ESP32, MPU6050, and flex sensors to collect movement data and display real-time readings, exercise sessions, and progress through a web dashboard. Built using HTML, CSS, JavaScript, Python FastAPI, and SQLite, it supports rehabilitation monitoring and progress tracking.',
    tags: ['ESP32', 'MPU6050', 'Flex Sensors', 'Python FastAPI', 'SQLite', 'HTML/CSS/JS']
  },
  webbugx: {
    badge: 'Featured Project 02 · Competition',
    title: 'WebBugX',
    label: 'Debug. Detect. Dominate.',
    desc: "WebBugX is an exciting coding and debugging competition that challenges participants' programming knowledge, logical thinking, and problem-solving skills through quizzes, debugging tasks, and coding challenges.",
    tags: ['Coding', 'Debugging', 'Quizzes', 'Problem Solving']
  }
};

function navigateTo(viewName) {
  document.querySelectorAll('.page-view').forEach((el) => {
    el.classList.remove('active');
  });

  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.add('active');
  }

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === viewName);
  });

  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('hidden');
  }
}

function requestService(serviceName) {
  const select = document.getElementById('serviceSelect');
  if (select) {
    select.value = serviceName;
  }
  navigateTo('contact');
  showToast(serviceName + ' selected in enquiry form.');
}

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;

  document.getElementById('modalBadge').textContent = data.badge;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalLabel').textContent = data.label;
  document.getElementById('modalDesc').textContent = data.desc;

  const tagsContainer = document.getElementById('modalTags');
  tagsContainer.innerHTML = '';
  (data.tags || []).forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'tag tag-gold';
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });

  const modal = document.getElementById('projectModal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('projectModal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

let enquiryChannel = 'whatsapp';
function setEnquiryChannel(channel) {
  enquiryChannel = channel;
}

function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('serviceSelect').value;

  const text =
    'New Enquiry - Zorvique Technologies\n' +
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Phone: ' + phone + '\n' +
    'Service: ' + service;

  const encoded = encodeURIComponent(text);
  const targetUrl =
    enquiryChannel === 'sms'
      ? 'sms:+918122948660?body=' + encoded
      : 'https://wa.me/918122948660?text=' + encoded;

  document.getElementById('contactForm').reset();
  showToast(
    'Opening ' +
      (enquiryChannel === 'sms' ? 'SMS' : 'WhatsApp') +
      ' to send your enquiry to 8122948660.'
  );
  window.open(targetUrl, '_blank', 'noopener,noreferrer');
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}