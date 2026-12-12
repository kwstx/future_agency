const openBtn = document.getElementById('openConsultation');
const closeBtn = document.getElementById('closeConsultation');
const modal = document.getElementById('consultationModal');
const form = document.getElementById('consultationForm');
const successMsg = document.getElementById('consultationSuccess');

function openModal() {
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.hidden = true;
  successMsg.hidden = false;
  setTimeout(() => {
    closeModal();
    setTimeout(() => {
      form.reset();
      form.hidden = false;
      successMsg.hidden = true;
    }, 250);
  }, 1800);
});

// Services carousel
const svcTrack = document.getElementById('svcTrack');
const svcStep = () => {
  const card = svcTrack.querySelector('.svc-card');
  const gap = parseFloat(getComputedStyle(svcTrack).columnGap) || 0;
  return card.getBoundingClientRect().width + gap;
};
document.getElementById('svcNext').addEventListener('click', () => {
  svcTrack.scrollBy({ left: svcStep(), behavior: 'smooth' });
});
document.getElementById('svcPrev').addEventListener('click', () => {
  svcTrack.scrollBy({ left: -svcStep(), behavior: 'smooth' });
});

// FAQ accordion
document.querySelectorAll('.faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    btn.nextElementSibling.hidden = expanded;
  });
});

// CTA "Get started" opens the consultation modal
document.getElementById('ctaStart').addEventListener('click', openModal);
document.getElementById('footerConsult').addEventListener('click', openModal);
