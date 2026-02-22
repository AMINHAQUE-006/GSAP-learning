const tl = gsap.timeline();
  
function toggleMenu() {
      document.getElementById("navLinks").classList.toggle("active");
    }


tl.from(['.logo', 'li'], {
  y: -20,
  opacity: 0,
  duration: 1,
  delay: .5,
  yoyo: true,

})

tl.from('h1', {
  y: 20,
  opacity: 0,
  duration: 1,
  scale: 0.2
})