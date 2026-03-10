const sourcePath = document.getElementById('sourcePath');
const destPath = document.getElementById('destPath');
const sourceBrowse = document.getElementById('sourceBrowse');
const destBrowse = document.getElementById('destBrowse');
const startBtn = document.getElementById('startBtn');
const statusEl = document.getElementById('status');
const helpBtn = document.getElementById('helpBtn');
const walkthroughOverlay = document.getElementById('walkthroughOverlay');
const walkthroughClose = document.getElementById('walkthroughClose');
const tooltip = document.getElementById('tooltip');

if (!window.unzipper) {
  statusEl.textContent = 'App failed to load (missing bridge). Please restart the application.';
  statusEl.style.color = 'var(--danger)';
  statusEl.style.display = 'block';
}

const helpText = {
  source: 'Folder that contains your .zip files. All .zip files in this folder will be extracted.',
  dest: 'Folder where extracted files and folders will be saved. It will be created if it doesn’t exist.',
};

function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.style.color = isError ? 'var(--danger)' : 'var(--text-muted)';
}

sourceBrowse.addEventListener('click', async () => {
  if (!window.unzipper) return;
  const dir = await window.unzipper.selectDir('source');
  if (dir) {
    sourcePath.value = dir;
    setStatus('');
  }
});

destBrowse.addEventListener('click', async () => {
  if (!window.unzipper) return;
  const dir = await window.unzipper.selectDir('dest');
  if (dir) {
    destPath.value = dir;
    setStatus('');
  }
});

startBtn.addEventListener('click', async () => {
  if (!window.unzipper) return;
  const source = sourcePath.value.trim();
  const dest = destPath.value.trim();
  if (!source || !dest) {
    setStatus('Please select both source and destination folders.', true);
    return;
  }
  setStatus('Starting…');
  startBtn.disabled = true;
  try {
    await window.unzipper.startUnzip(source, dest);
    setStatus('Processing… Check the progress window.');
  } catch (e) {
    setStatus(e.message || 'Something went wrong.', true);
  } finally {
    startBtn.disabled = false;
  }
});

helpBtn.addEventListener('click', () => {
  walkthroughOverlay.hidden = false;
});

walkthroughClose.addEventListener('click', () => {
  walkthroughOverlay.hidden = true;
});

document.querySelectorAll('.help-icon').forEach((el) => {
  const key = el.getAttribute('data-help');
  const text = helpText[key];
  if (!text) return;
  el.addEventListener('mouseenter', (e) => {
    tooltip.textContent = text;
    tooltip.hidden = false;
    const rect = el.getBoundingClientRect();
    tooltip.style.left = Math.min(rect.left, window.innerWidth - 270) + 'px';
    tooltip.style.top = (rect.top - 8) + 'px';
    tooltip.style.transform = 'translateY(-100%)';
  });
  el.addEventListener('mouseleave', () => {
    tooltip.hidden = true;
  });
});
