window.addEventListener("scroll", function () {
    const scrollY = window.scrollY;
  
    const back = document.querySelector(".layer-back");
    const middle = document.querySelector(".layer-middle");
    const front = document.querySelector(".layer-front");
  
    // Different speeds = parallax
    back.style.transform = `translateY(${scrollY * 0.2}px)`;
    middle.style.transform = `translateY(${scrollY * 0.4}px)`;
    front.style.transform = `translateY(${scrollY * 0.6}px)`;
  });