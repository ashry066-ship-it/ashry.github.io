(() => {
  if (document.querySelector(".floating-whatsapp")) return;

  const style = document.createElement("style");
  style.textContent = `
    .floating-whatsapp {
      position: fixed;
      inset-inline-end: 18px;
      bottom: calc(18px + env(safe-area-inset-bottom, 0px));
      z-index: 1000;
      width: 58px;
      height: 58px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #25d366;
      color: #fff;
      box-shadow: 0 8px 24px rgba(18, 52, 33, .28);
      text-decoration: none;
      transition: transform .2s, box-shadow .2s;
    }
    .floating-whatsapp:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 28px rgba(18, 52, 33, .34);
    }
    .floating-whatsapp svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }
    @media (max-width: 420px) {
      .floating-whatsapp {
        inset-inline-end: 14px;
        bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        width: 54px;
        height: 54px;
      }
    }
  `;
  document.head.appendChild(style);

  const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const href = isMobileDevice
    ? "whatsapp://send?phone=201002031004"
    : "https://wa.me/201002031004";

  const link = document.createElement("a");
  link.className = "floating-whatsapp";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", "تواصل معنا عبر واتساب");
  link.title = "تواصل معنا عبر واتساب";
  link.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.54 0 .22 5.32.22 11.86c0 2.09.55 4.13 1.59 5.93L.13 24l6.37-1.67a11.84 11.84 0 0 0 5.57 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.42-8.41Zm-8.44 18.2h-.01a9.82 9.82 0 0 1-5.01-1.37l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.83 9.83 0 0 1-1.51-5.17c0-5.42 4.41-9.83 9.84-9.83 2.63 0 5.1 1.02 6.95 2.88a9.76 9.76 0 0 1 2.88 6.96c0 5.43-4.41 9.81-9.78 9.81Zm5.39-7.35c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  `;
  document.body.appendChild(link);
})();
