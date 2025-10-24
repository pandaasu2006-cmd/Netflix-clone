document.addEventListener("DOMContentLoaded", () => {
  const movieBox = document.querySelector('.movies');
  const leftBtn = document.querySelector('.scroll-btn.left');
  const rightBtn = document.querySelector('.scroll-btn.right');
  const scrollAmount = 500;

  // Initially hide left button
  leftBtn.style.display = "none";

  rightBtn.addEventListener('click', () => {
    movieBox.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(updateButtons, 400);
  });

  leftBtn.addEventListener('click', () => {
    movieBox.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    setTimeout(updateButtons, 400);
  });

  function updateButtons() {
    const maxScrollLeft = movieBox.scrollWidth - movieBox.clientWidth;
    const currentScroll = movieBox.scrollLeft;

    // Left button
    if (currentScroll <= 0) {
      leftBtn.style.display = "none";
    } else {
      leftBtn.style.display = "block";
    }

    // Right button
    if (currentScroll >= maxScrollLeft - 10) {
      rightBtn.style.display = "none";
    } else {
      rightBtn.style.display = "block";
    }
  }

  movieBox.addEventListener("scroll", updateButtons);
});