import React from "react";
import MacWindow from "./MacWindow";
import Terminal from "react-console-emulator";
import "./CliTerminal.scss";

const CliTerminal = ({ windowState, setWindowState, windowName }) => {
  const commands = {
    echo: {
      description: "Echo a passed string.",
      usage: "echo <string>",
      fn: (...args) => args.join(" "),
    },

    about: {
      description: "About me",
      usage: "about",
      fn: () => `
Tejas Wasnik
Full-Stack Developer | React • Python • Problem Solving

Passionate about creating innovative web applications.
      `,
    },

    skills: {
      description: "My technical skills",
      usage: "skills",
      fn: () => `
Frontend:
• HTML5
• CSS3
• JavaScript
• React.js

Backend:
• Node.js
• Express.js

Tools:
• Git
• GitHub
• VS Code
• Linux
      `,
    },

    projects: {
      description: "My projects",
      usage: "projects",
      fn: () => `
Recent Projects:

• MacOS Portfolio
  React-based portfolio with terminal UI

• Task Manager
  Full-stack productivity application

• Weather Dashboard
  API-based weather visualization app

• Chat Application
  Real-time messaging using WebSockets
      `,
    },

    contact: {
      description: "Contact information",
      usage: "contact",
      fn: () => `
Email: tejaswasnik@icloud.com
GitHub: github.com/tejaswasnik
LinkedIn: linkedin.com/in/tejaswasnik
      `,
    },
  };

  const welcomeMessage = `

Hello! Welcome to my interactive portfolio.

You can explore my work using terminal commands.

Type 'help' to see all available commands.

Try these commands:
  about      → Learn about me
  skills     → View my technical skills
  projects   → Check out my work
  contact    → Get in touch
`;

  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState} x={800} y={50}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel="tezus@tejaswasnik:~$"
          promptLabelStyle={{ color: "#00ff00" }}
        />
      </div>
    </MacWindow>
  );
};

export default CliTerminal;
