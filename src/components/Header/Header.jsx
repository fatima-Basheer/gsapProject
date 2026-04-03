// import React from "react";
// import "./style.css";
// function Header() {
//   return (
//     <section className="header-container">
//       <ul className="header-menu">
//         <li>Intro</li>
//         <li>About</li>
//         <li>Featured</li>
//       </ul>
//       <h1 id='header-text'>Art Objects</h1>
//     </section>
//   );
// }

// export default Header;
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./style.css";

function Header() {
  const headerRef = useRef(null);
  

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 700, opacity: 0 },  // start below
      { y: 0, opacity: 1, duration: 1.2, ease: "power2" } // move to final position
    );
  }, []);

  return (
    <section className="header-container">
      <ul className="header-menu">
        <li>Intro</li>
        <li>About</li>
        <li>Featured</li>
      </ul>
      <h1 id="header-text" ref={headerRef}>
        Art Objects
      </h1>
    </section>
  );
}

export default Header;


