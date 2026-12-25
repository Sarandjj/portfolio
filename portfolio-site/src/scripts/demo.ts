// Runs a live demo (a separate Flutter web app of a few MB) inside a phone drawn on the page.
// Used by the home page phone and by the phone on the case studies. Nothing is downloaded until
// a visitor asks for it, and the app's icon stays on screen with honest progress until it is ready.

export type Demo = { url: string; title: string; name: string; icon?: Element | null };

/** Starts the demo inside `box` and returns a function that stops it and empties the box. */
export function launchDemo(box: HTMLElement, demo: Demo): () => void {
  const load = document.createElement('div');
  load.className = 'demo-load';
  load.setAttribute('role', 'status');
  load.innerHTML = '<b class="demo-name"></b><p class="dl-msg">Downloading the app…</p><span class="dl-bar"><i></i></span>';
  if (demo.icon) load.prepend(demo.icon.cloneNode(true));
  load.querySelector('.demo-name')!.textContent = demo.name;
  const msg = load.querySelector<HTMLElement>('.dl-msg')!;

  if (!navigator.onLine) {
    msg.textContent = 'You are offline, so the app cannot download. Try again when you are connected.';
    load.querySelector('.dl-bar')!.remove();
    box.replaceChildren(load);
    return () => box.replaceChildren();
  }

  const frame = document.createElement('iframe');
  frame.src = demo.url;
  frame.title = demo.title;
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  box.replaceChildren(frame, load);
  requestAnimationFrame(() => requestAnimationFrame(() => load.classList.add('started')));

  const timers = [
    setTimeout(() => (msg.textContent = 'Starting Flutter…'), 2500),
    setTimeout(() => (msg.textContent = 'Almost there. The first launch takes the longest.'), 6000),
    setTimeout(() => {
      msg.innerHTML = 'Still loading. On a slow connection? ';
      const a = document.createElement('a');
      a.href = demo.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Open full screen ↗';
      msg.append(a);
    }, 20000),
  ];
  // the page arrives first, then Flutter needs a moment to start, so wait a little after load
  frame.addEventListener('load', () => {
    timers.push(setTimeout(() => {
      timers.forEach(clearTimeout);
      msg.textContent = 'Ready';
      load.classList.add('done');
      setTimeout(() => load.classList.add('gone'), 300);
      setTimeout(() => load.remove(), 900);
    }, 2200));
  }, { once: true });

  return () => {
    timers.forEach(clearTimeout);
    box.replaceChildren();
  };
}
