const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Shared "Start a Conversation" form, reused inside a modal when triggered
// from any of the CTA buttons across the page.
const contactModal = document.querySelector('#contact-modal');
const modalFormSlot = document.querySelector('#modal-form-slot');
const contactForm = document.querySelector('#jems-contact-form');
const modalCloseBtn = document.querySelector('.modal-close');

if (contactModal && modalFormSlot && contactForm) {
  const formHome = document.createComment('contact-form-home');
  contactForm.parentNode.insertBefore(formHome, contactForm);
  let lastFocused = null;

  const openContactModal = () => {
    lastFocused = document.activeElement;
    modalFormSlot.appendChild(contactForm);
    contactModal.classList.add('open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const firstField = contactForm.querySelector('input, select, textarea');
    if (firstField) firstField.focus();
  };

  const closeContactModal = () => {
    formHome.parentNode.insertBefore(contactForm, formHome.nextSibling);
    contactModal.classList.remove('open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  document.querySelectorAll('.js-open-contact-modal').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openContactModal();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeContactModal);

  contactModal.addEventListener('click', (event) => {
    if (event.target === contactModal) closeContactModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && contactModal.classList.contains('open')) {
      closeContactModal();
    }
  });
}
