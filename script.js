const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "0.6s ease";
});

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < window.innerHeight - 60) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});
