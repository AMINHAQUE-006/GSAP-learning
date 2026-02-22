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

gsap.to('.page2 h2', {
  transform: "translateX(-410%)",
  scrollTrigger: {
    trigger: "page2",
    scroller: "body",
    markers: true,
    start: "top 0%",
    end: "top -100%",
    scrub: 2,
    pin: true
  }
})