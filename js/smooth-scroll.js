// Preserve native anchor navigation when motion is reduced or the library is unavailable.
if (window.SweetScroll && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const navbar = document.getElementById("navBar");
  new SweetScroll({
    trigger: 'a[href^="#"]:not([href="#"])',
    easing: "easeOutQuint",
    offset: navbar ? navbar.getBoundingClientRect().height - 80 : 0,
  });
}
