
export const initMarquee = () => {
  const marquees = document.querySelectorAll('.marquee__wrap');
  marquees.forEach(marquee => {
    const texts = marquee.querySelectorAll('.marquee__text');
    let speed = 0.5;
    let position = 0;
    let totalWidth = 0;
    let clonedCount = 0;

    
    while(window.innerWidth > totalWidth) {
      console.log(window.innerWidth > totalWidth)
      console.log(window.innerWidth, totalWidth);
      clonedCount++;
      texts.forEach(text => {
        const clone = text.cloneNode(true);
        marquee.appendChild(clone);
        totalWidth += text.offsetWidth; // + отступ
      });
    }
    
    function animate() {
      position -= speed;
      if (position <= -totalWidth / clonedCount) {
        position = 0;
      }
      marquee.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    }
    
    animate();

  })
}
