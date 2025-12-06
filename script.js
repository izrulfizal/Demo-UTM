const playReelBtn = document.getElementById('playReel');
const reelToast = document.getElementById('reelToast');
const closeToast = document.getElementById('closeToast');

const toggleToast = (show) => {
  if (!reelToast) return;
  reelToast.classList.toggle('show', show);
};

playReelBtn?.addEventListener('click', () => {
  toggleToast(true);
  setTimeout(() => toggleToast(false), 6000);
});

closeToast?.addEventListener('click', () => toggleToast(false));
