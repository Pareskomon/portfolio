document.getElementById('year').textContent = new Date().getFullYear();

const stages = [...document.querySelectorAll('.demo-stage')];
const designWidth = 900;
let expandedStage = null;
const t = key => window.portfolioI18n?.translate(key) || key;

const previewSize = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    target.style.setProperty('--preview-scale', contentRect.width / designWidth);
  }
});
stages.forEach(stage => previewSize.observe(stage));

function updateStageButtons() {
  stages.forEach(stage => {
    const button = stage.querySelector('.enlarge-button');
    const expanded = stage === expandedStage;
    const name = stage.closest('.project-card').querySelector('h3').textContent;
    button.textContent = `${t(expanded ? 'Close' : 'Enlarge')} ${expanded ? '×' : '⤢'}`;
    button.setAttribute('aria-label', `${t(expanded ? 'Close' : 'Enlarge')} ${name}`);
    button.setAttribute('aria-pressed', String(expanded));
  });
}

function setExpanded(stage) {
  if (expandedStage) expandedStage.classList.remove('is-expanded');
  expandedStage = stage === expandedStage ? null : stage;
  document.body.classList.toggle('demo-expanded', Boolean(expandedStage));
  if (expandedStage) {
    expandedStage.classList.add('is-expanded');
    expandedStage.querySelector('.enlarge-button').focus();
  }
  updateStageButtons();
}

stages.forEach(stage => {
  stage.querySelector('.enlarge-button').addEventListener('click', () => setExpanded(stage));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expandedStage) setExpanded(expandedStage);
});

const fpsOutput = document.getElementById('page-fps');
let sampleStart = 0;
let frames = 0;
function updateFps(now) {
  if (!sampleStart || now - sampleStart > 2500) {
    sampleStart = now;
    frames = 0;
  }
  frames++;
  const elapsed = now - sampleStart;
  if (elapsed >= 1000) {
    fpsOutput.value = String(Math.round(frames * 1000 / elapsed));
    sampleStart = now;
    frames = 0;
  }
  requestAnimationFrame(updateFps);
}
requestAnimationFrame(updateFps);

const showcase = [
  { src: 'assets/showcase/concept.webp' },
  { src: 'assets/showcase/interior.webp' },
  { src: 'assets/showcase/scene.webp' },
  { src: 'assets/showcase/portrait.webp' },
  { src: 'assets/showcase/mrv-campaign-original.jpg' },
  { src: 'assets/showcase/football-portrait-original.jpg' },
  { src: 'assets/showcase/playground-original.gif', duration: 14000 },
  { src: 'assets/showcase/interior-before-original.png', compare: 'assets/showcase/interior-after-original.png' }
];
const showcaseImage = document.getElementById('showcase-image');
const showcaseCompare = document.getElementById('showcase-compare');
const showcaseMedia = document.getElementById('showcase-media');
const showcaseLabel = document.getElementById('showcase-label');
const showcaseNext = document.getElementById('showcase-next');
let showcaseIndex = 0;
let showcaseTimer;
let showcaseLoading = false;
function updateShowcaseText() {
  showcaseImage.alt = `${t('AI-generated visual from Lucas Berruezo’s portfolio board')} (${showcaseIndex + 1}/${showcase.length})`;
  showcaseCompare.alt = t('Photorealistic interior generated from a structural reference');
  showcaseLabel.textContent = `${t('Selected image generation work')} · ${showcaseIndex + 1} / ${showcase.length}`;
}

function changeShowcase(sequential = false) {
  if (showcaseLoading) return;
  clearTimeout(showcaseTimer);
  const offset = sequential ? 1 : 1 + Math.floor(Math.random() * (showcase.length - 1));
  const nextIndex = (showcaseIndex + offset) % showcase.length;
  const entry = showcase[nextIndex];
  showcaseLoading = true;
  const preload = src => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = reject;
    image.src = src;
  });
  Promise.all([preload(entry.src), ...(entry.compare ? [preload(entry.compare)] : [])]).then(() => {
    showcaseIndex = nextIndex;
    showcaseImage.src = entry.src;
    showcaseCompare.hidden = !entry.compare;
    showcaseMedia.classList.toggle('is-comparison', Boolean(entry.compare));
    if (entry.compare) showcaseCompare.src = entry.compare;
    updateShowcaseText();
    showcaseLoading = false;
    scheduleShowcase();
  }).catch(() => { showcaseLoading = false; scheduleShowcase(); });
}

function scheduleShowcase() {
  clearTimeout(showcaseTimer);
  showcaseTimer = setTimeout(changeShowcase, showcase[showcaseIndex].duration || 7000);
}
showcaseNext.addEventListener('click', () => {
  changeShowcase(true);
});
scheduleShowcase();
updateStageButtons();
updateShowcaseText();
window.addEventListener('portfolio-language-change', () => {
  updateStageButtons();
  updateShowcaseText();
});
