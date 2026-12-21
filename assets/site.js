// Hero: the pages fly from the mixed pile into the trays. Without script or with reduced motion the result is simply shown.
{
  const pile = document.querySelector('.pile');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const sort = () => {
    if (calm.matches || !pile) return;
    const from = pile.getBoundingClientRect();
    document.querySelectorAll('.pg').forEach((page, i) => {
      const to = page.getBoundingClientRect();
      const x = from.left + from.width / 2 - to.left - to.width / 2;
      const y = from.top + from.height / 2 - to.top - to.height / 2;
      page.animate(
        [{ transform: `translate(${x}px,${y}px) scale(2.2)` }, { transform: 'none' }],
        { duration: 650, delay: 250 + i * 110, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' }
      );
    });
  };
  const again = document.getElementById('sort-again');
  if (again) { again.hidden = calm.matches; again.addEventListener('click', sort); }
  sort();
}
