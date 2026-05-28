import React, { Component } from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import EducationImg from "../education/EducationImg";
import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion.js";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import Button from "../../components/button/Button";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { Fade } from "react-reveal";
import "../education/EducationComponent.css";
import "./../../pages/projects/Projects.css";
import "./../../containers/experienceAccordion/ExperienceAccordion.css";
import "./../../containers/certifications/Certifications.css";
import "./../../pages/contact/ContactComponent.css";

import { greeting, projectsHeader, experience } from "../../portfolio.js";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import ProjectsData from "../../shared/opensource/projects.json";

const contactPageData = {
  contactSection: {
    title: "Get In Touch",
    profile_image_path: "Profile2.jpg",
    description:
      "I am actively seeking backend engineering and cybersecurity opportunities. Whether you have a project, a full-time role, or just want to connect — feel free to reach out.",
  },
  blogSection: {
    title: "GitHub",
    subtitle:
      "Explore my repositories and contributions — Django backends, security tooling, and full-stack projects.",
    link: "https://github.com/Eid-Nouh",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Location",
    subtitle: "Cairo, Egypt",
    locality: "Cairo",
    country: "Egypt",
    region: "Cairo Governorate",
    postalCode: "",
    streetAddress: "Cairo",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/example",
  },
  phoneSection: {
    title: "+20 1097710346",
    subtitle: "",
  },
};

class Home extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div>
        <Header theme={theme} />
        <Greeting theme={theme} />
        <Skills theme={theme} />
        <div className="basic-experience">
          <Fade bottom duration={2000} distance="40px">
            <div className="experience-heading-div">
              <div className="experience-heading-text-div">
                <h1
                  className="experience-heading-text"
                  style={{ color: theme.text }}
                >
                  Experience
                </h1>
                <h3
                  className="experience-heading-sub-text"
                  style={{ color: theme.text }}
                >
                  {experience.subtitle}
                </h3>
              </div>
            </div>
          </Fade>
          <ExperienceAccordion sections={experience.sections} theme={theme} />
        </div>
        <div className="education-main">
          <div className="basic-education">
            <Fade bottom duration={2000} distance="40px">
              <div className="heading-div">
                <div className="heading-img-div">
                  <EducationImg theme={theme} />
                </div>
                <div className="heading-text-div">
                  <h1 className="heading-text" style={{ color: theme.text }}>
                    Education
                  </h1>
                  <h3
                    className="heading-sub-text"
                    style={{ color: theme.text }}
                  >
                    Basic Qualification and Certifcations
                  </h3>
                </div>
              </div>
            </Fade>
            <Educations theme={theme} />
          </div>
        </div>
        <Certifications theme={theme} />
        <div className="basic-projects">
          <Fade bottom duration={2000} distance="40px">
            <div className="projects-heading-div">
              <div className="projects-heading-text-div">
                <h1
                  className="projects-heading-text"
                  style={{ color: theme.text }}
                >
                  {projectsHeader.title}
                </h1>
                <p
                  className="projects-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {projectsHeader["description"]}
                </p>
              </div>
            </div>
          </Fade>
        </div>
        <div className="repo-cards-div-main">
          {ProjectsData.data.map((repo) => {
            return <GithubRepoCard key={repo.id} repo={repo} theme={theme} />;
          })}
        </div>
        <div style={{ marginBottom: "60px" }}>
          <Button
            text={"More Projects"}
            className="project-button"
            href={greeting.githubProfile}
            newTab={true}
            theme={theme}
          />
        </div>
        <div className="contact-main">
          <div className="basic-contact">
            <Fade bottom duration={1000} distance="40px">
              <div className="contact-heading-div">
                <div className="contact-heading-img-div">
                  <img
                    src={require(`../../assets/images/${contactPageData.contactSection["profile_image_path"]}`)}
                    alt=""
                  />
                </div>
                <div className="contact-heading-text-div">
                  <h1
                    className="contact-heading-text"
                    style={{ color: theme.text }}
                  >
                    {contactPageData.contactSection["title"]}
                  </h1>
                  <p
                    className="contact-header-detail-text subTitle"
                    style={{ color: theme.secondaryText }}
                  >
                    {contactPageData.contactSection["description"]}
                  </p>
                  <SocialMedia theme={theme} />
                  <div className="resume-btn-div">
                    <Button
                      text="See My Resume"
                      newTab={true}
                      href={greeting.resumeLink}
                      theme={theme}
                    />
                  </div>
                </div>
              </div>
            </Fade>
            <Fade bottom duration={1000} distance="40px">
              <div className="blog-heading-div">
                <div className="blog-heading-text-div">
                  <h1
                    className="blog-heading-text"
                    style={{ color: theme.text }}
                  >
                    {contactPageData.blogSection["title"]}
                  </h1>
                  <p
                    className="blog-header-detail-text subTitle"
                    style={{ color: theme.secondaryText }}
                  >
                    {contactPageData.blogSection["subtitle"]}
                  </p>
                  <div className="blogsite-btn-div">
                    <Button
                      text="Visit My Blogsite"
                      newTab={true}
                      href={contactPageData.blogSection.link}
                      theme={theme}
                    />
                  </div>
                </div>
                <div className="blog-heading-img-div">
                  <img
                    src={require(`../../assets/images/${contactPageData.addressSection["avatar_image_path"]}`)}
                    alt=""
                  />
                </div>
              </div>
            </Fade>
            <Fade bottom duration={1000} distance="40px">
              <div className="address-heading-div">
                <div className="address-heading-text-div">
                  <h1
                    className="address-heading-text"
                    style={{ color: theme.text }}
                  >
                    {contactPageData.addressSection["title"]}
                  </h1>
                  <p
                    className="contact-header-detail-text subTitle"
                    style={{ color: theme.secondaryText }}
                  >
                    {contactPageData.addressSection["subtitle"]}
                  </p>
                  <h1
                    className="address-heading-text"
                    style={{ color: theme.text }}
                  >
                    {contactPageData.phoneSection["title"]}
                  </h1>
                  <p
                    className="contact-header-detail-text subTitle"
                    style={{ color: theme.secondaryText }}
                  >
                    {contactPageData.phoneSection["subtitle"]}
                  </p>
                </div>
              </div>
            </Fade>
          </div>
        </div>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default Home;
