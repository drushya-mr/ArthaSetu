/* App entry point: modules are loaded in dependency order. */
document.addEventListener("DOMContentLoaded", () => {
  window.ArthaLedger.init();
  window.ArthaInventory.init();
  window.ArthaReports.render();
  window.ArthaVoice.init();
  window.ArthaUI.init();
});
