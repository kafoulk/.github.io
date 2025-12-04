document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const captionText = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".lightbox-close");
  const projectImages = document.querySelectorAll(".example-images img, .example-images-2 img");

  // OPEN MODAL
  projectImages.forEach(img => {
    img.style.cursor = "pointer";
    img.addEventListener("click", function(e) {
      e.stopPropagation(); // Stop the template from closing the article
      modal.style.display = "block";
      modalImg.src = this.src;
      captionText.innerHTML = this.alt;
    });
  });

  // CLOSE FUNCTION
  function closeModal() {
    modal.style.display = "none";
    modalImg.classList.remove("zoomed");
  }

  // 1. Click 'X' to close
  closeBtn.addEventListener("click", function(e) {
    e.stopPropagation(); // CRITICAL: Prevents "Jump to Home" bug
    closeModal();
  });

  // 2. Click Background to close
  modal.addEventListener("click", function(e) {
    // Only close if we clicked the dark background, not the image
    if (e.target === modal) {
      e.stopPropagation(); // CRITICAL: Prevents "Jump to Home" bug
      closeModal();
    }
  });

  // 3. Click Image to Zoom
  modalImg.addEventListener("click", function(e) {
    e.stopPropagation(); // Prevents background click from firing
    this.classList.toggle("zoomed");
  });

  // 4. Escape Key
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && modal.style.display === "block") {
      closeModal();
    }
  });
});