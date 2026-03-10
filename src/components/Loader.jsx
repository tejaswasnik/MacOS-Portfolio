import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./loader.scss";
const Loader = ({ setLoading }) => {
  const barRef = useRef();

  useEffect(() => {
    gsap.to(barRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(".loader", {
          opacity: 0,
          duration: 0.5,
          onComplete: () => setLoading(false),
        });
      },
    });
  }, []);

  return (
    <div className="loader">
      <img src="https://images.seeklogo.com/logo-png/15/2/apple-logo-png_seeklogo-158010.png" alt="logo" />

      <div className="progress">
        <div className="bar" ref={barRef}></div>
      </div>
    </div>
  );
};

export default Loader;
