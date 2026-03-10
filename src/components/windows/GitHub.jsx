import React from "react";
import MacWindow from "./MacWindow";
import "./github.scss";
import githubData from "../../assets/github.json";
const GitHub = ({ windowName, setWindowState }) => {
  const Gitcard = ({
    data = {
      id: 1,
      image: "",
      title: "",
      description: "",
      tags: [],
      repolink: "",
      demolink: "",
    },
  }) => {
    return (
      <div className="card">
        <img src={data.image} alt="img" />
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <div className="tags">
          {data.tags.map((tag) => (
            <p className="tag">{tag}</p>
          ))}
        </div>
        <div className="urls">
          <a href={data.repolink}>Repository</a>
          {data.demolink && <a href={data.demolink}>Demo</a>}
        </div>
      </div>
    );
  };
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState} width="40vw" height="40vw" x={400} y={50}>
      <div className="cards">
        {githubData.map((project) => {
          return <Gitcard data={project} />;
        })}
      </div>
    </MacWindow>
  );
};

export default GitHub;
