document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.timeline-section');
  const line = document.querySelector('.timeline-line');
  const items = document.querySelectorAll('.timeline-item');

  if (!section || !line || items.length === 0) {
    console.error('Elementos da timeline não encontrados');
    return;
  }

  let maxProgress = 0; // para cards e pontos (irreversível)

  const update = () => {
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const top = section.offsetTop;
    const height = section.offsetHeight || 1000;

    let progress = (scrollY + vh * 0.35 - top) / height;
    progress = Math.max(0, Math.min(1, progress));

    // Atualiza progresso máximo (para cards e pontos – irreversível)
    if (progress > maxProgress) {
      maxProgress = progress;
    }

    // Pintura da linha: reversível (usa progress atual, não max)
    line.style.background = `linear-gradient(to bottom, 
      #05256E, 
      #05256E ${progress * 100}%, 
      #0d67a9 ${progress * 100}%,
      rgb(5, 36, 109) 100%)`;

    // Cards e pontos: irreversível (só aumenta)
    items.forEach(item => {
      const target = Number(item.dataset.progress) / 100;
      const shouldShow = maxProgress >= target - 0.07;

      item.classList.toggle('visible', shouldShow);

      const card = item.querySelector('.card');
      if (card) {
        card.classList.toggle('visible', shouldShow);
      }
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});


