import "./Intro.css";
import { useNavigate } from "react-router-dom";
import meshLogo from "../../assets/meshlogo.png";
import Icon1 from "../../assets/Icon1.svg";
import Icon2 from "../../assets/Icon2.svg";
import Icon3 from "../../assets/Icon3.svg";

export default function Intro() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Icon1,
      text: "Bring all your documents into one secure AI workspace",
    },
    {
      icon: Icon2,
      text: "Organize and manage the documents that power your AI",
    },
    {
      icon: Icon3,
      text: "Your knowledge base, accessible through a simple chat interface",
    },
  ];

  return (
    <section className="intro">
      <h1 className="intro__title">
        Welcome to Mesh AI
        <img
          className="intro__title-logo"
          src={meshLogo}
          alt=""
        />
      </h1>

      <div className="intro__features">
        {features.map((feature) => (
          <article className="intro__feature" key={feature.text}>
            <img
              className="intro__feature-icon"
              src={feature.icon}
              alt=""
            />
            <p className="intro__feature-text">{feature.text}</p>
          </article>
        ))}
      </div>

      <p className="intro__prompt">
        Start by creating your Organization's Knowledge Base
      </p>
      <button
        className="intro__start-button"
        type="button"
        onClick={() => navigate("/knowledge")}
      >
        Start
      </button>
    </section>
  );
}