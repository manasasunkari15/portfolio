import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { CTA } from "../components";
import { experiences, skills } from "../constants";

import "react-vertical-timeline-component/style.min.css";

const About = () => {
  return (
    <section className="max-container">

      {/* HEADER */}
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Manasa Sunkari
        </span>{" "}
        👋
      </h1>

      {/* ABOUT TEXT */}
      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          A Full Stack Developer based in Hyderabad, India with around 1 year of experience building scalable, secure, and high-performance web applications. I specialize in backend development using Java, Spring, Spring Boot, and Spring Security (JWT, OAuth, Keycloak), along with Node.js. On the frontend, I work with HTML, CSS, Tailwind CSS, JavaScript, and React.js to create responsive and user-friendly interfaces. I have a strong foundation in databases including MySQL and PostgreSQL, and I regularly use tools like Git, Postman, Canva, and Google Workspace to streamline development and collaboration.

          I’m passionate about leveraging my skills to contribute to innovative projects that drive business growth, while continuously learning and improving across the full stack.
        </p>
      </div>

      {/* SKILLS */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap gap-8 sm:gap-12">
          {skills.map((skill) => (
            <div className="block-container w-20 h-20" key={skill.name}>
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="py-16">
        <h3 className="subhead-text">Work Experience</h3>

        <div className="mt-5 flex flex-col gap-3 text-slate-500">
          <p>
            I have contributed to building scalable, secure, and high-performance full-stack applications, with a strong focus on backend security and responsive frontend development. Here's the rundown:
          </p>
        </div>

        <div className="mt-12 flex">
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                iconStyle={{ background: experience.iconBg }}
                icon={
                  <div className="flex justify-center items-center w-full h-full">
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className="w-[60%] h-[60%] object-contain"
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className="text-black text-xl font-poppins font-semibold">
                    {experience.title}
                  </h3>
                  <p className="text-black-500 font-medium text-base">
                    {experience.company_name}
                  </p>
                </div>

                <ul className="my-5 list-disc ml-5 space-y-2">
                  {experience.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className="text-black-500/70 text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      {/* EDUCATION */}
      <div className="py-16">
        <h3 className="subhead-text">Education</h3>

        <div className="mt-10 bg-white shadow-md rounded-2xl p-8 border border-slate-200 space-y-8">

          {/* B.Tech */}
          <div>
            <h4 className="text-xl font-semibold text-slate-800">
              B.Tech in Computer Science Engineering
            </h4>
            <p className="text-slate-600 mt-1">
              Gokaraju Lailavathi Engineering College, Hyderabad
            </p>
            <p className="text-slate-500 text-sm">
              Affiliated to Osmania University
            </p>
            <p className="text-sm text-slate-500 mt-1">
              2021 – 2025
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-200" />

          {/* Intermediate */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800">
              Intermediate (MPC)
            </h4>
            <p className="text-slate-600 mt-1">
              Narayana Junior College
            </p>
            <p className="text-sm text-slate-500 mt-1">
              2019 – 2021
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-200" />

          {/* School */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800">
              High School (10th Grade)
            </h4>
            <p className="text-slate-600 mt-1">
              Rosary Convent High School
            </p>
            <p className="text-sm text-slate-500 mt-1">
              2018 – 2019
            </p>
          </div>

        </div>
      </div>

      {/* CTA */}
      <hr className="border-slate-200" />
      <CTA />
    </section>
  );
};

export default About;