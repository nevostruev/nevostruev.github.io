// Open the full-size image selected by <picture>, including after a theme change.
for (const image of document.querySelectorAll(".gallery a picture img")) {
  const link = image.closest("a");
  function updateLink() {
    if (image.currentSrc) link.href = image.currentSrc;
  }
  image.addEventListener("load", updateLink);
  updateLink();
}
