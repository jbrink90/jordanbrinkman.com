const backLink = document.querySelector(".page-back");

backLink.addEventListener("click", (event) => {
  // Keep the link destination for new tabs and direct visits.
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const canGoBack = window.navigation?.canGoBack ?? (history.length > 1);
  if (canGoBack) {
    event.preventDefault();
    history.back();
  }
});
