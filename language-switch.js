const languageLinks = document.querySelectorAll(".language-switch a");

function syncLanguageLinks() {
  for (const link of languageLinks) {
    const destination = new URL(link.href);
    destination.hash = window.location.hash;
    link.href = destination.href;
  }
}

syncLanguageLinks();
window.addEventListener("hashchange", syncLanguageLinks);
