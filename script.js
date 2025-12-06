document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.style.display = expanded ? 'none' : 'block';
  });

  const modal = document.getElementById('projectModal');
  const modalTitle = modal.querySelector('.modal-title');
  const modalDesc = modal.querySelector('.modal-desc');
  const modalClose = modal.querySelector('.modal-close');

  function openModal(title, desc){
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  }
  function closeModal(){ modal.setAttribute('aria-hidden', 'true'); }

  document.querySelectorAll('.project').forEach(p => {
    p.addEventListener('click', () => openModal(p.dataset.title, p.dataset.desc));
    p.addEventListener('keypress', (e) => {
      if(e.key === 'Enter' || e.key === ' ') openModal(p.dataset.title, p.dataset.desc);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });

  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!name || !email || !message){
      alert('Please fill in all fields.');
      return;
    }
    form.querySelector('.actions').innerHTML = "<p>Thanks! Your message has been noted. I'll get back to you soon.</p>";
  });
});
