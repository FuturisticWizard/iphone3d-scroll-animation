import gsap from "gsap";

export const scrollAnimation = (position, target, onUpdate) => {
  const tl = gsap.timeline();

  //   tl.to(position, {
  //     x: -3.38,
  //     y: -10.74,
  //     z: -5.93,
  //     ease: "none",
  //     scrollTrigger: {
  //       trigger: ".sound-section",
  //       start: "top bottom",
  //       end: "top top",
  //       scrub: 1,
  //       immediateRender: false,
  //     },
  //     onUpdate,
  //   }).to(target, {
  //     x: 1.52,
  //     y: 0.77,
  //     z: -1.08,
  //     ease: "none",
  //     scrollTrigger: {
  //       trigger: ".sound-section",
  //       start: "top bottom",
  //       end: "top top",
  //       scrub: 1,
  //       immediateRender: false,
  //     },
  //   });

  tl.to(position, {
    x: 9.8,
    y: -15.08,
    z: 3.64,
    scrollTrigger: {
      duration: 2900,
      trigger: ".sound-section",
      start: "top bottom",
      end: "top top",
      scrub: 2,
      immediateRender: false,
    },
    onUpdate,
  })
    .to(target, {
      x: -0.29,
      y: -0.91,
      z: 2.34,
      scrollTrigger: {
        trigger: ".sound-section",
        start: "top bottom",
        end: "top top",
        scrub: 3,
        immediateRender: false,
      },
    })
    .to(".jumbotron-section", {
      opacity: 0,
      scrollTrigger: {
        trigger: ".sound-section",
        start: "top bottom",
        end: "top top",
        scrub: 2,
        immediateRender: false,
      },
    })
    .to(".sound-section-content", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".sound-section",
        start: "top bottom",
        end: "top top",
        scrub: 2,
        immediateRender: false,
      },
    })
    .to(position, {
      x: 8.18,
      y: -7.25,
      z: 0.05,
      scrollTrigger: {
        duration: 2900,
        trigger: ".display-section",
        start: "top bottom",
        end: "top top",
        scrub: 2,
        immediateRender: false,
      },
      onUpdate,
    })
    .to(target, {
      x: 1.44,
      y: -0.36,
      z: 0.012,
      scrollTrigger: {
        trigger: ".display-section",
        start: "top bottom",
        end: "top top",
        scrub: 3,
        immediateRender: false,
      },
    });
};
