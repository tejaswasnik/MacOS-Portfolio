import React, { useRef } from "react";
import "./nav.scss";
import DateTime from "./DateTime";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Nav = () => {

  const navRef = useRef();

  useGSAP(() => {

    const tl = gsap.timeline();

    tl.from(navRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out"
    })

    .from(".nav-icon", {
      opacity: 0,
      y: -10,
      stagger: 0.1,
      duration: 0.4,
      ease: "power2.out"
    }, "-=0.3")

    .from(".nav-item", {
      opacity: 0,
      duration: 0.4
    }, "-=0.2");

  });

  return (
    <div ref={navRef} className="nav">
      <div className="left">
        <div className="nav-icon name">
          <p>tezus</p>
        </div>
      </div>

      <div className="right">
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </div>
  );
};

export default Nav;