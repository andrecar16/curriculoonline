
// --- Seleções de elementos ---
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');

// Atualiza ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// --- Menu mobile toggle ---
navToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
  const expanded = mainNav.classList.contains('open');
  navToggle.setAttribute('aria-expanded', expanded);
});

// Fecha menu ao clicar em um link
mainNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    if (mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
    }
  });
});

// --- Smooth scroll para âncoras ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// --- Tema: carregar preferência e alternar ---
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
}
themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next === 'dark' ? 'dark' : 'light');
  localStorage.setItem('theme', next);
});

// --- Validação do formulário e simulação de envio ---
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(id, message){
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

function clearErrors(){
  showError('err-name','');
  showError('err-email','');
  showError('err-message','');
}

contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  clearErrors();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  let valid = true;
  if (!name){ showError('err-name','Por favor, informe seu nome.'); valid = false; }
  if (!email){ showError('err-email','Por favor, informe seu e-mail.'); valid = false; }
  else if (!emailRegex.test(email)){ showError('err-email','Formato de e-mail inválido.'); valid = false; }
  if (!message){ showError('err-message','Por favor, escreva uma mensagem.'); valid = false; }

  if (!valid) return;

  // Simulação de envio: limpa campos e mostra modal/alerta
  contactForm.reset();
  // mostrar modal
  modal.setAttribute('aria-hidden','false');

});

// Fechar modal
modalClose.addEventListener('click', () => {
  modal.setAttribute('aria-hidden','true');
});

// Fechar modal ao clicar fora do conteúdo
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.setAttribute('aria-hidden','true');
});

// Acessibilidade: fechar modal com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    modal.setAttribute('aria-hidden','true');
  }
});
