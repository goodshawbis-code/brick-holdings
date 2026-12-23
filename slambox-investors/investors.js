(() => {
  const root = document.getElementById('investors');
  if (!root) return;
  const slides = [...root.querySelectorAll('.investor-slide')];
  const select = root.querySelector('#investor-select');
  const previous = root.querySelector('#investor-prev');
  const next = root.querySelector('#investor-next');
  const position = root.querySelector('#investor-position');
  const audio = root.querySelector('#investor-audio');
  const audioLabel = root.querySelector('#investor-audio-label');
  const audioStatus = root.querySelector('#investor-audio-status');
  const autoNarrate = root.querySelector('#investor-auto-narrate');
  const narratedSlides = new Set([8, 9, 10, 11, 12, 13]);
  let index = 0;
  function showSlide(value, userChanged = false) {
    audio.pause();
    index = Math.max(0, Math.min(slides.length - 1, value));
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    select.value = String(index);
    const slideNumber = index + 1;
    const available = narratedSlides.has(slideNumber);
    audio.hidden = !available;
    audioLabel.textContent = 'Narration for slide ' + slideNumber + ': ' + slides[index].querySelector('h4').textContent;
    audioStatus.textContent = available ? 'Select Play to listen. Narration stops when you change slides.' : 'Narration is not available for this slide yet.';
    if (available) {
      audio.src = 'slambox-investors/audio/slide-' + slideNumber + '.mp3';
      if (userChanged && autoNarrate.checked) {
        audio.play().catch(() => { audioStatus.textContent = 'Select Play to start this slide’s narration.'; });
      }
    } else {
      audio.removeAttribute('src');
    }
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    position.textContent = 'Slide ' + (index + 1) + ' of ' + slides.length + '. Select the image to open it full size.';
  }
  previous.addEventListener('click', () => showSlide(index - 1, true));
  next.addEventListener('click', () => showSlide(index + 1, true));
  select.addEventListener('change', () => showSlide(Number(select.value), true));
  showSlide(0);
})();
