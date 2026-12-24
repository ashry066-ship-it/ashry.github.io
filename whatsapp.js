const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

if (isMobileDevice) {
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    link.href = link.href.replace("https://wa.me/", "whatsapp://send?phone=");
  });
}
