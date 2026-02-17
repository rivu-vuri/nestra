// const navbar = document.querySelector('.main-nav');

//   window.addEventListener('scroll', () => {
//     if (window.scrollY > 80) {
//       navbar.classList.add('scrolled');
//     } else {
//       navbar.classList.remove('scrolled');
//     }
//   });


  // const tickerItems = document.querySelectorAll('.top-center .ticker-text');
  // let currentIndex = 0;

  // setInterval(() => {
  //   tickerItems[currentIndex].classList.remove('active');

  //   currentIndex = (currentIndex + 1) % tickerItems.length;

  //   tickerItems[currentIndex].classList.add('active');
  // }, 3000); 

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.top-center .ticker-text');
    let index = 0;

    setInterval(() => {
      items[index].classList.remove('active');
      index = (index + 1) % items.length;
      items[index].classList.add('active');
    }, 3000);
});

document.addEventListener('DOMContentLoaded', () => {
    const words = document.querySelectorAll('.hero-rotate .word');
    let index = 0;

    setInterval(() => {
      words[index].classList.remove('active');
      index = (index + 1) % words.length;
      words[index].classList.add('active');
    }, 2500); // hero pacing
});

let lastScroll = 0;


const topBar = document.querySelector('.top-bar');
const navBar = document.querySelector('.main-nav');


window.addEventListener('scroll', () => {
const currentScroll = window.pageYOffset;


if (currentScroll > lastScroll && currentScroll > 80) {
// scrolling DOWN
topBar.classList.add('hide-top');
navBar.classList.add('nav-fixed');
} else {
// scrolling UP
topBar.classList.remove('hide-top');
navBar.classList.remove('nav-fixed');
}


lastScroll = currentScroll;
});

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach(item => observer.observe(item));

const track = document.getElementById("carouselTrack");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const cardWidth = 304; // card width + gap
const totalCards = 6;
let index = 0;

nextBtn.addEventListener("click", () => {
  index++;
  if (index >= totalCards) index = 0;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
});

prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) index = totalCards - 1;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
});

