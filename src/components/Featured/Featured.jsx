import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import './style.css'
import { Flip } from "gsap/Flip";
gsap.registerPlugin(ScrollTrigger,Flip);
const Featured = () => {
  const galleryRef = useRef(null);
  let flipCtx = useRef(null);

  const createTween = () => {
    if (!galleryRef.current) return;

    const galleryElement = galleryRef.current;
    const galleryItems = galleryElement.querySelectorAll(".gallery__item");

    flipCtx.current && flipCtx.current.revert();
    galleryElement.classList.remove("gallery--final");

    flipCtx.current = gsap.context(() => {
      galleryElement.classList.add("gallery--final");
      const flipState = Flip.getState(galleryItems);
      galleryElement.classList.remove("gallery--final");

      const flip = Flip.to(flipState, {
        simple: true,
        ease: "expoScale(1, 5)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: galleryElement,
          start: "center center",
          end: "+=100%",
          scrub: true,
          pin: galleryElement.parentNode,
          // markers: true
        },
      });
      tl.add(flip);

      return () => gsap.set(galleryItems, { clearProps: "all" });
    });
  };

  useEffect(() => {
    createTween();
    window.addEventListener("resize", createTween);

    return () => {
      window.removeEventListener("resize", createTween);
      flipCtx.current && flipCtx.current.revert();
    };
  }, []);

  return (
    <>
      <div className="gallery-wrap">
        <div
          className="gallery gallery--bento gallery--switch"
          id="gallery-8"
          ref={galleryRef}
        >
          <div className="gallery__item">
            <img
              src="./public/flower8.jpeg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower2.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower1.jpg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower4.avif"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower5.webp"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower6.jpeg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower7.jpeg"
              alt=""
            />
          </div>
          <div className="gallery__item">
            <img
              src="./public/flower8.jpeg"
              alt=""
            />
          </div>
        </div>
      </div>

  
    </>
  );
};

export default Featured;