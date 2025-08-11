import { initMarquee } from "./marquee"
import { initSlider } from "./slider";


document.addEventListener('DOMContentLoaded', () => {

  initMarquee();
  
  if(window.innerWidth >= 767) {
    initSlider({
      selector: '.members__slider',
      itemsPerSlide: 3,
      navigation: {
        navSelector: '.members__controls',
        type: 'numbers'
      },
      autoplay: true,
      loop: true,
    })
  } else {
    initSlider({
      selector: '.members__slider',
      itemsPerSlide: 1,
      navigation: {
        navSelector: '.members__controls',
        type: 'numbers'
      },
      autoplay: true,
      loop: true,
    })
    initSlider({
      selector: '.stages__slider',
      itemsPerSlide: 1,
      navigation: {
        navSelector: '.stages__controls',
        type: 'dots'
      },
      loop: false,
    })
  }
  
})
