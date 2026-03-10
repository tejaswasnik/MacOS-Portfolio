import React from "react";
import MacWindow from "./MacWindow";
import "./resume.scss";
const Resume = ({ windowName, setWindowState }) => {
  return (
    <MacWindow
      windowName={windowName}
      setWindowState={setWindowState}
      width="40vw"
      height="40vw"x={600} y={50}
    >
      <div className="resume-wrapper">
        <embed src="/resume.pdf"></embed>
      </div>
    </MacWindow>
  );
};

export default Resume;
