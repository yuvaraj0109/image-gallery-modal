const images = document.querySelectorAll(".gallery img");
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

/* Open Modal */
images.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImage.src = img.src;
    document.body.style.overflow = "hidden"; // prevent background scroll
  });
});

/* Close Modal */
closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

/* ESC key support */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}
