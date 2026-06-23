// Handles explicit button press redirect to Drive links.
// Opens link in a new tab (no embedding, no Drive app).
document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('.video-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function () {
      const url = btn.getAttribute('data-url');
      if (!url) return;
      // Open in a new tab, ensure noopener for security
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
    });
  });
});
