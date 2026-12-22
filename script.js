const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const serviceMenuToggle = document.querySelector('.service-menu-toggle');
const serviceDropdown = document.querySelector('.nav-dropdown');

const closeServiceMenu = () => {
  if (!serviceMenuToggle || !serviceDropdown) return;
  serviceDropdown.classList.remove('open');
  serviceMenuToggle.setAttribute('aria-expanded', 'false');
};

if (menuToggle && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    closeServiceMenu();
  };

  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeServiceMenu();
      if (menuToggle.getAttribute('aria-expanded') === 'true') closeMenu();
      serviceMenuToggle?.focus();
    }
  });
}

if (serviceMenuToggle && serviceDropdown) {
  serviceMenuToggle.addEventListener('click', () => {
    const open = serviceDropdown.classList.toggle('open');
    serviceMenuToggle.setAttribute('aria-expanded', String(open));
  });

  serviceDropdown.addEventListener('mouseenter', () => {
    if (window.matchMedia('(min-width: 701px)').matches) {
      serviceDropdown.classList.add('open');
      serviceMenuToggle.setAttribute('aria-expanded', 'true');
    }
  });

  serviceDropdown.addEventListener('mouseleave', () => {
    if (window.matchMedia('(min-width: 701px)').matches && !serviceDropdown.contains(document.activeElement)) closeServiceMenu();
  });

  serviceDropdown.addEventListener('focusout', event => {
    if (!serviceDropdown.contains(event.relatedTarget)) closeServiceMenu();
  });

  document.addEventListener('click', event => {
    if (!serviceDropdown.contains(event.target)) closeServiceMenu();
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const serviceSelect = document.getElementById('serviceSelect');
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (serviceSelect) {
  const requestedService = new URLSearchParams(window.location.search).get('service');
  if (requestedService && Array.from(serviceSelect.options).some(option => option.value === requestedService)) {
    serviceSelect.value = requestedService;
  }
}

document.querySelectorAll('.service-card[data-service]').forEach(card => {
  card.addEventListener('click', () => {
    if (serviceSelect) serviceSelect.value = card.dataset.service;
  });
});

// Add the official GRP Adzone email address here when it is available.
const ENQUIRY_EMAIL = '';

if (form && feedback) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subjectText = `Signage project enquiry — ${data.get('name')}`;
    const bodyText = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      '',
      'Project details:',
      data.get('message') || 'Not provided'
    ].join('\n');

    if (ENQUIRY_EMAIL) {
      const subject = encodeURIComponent(subjectText);
      const body = encodeURIComponent(bodyText);
      window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${subject}&body=${body}`;
      feedback.textContent = 'Your email app is opening with the enquiry ready to send.';
      return;
    }

    const draft = `GRP ADZONE — SIGNAGE PROJECT ENQUIRY\n\n${subjectText}\n\n${bodyText}`;
    const blob = new Blob([draft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = url;
    download.download = 'grp-adzone-enquiry.txt';
    document.body.appendChild(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    feedback.textContent = 'Your enquiry has been prepared as a text file. Add the official email address in script.js to enable direct email sending.';
  });
}
