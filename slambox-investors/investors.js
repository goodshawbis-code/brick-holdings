(() => {
  const root = document.getElementById('investors');
  if (!root) return;
  const slides = [...root.querySelectorAll('.investor-slide')];
  const select = root.querySelector('#investor-select');
  const previous = root.querySelector('#investor-prev');
  const next = root.querySelector('#investor-next');
  const position = root.querySelector('#investor-position');
  let index = 0;
  function showSlide(value) {
    index = Math.max(0, Math.min(slides.length - 1, value));
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    select.value = String(index);
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    position.textContent = 'Slide ' + (index + 1) + ' of ' + slides.length + '. Select the image to open it full size.';
  }
  previous.addEventListener('click', () => showSlide(index - 1));
  next.addEventListener('click', () => showSlide(index + 1));
  select.addEventListener('change', () => showSlide(Number(select.value)));
  showSlide(0);
})();
