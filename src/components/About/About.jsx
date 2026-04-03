import React from "react";
import './style.css'
import SectionHeader from "../SectionHeader/SectionHeader";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import SplitType from "split-type";
import { useEffect } from "react";
function About() {

useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  const split = new SplitType("#headline", {
    types: "words",
  });

  const animation = gsap.from(split.words, {
    y: 80,
    opacity: 0,
    stagger: 0.08,
    duration: 0.3,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#headline",
      start: "top 85%",
    
    },
  });

  return () => {
    split.revert();
    animation.kill();
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}, []);
  return (
    <section className="about-section">
      <SectionHeader title="about"/>
      <p id="headline">
        Welcome to our blooming world of flowers, where every petal tells a
        story and every arrangement is crafted with care.From elegant roses to
        cheerful lilies, our floral designs are created to inspire joy and
        express emotions beautifully. With a passion for quality and creativity,
        we ensure every bouquet delivers freshness, fragrance, and a touch of
        nature magic right to your doorstep.
      </p>
  
    </section>
  );
}

export default About;
