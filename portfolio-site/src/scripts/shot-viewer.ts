/* Case study screenshots: tap one to see it large, then swipe, use the arrows, or press Escape.
   Without this script the links still open the picture. Styles: .viewer in showcase.css. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('.shots-real a')];
if (links.length && 'HTMLDialogElement' in window) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', 'App screenshots');
  box.innerHTML = `<p aria-live="polite"></p>
    <button type="button" data-go="-1" aria-label="Previous screenshot">‹</button>
    <button type="button" data-go="1" aria-label="Next screenshot">›</button>
    <button type="button" data-close aria-label="Close">×</button>`;
  document.body.append(box);
  const img = new Image();
  box.prepend(img);
  const note = box.querySelector('p')!;
  let at = 0;
  const show = (n: number, from = 0) => {
    at = (n + links.length) % links.length;
    const thumb = links[at].querySelector('img')!;
    img.src = links[at].href;
    img.width = thumb.width;
    img.height = thumb.height;
    img.alt = thumb.alt;
    note.textContent = `${thumb.alt} (${at + 1} of ${links.length})`;
    if (from && !still) img.animate([{ transform: `translateX(${from * 40}px)`, opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  links.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const s = a.getBoundingClientRect();
    show(i);
    box.showModal();
    const b = img.getBoundingClientRect();
    // the picture grows out of the one that was tapped
    if (!still && b.width) img.animate([
      { transform: `translate(${s.left + s.width / 2 - b.left - b.width / 2}px, ${s.top + s.height / 2 - b.top - b.height / 2}px) scale(${s.width / b.width})` },
      { transform: 'none' },
    ], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }));
  box.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (b?.dataset.go) show(at + Number(b.dataset.go), Number(b.dataset.go));
    else if (b || e.target === box) box.close();
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1, 1);
    if (e.key === 'ArrowLeft') show(at - 1, -1);
  });
  let x = 0;
  box.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - x;
    if (Math.abs(d) > 45) show(at - Math.sign(d), -Math.sign(d));
  });
}
