import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./App.css";

function Cursor() {
  const cursorRef = useRef();

  useEffect(() => {
    const moveCursor = (event) => {
      gsap.to(cursorRef.current, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.15,
        ease: "power2.out",
      });
    };

    document.addEventListener("mousemove", moveCursor);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return <div id="cursor" ref={cursorRef}></div>;
}

export default Cursor;
