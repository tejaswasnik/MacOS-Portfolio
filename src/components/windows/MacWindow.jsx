import React, { useRef } from "react";
import { Rnd } from "react-rnd";
import "./MacWindow.scss";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const MacWindow = ({
  children,
  width = "40vw",
  height = "40vh",
  windowName,
  setWindowState,
  x,
  y,
}) => {
  const windowRef = useRef();

  useGSAP(() => {
    gsap.from(windowRef.current, {
      y: 800,
      scale: 0.1,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    });
  });

  const closeWindow = () => {
    gsap.to(windowRef.current, {
      y: 800,
      scale: 0.1,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
      onComplete: () => {
        setWindowState((state) => ({
          ...state,
          [windowName]: false,
        }));
      },
    });
  };
  return (
    <Rnd
      default={{
        width: width,
        height: height,
        x: x,
        y: y,
      }}
    >
      <div ref={windowRef} className="window">
        <div className="window-nav">
          <div className="dots">
            <div
              onClick={closeWindow}
              className="dot red"
            ></div>

            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>

          <div className="title">
            <p>{windowName} - zsh</p>
          </div>
          <div className="right"></div>
        </div>

        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
