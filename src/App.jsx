import React, { useState } from "react";
import "./app.scss";

import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Dock from "./components/Dock";

import Github from "./components/windows/GitHub";
import Notes from "./components/windows/Notes";
import Resume from "./components/windows/Resume";
import Music from "./components/windows/Music";
import CliTerminal from "./components/windows/CliTerminal";

const App = () => {

  const [loading, setLoading] = useState(true);

  const [windowState, setWindowState] = useState({
    github: false,
    notes: false,
    resume: false,
    music: false,
    cliTerminal: false,
  });

  if (loading) {
    return <Loader setLoading={setLoading} />;
  }

  return (
    <main className="desktop">

      <Nav />

      <Dock
        windowState={windowState}
        setWindowState={setWindowState}
      />

      {windowState.github && (
        <Github
          windowName="github"
          windowState={windowState}
          setWindowState={setWindowState}
        />
      )}

      {windowState.notes && (
        <Notes
          windowName="notes"
          windowState={windowState}
          setWindowState={setWindowState}
        />
      )}

      {windowState.resume && (
        <Resume
          windowName="resume"
          windowState={windowState}
          setWindowState={setWindowState}
        />
      )}

      {windowState.music && (
        <Music
          windowName="music"
          windowState={windowState}
          setWindowState={setWindowState}
        />
      )}

      {windowState.cliTerminal && (
        <CliTerminal
          windowName="cliTerminal"
          windowState={windowState}
          setWindowState={setWindowState}
        />
      )}

    </main>
  );
};

export default App;