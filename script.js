const form = document.querySelector('.quote-form');
const fields = form.elements;
const submitButton = form.querySelector('button');

function localDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function openWhatsApp(event) {
  event.preventDefault();

  const quantity = fields.quantidade.valueAsNumber;
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    fields.quantidade.setCustomValidity('Digite uma quantidade inteira maior que zero.');
    fields.quantidade.reportValidity();
    return;
  }

  const [year, month, day] = fields.data.value.split('-');
  const observation = fields.observacao.value.trim();
  const message = [
    'Olá, DpSports! Gostaria de um orçamento para uniformes.',
    `Modalidade: ${fields.modalidade.value.trim()}`,
    `Quantidade aproximada: ${quantity} peças`,
    `Cidade/UF: ${fields.cidade.value.trim()}`,
    `Preciso até: ${day}/${month}/${year}`,
  ];

  if (observation) message.push(`Observação: ${observation}`);

  const url = `https://wa.me/5511987052833?text=${encodeURIComponent(message.join('\n'))}`;
  window.location.assign(url);
}

fields.data.min = localDateValue(new Date());
fields.quantidade.addEventListener('input', () => fields.quantidade.setCustomValidity(''));
form.addEventListener('submit', openWhatsApp);
submitButton.disabled = false;

if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.animate(
        [{opacity: .72, transform: 'translateY(14px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 520, easing: 'cubic-bezier(.23, 1, .32, 1)'}
      );
    }
  }, {threshold: .12});

  document.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section));
}

const gallery = document.querySelector('.gallery');
const artworkDialog = document.querySelector('.art-dialog');
const dialogImage = artworkDialog.querySelector('img');
const dialogTitle = artworkDialog.querySelector('#art-title');

if (typeof artworkDialog.showModal === 'function') {
  gallery.addEventListener('click', (event) => {
    const artwork = event.target.closest('[data-artwork]');
    if (!artwork || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    dialogTitle.textContent = artwork.getAttribute('aria-label').replace('Ampliar ', '');
    dialogImage.src = artwork.href;
    dialogImage.alt = artwork.querySelector('img').alt;
    artworkDialog.showModal();
  });

  artworkDialog.querySelector('.art-close').addEventListener('click', () => artworkDialog.close());
}
