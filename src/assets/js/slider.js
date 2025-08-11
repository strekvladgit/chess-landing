import { fadeOutAnimation } from './animations';

const removeClassesByRegex = (element, regex) => {
  const classes = Array.from(element.classList);
  classes.forEach(className => {
    if (regex.test(className)) {
      element.classList.remove(className);
    }
  });
}

const setItems = (array, chunkSize) => {
  const result = [];
  
  for (let i = 0; i < array.length; i += chunkSize) {
    const chunk = array.slice(i, i + chunkSize);
    result.push(chunk);
  }
  
  return result;
}

export const initSlider = ({selector, navigation, itemsPerSlide, loop=true, autoplay=false}) => {

  const slider = document.querySelector(selector);
  const items = Array.from(slider.children)
  const slidesArray = setItems(items, itemsPerSlide);
  const slidesNumber = slidesArray.length;
  let currentIndex = 0;
  let slidesMaxHeight = 0;

  items.forEach(item => {
    slidesMaxHeight = Math.max(item.offsetHeight, slidesMaxHeight);
    item.style.width = `${100 / itemsPerSlide}%`
  })

  const slidesRendered = slidesArray.map(item => {
    const slide = document.createElement('div')
    slide.classList.add('slider__item');
    slide.append(...item)

    return slide;
  })

  slider.classList.add('slider')
  slider.style.height = `${slidesMaxHeight}px`;
  slider.append(...slidesRendered)

  const setDisabledButton = (buttonNext, buttonPrev) => {
    const isOnUpperLimit = currentIndex === slidesNumber - 1 && !loop;
    const isOnLowerLimit = currentIndex === 0 && !loop;
    if(isOnUpperLimit){
      buttonNext.setAttribute('disabled', '')
    } else {
      buttonNext.removeAttribute('disabled')
    }

    if(isOnLowerLimit){
      buttonPrev.setAttribute('disabled', '')
    } else {
      buttonPrev.removeAttribute('disabled')
    }
  }

  const setPagination = (pagination) => {
    if(navigation.type === 'dots'){
      const dots = pagination.querySelectorAll('.slider-controls__dot');
      dots.forEach((dot, index) => {
        if(index === currentIndex){
          dot.classList.add('slider-controls__dot--active')
        } else {
          dot.classList.remove('slider-controls__dot--active')
        }
      })
    } else {
      pagination.innerHTML =`${currentIndex * itemsPerSlide + slidesArray[currentIndex].length} / ${items.length}`;
    }
  }

  const initControls = () => {
    const {navSelector, type} = navigation;

    const nav = document.querySelector(navSelector);

    const buttonNext = document.createElement('button');
    const buttonPrev = document.createElement('button');
    const pagination = document.createElement('div');

    let touchStart;
    let touchEnd;

    let interval;

    slider.addEventListener('touchstart', (e) => {
      touchStart = e.changedTouches[0].screenX;
    }, {passive: true});

    slider.addEventListener('touchend', (e) => {
      touchEnd = e.changedTouches[0].screenX;
      swipeSlide();
    }, {passive: true});

    const swipeSlide = () => {
      const difference = touchStart - touchEnd;
      if (Math.abs(difference) < 50) return;

      if (difference > 0) {
        goToSlide(currentIndex+1, 'left');
      } else {
        goToSlide(currentIndex-1, 'right');
      }
    }

    const goToSlide = (position, direction) => {
      setSlide(position, direction);
      setDisabledButton(buttonNext, buttonPrev);
      setPagination(pagination);
      resetAutoplay();
    }


    nav.classList.add('slider-controls');
    if(type === 'dots'){
      pagination.classList.add('slider-controls__dots')
      for(let i = 0; i < slidesNumber; i++) {
        const dot = document.createElement('div')
        dot.classList.add('slider-controls__dot')
        dot.addEventListener('click', () => {
          setSlide(i, 'right');
          setDisabledButton(buttonNext, buttonPrev);
          setPagination(pagination);
        })
        pagination.appendChild(dot)
      }
    } else {
      pagination.classList.add('slider-controls__counter')
    }

    buttonNext.classList.add('slider-controls__button', 'slider-controls__button--next');
    buttonPrev.classList.add('slider-controls__button', 'slider-controls__button--prev');

    setDisabledButton(buttonNext, buttonPrev);
    setPagination(pagination)

    buttonNext.addEventListener('click', () => {
      goToSlide(currentIndex+1, 'bottom');
    });

    buttonPrev.addEventListener('click', () => {
      goToSlide(currentIndex-1, 'bottom');
    })

    nav.append(buttonPrev, pagination, buttonNext);

    const startAutoplay = () => {
      if (interval) clearInterval(interval);
      
      interval = setInterval(() => {
        goToSlide(currentIndex+1);
      }, 5000); //+1 секунда на анимацию
    }

    const resetAutoplay = () => {
      if(autoplay){
        if (interval) clearInterval(interval);
        setTimeout(startAutoplay, 3000);
      }
    }

    resetAutoplay();
    
  }

  const setSlide = (current = 0, direction='bottom') => { 
    if(current > slidesNumber - 1){
      if(!loop) return;
      current = 0;
    }
    if(current < 0){
      if(!loop) return;
      current = slidesNumber - 1;
    }
    currentIndex = current;
    slidesRendered.forEach((slide, index)=>{
      requestAnimationFrame(()=>{
        fadeOutAnimation({
          element: slide,
          direction,
          callback: () => {
            if(index === current) {
              removeClassesByRegex(slide, /^from-/);
              slide.classList.add('slider__item--actvie', `from-${direction}`);
              
            } else {
              slide.classList.remove('slider__item--actvie');
            }
          },
        })
      })
    })
  }

  setSlide();

  if(navigation){
    initControls();
  }
}
