import React from "react";
import MacWindow from "./MacWindow";
import "./music.scss";

const Music = ({ windowName, setWindowState }) => {
  return (
    <MacWindow
      width="20vw"
      windowName={windowName}
      setWindowState={setWindowState}
      x={700} y={50}
    >
      <div className="music-wrapper">
        <iframe
          src="https://open.spotify.com/embed/playlist/2YJ4pWjCU7c2jhP4BHYR9f?utm_source=generator&theme=0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </MacWindow>
  );
};

export default Music;
