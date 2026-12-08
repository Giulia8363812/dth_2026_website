// here we state global variables

const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");

let artInFocus = articles.findIndex((article) => {
  const pageLink = article.querySelector("a[href]");

  return (
    pageLink &&
    new URL(pageLink.href).searchParams.get("page") === document.body.id
  );
});

if (artInFocus < 0) {
  artInFocus = 0;
}


const featureArt = (index) => {
  articles.forEach((art, i) => {
    const isFocused = i === index;
    art.classList.toggle("inFocusArt", isFocused);
    art.classList.toggle("outOfFocusArt", !isFocused);
  });

  artInFocus = index;
  btnLeft.disabled = index === 0;
  btnRight.disabled = index === articles.length - 1;
};

const moveCarousel = (direction) => {
  const nextIndex = artInFocus + direction;

  if (nextIndex >= 0 && nextIndex < articles.length) {
    featureArt(nextIndex);
  }
};

if (articles.length > 0 && btnLeft && btnRight) {
  featureArt(artInFocus);
  btnLeft.addEventListener("click", () => moveCarousel(-1));
  btnRight.addEventListener("click", () => moveCarousel(1));
}