// =========================
// Accordion logic
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const accordionItems = document.querySelectorAll(".accordion__item");

  if (!accordionItems.length) return;

  // Set initial ARIA attributes
  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');
    const isOpen = item.classList.contains('is-open');
    trigger.setAttribute('aria-expanded', isOpen);
  });

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion__trigger");

    trigger.addEventListener("click", () => {
      const currentlyOpen = item.classList.contains("is-open");

      // Close all items first
      accordionItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        otherItem.querySelector(".accordion__trigger").setAttribute("aria-expanded", "false");
      });

      // If the clicked item wasn't already open, open it
      if (!currentlyOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
});
