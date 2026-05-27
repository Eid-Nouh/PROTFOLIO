import React, { Component } from "react";
import "./Skills.css";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import { skills } from "../../portfolio";
import { Fade } from "react-reveal";
import FullStackImg from "./FullStackImg";

class SkillSection extends Component {
  render() {
    const theme = this.props.theme;
    const backend = skills.data.find((s) => s.fileName === "BackendImg");
    const devops = skills.data.find((s) => s.fileName === "DevOpsImg");
    const security = skills.data.find((s) => s.fileName === "SecurityImg");

    const SkillCard = ({ skill }) => (
      <div className="skills-main-div">
        {skill.fileName === "BackendImg" && (
          <Fade left duration={2000}>
            <div className="skills-image-div">
              <FullStackImg theme={theme} />
            </div>
          </Fade>
        )}
        <div className="skills-text-div">
          <Fade right duration={1000}>
            <h1 className="skills-heading" style={{ color: theme.text }}>
              {skill.title}
            </h1>
          </Fade>
          <Fade right duration={1500}>
            <SoftwareSkill logos={skill.softwareSkills} />
          </Fade>
          <Fade right duration={2000}>
            <div>
              {skill.skills.map((s, i) => (
                <p
                  key={i}
                  className="subTitle skills-text"
                  style={{ color: theme.secondaryText }}
                >
                  {s}
                </p>
              ))}
            </div>
          </Fade>
        </div>
      </div>
    );

    return (
      <div>
        {backend && <SkillCard skill={backend} />}
        <div className="skills-row">
          {devops && <SkillCard skill={devops} />}
          {security && <SkillCard skill={security} />}
        </div>
      </div>
    );
  }
}

export default SkillSection;
