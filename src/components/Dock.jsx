import React, { useEffect } from "react";
import "./dock.scss";
import gsap from "gsap";

const Dock = ({ windowState, setWindowState }) => {

  useEffect(() => {
    gsap.from(".dock", {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });

    gsap.from(".icon", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: "power3.out",
      delay: 0.3
    });
  }, []);

  const hoverIn = (e) => {
    gsap.to(e.currentTarget, {
      y: -12,
      scale: 1.2,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const hoverOut = (e) => {
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    });
  };

  const bounceIcon = (e) => {
    gsap.fromTo(
      e.currentTarget,
      { y: -12 },
      {
        y: -28,
        duration: 0.25,
        yoyo: true,
        repeat: 1,
        ease: "power2.out"
      }
    );
  };

  return (
    <footer className="dock">

      <div
        className="icon github"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          setWindowState((state) => ({ ...state, github: true }));
        }}
      >
        <img src="/doc_icons/github.png" alt="github" />
      </div>

      <div
        className="icon notes"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          setWindowState((state) => ({ ...state, notes: true }));
        }}
      >
        <img src="/doc_icons/notes.png" alt="notes" />
      </div>

      <div
        className="icon pdf"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          setWindowState((state) => ({ ...state, resume: true }));
        }}
      >
        <img src="/doc_icons/pdf.png" alt="pdf" />
      </div>

      <div
        className="icon music"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          setWindowState((state) => ({ ...state, music: true }));
        }}
      >
        <img src="/doc_icons/spotify.png" alt="music" />
      </div>

      <div
        className="icon linkedin"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          window.open("https://www.linkedin.com/in/tejaswasnik/", "_blank");
        }}
      >
        <img src="/doc_icons/linkedin.png" alt="linkedin" />
      </div>

      <div
        className="icon mail"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          window.open("mailto:tejaswasnik@icloud.com", "_blank");
        }}
      >
        <img src="/doc_icons/mail.png" alt="mail" />
      </div>

      <div
        className="icon terminal"
        onMouseEnter={hoverIn}
        onMouseLeave={hoverOut}
        onClick={(e) => {
          bounceIcon(e);
          setWindowState((state) => ({ ...state, cliTerminal: true }));
        }}
      >
        <img src="/doc_icons/terminal.webp" alt="terminal" />
      </div>

    </footer>
  );
};

export default Dock;