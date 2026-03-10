const progressScreen = document.getElementById('progressScreen');
const progressText = document.getElementById('progressText');
const completeOverlay = document.getElementById('completeOverlay');
const completeMsg = document.getElementById('completeMsg');
const completeClose = document.getElementById('completeClose');

function markFinished() {
  progressScreen.classList.add('finished');
}

window.unzipper.onProgress((data) => {
  progressText.textContent = `Extracted ${data.done} of ${data.total} archive(s)…`;
});

window.unzipper.onComplete((data) => {
  progressText.textContent = 'Finished!';
  markFinished();
  const total = data.total;
  const done = data.done;
  const errCount = (data.errors || []).length;
  let msg = total === 0
    ? 'No .zip files were found in the source folder.'
    : `All ${total} archive(s) processed.`;
  if (errCount > 0) {
    msg = `${done} of ${total} extracted successfully. ${errCount} had errors.`;
  }
  completeMsg.textContent = msg;
  completeOverlay.hidden = false;
});

window.unzipper.onError((message) => {
  progressText.textContent = 'Error';
  markFinished();
  completeMsg.textContent = message;
  completeOverlay.hidden = false;
});

completeClose.addEventListener('click', () => {
  window.unzipper.closeProgress();
});
