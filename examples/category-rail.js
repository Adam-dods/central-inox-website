// Adapted educational excerpt from the v93 mobile category navigation.
// Use with buttons that have accessible labels and a horizontally scrollable rail.
const rail = document.querySelector('[data-category-rail]');
const previous = document.querySelector('[data-scroll-previous]');
const next = document.querySelector('[data-scroll-next]');

if (rail && previous && next) {
  function updateControls() {
    const overflow = rail.scrollWidth > rail.clientWidth + 2;
    previous.hidden = next.hidden = !overflow;
    previous.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }

  next.addEventListener('click', () => {
    rail.scrollBy({
      left: rail.clientWidth * 0.75,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });

  rail.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(rail);
  updateControls();
}

// The deployed version also handles RTL, translations and content mutations.
