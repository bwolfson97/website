// Tap a robot and it reacts.
for (const bot of document.querySelectorAll('.bot')) {
  let timer;
  bot.addEventListener('click', () => {
    bot.classList.remove('hey');
    void bot.offsetWidth; // restarts the swing if it is tapped twice
    bot.classList.add('hey');
    clearTimeout(timer);
    timer = setTimeout(() => bot.classList.remove('hey'), 2200);
  });
}
// An image title in a post, ![alt](file "title"), becomes its caption.
for (const img of document.querySelectorAll('.post img[title]')) {
  const figure = document.createElement('figure');
  const caption = document.createElement('figcaption');
  caption.textContent = img.title;
  img.removeAttribute('title');
  img.replaceWith(figure);
  figure.append(img, caption);
}
