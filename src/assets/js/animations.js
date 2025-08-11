export const fadeOutAnimation = ({element, position = 0, opacity = 100, callback, direction='bottom'}) => {
  position = position + 1;
  opacity = opacity - 5;
  switch (direction) {
    case 'bottom':
      element.style.transform = `translateY(${position}px)`;
      break;
    case 'top':
      element.style.transform = `translateY(${-position}px)`;
      break;
    case 'right':
      element.style.transform = `translateX(${position}px)`;
      break;
    case 'left':
      element.style.transform = `translateX(${-position}px)`;
      break;
  }
  
  element.style.opacity = `${opacity}%`;
  if(position < 25) {
    requestAnimationFrame(()=>{
      fadeOutAnimation({
        element,
        direction,
        position,
        opacity,
        callback
      })
    })
  } else {
    element.style.transform = ``;
    element.style.opacity = '1';
    if(callback){
      callback();
    }
  }
}
