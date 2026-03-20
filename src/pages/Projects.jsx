import { Link } from "react-router-dom";
import { ShoppingCart, Building, BookOpen, GraduationCap, Users, Camera, Activity } from "lucide-react";

import { CTA } from "../components";
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const ICON_MAP = {
  ShoppingCart,
  Building,
  BookOpen,
  GraduationCap,
  Users,
  Camera,
  Activity
};

const Projects = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        My{" "}
        <span className='blue-gradient_text drop-shadow font-semibold'>
          Projects
        </span>
      </h1>

      <p className='text-slate-500 mt-2 leading-relaxed'>
        I've built numerous projects throughout my journey as a full-stack
        developer — spanning MERN stack e-commerce platforms, Java/Spring Boot
        backend systems, and role-based management portals. These are the ones
        I'm most proud of. Feel free to explore, check out the live links, and
        share your thoughts!
      </p>

      <div className='flex flex-wrap my-20 gap-10 sm:gap-16'>
        {projects.map((project) => (
          <div className='lg:w-[400px] w-full' key={project.name}>
            <div className='block-container w-12 h-12'>
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                {(() => {
                  const Icon = ICON_MAP[project.iconName];
                  return Icon ? (
                    <Icon className='w-1/2 h-1/2 text-slate-800' />
                  ) : null;
                })()}
              </div>
            </div>

            <div className='mt-5 flex flex-col'>
              <h4 className='text-2xl font-poppins font-semibold flex items-center gap-3 flex-wrap'>
                {project.name}
                {project.companyIcon && (
                  <span className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                    <img src={project.companyIcon} alt={project.companyName} className="w-5 h-5 object-contain" />
                    {project.companyName}
                  </span>
                )}
              </h4>
              <p className='mt-2 text-slate-500'>{project.description}</p>

              {project.link && (
                <div className='mt-5 flex items-center gap-2 font-poppins'>
                  <Link
                    to={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='font-semibold text-blue-600'
                  >
                    Live Link
                  </Link>
                  <img
                    src={arrow}
                    alt='arrow'
                    className='w-4 h-4 object-contain'
                  />
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

      <hr className='border-slate-200' />

      <CTA />
    </section>
  );
};

export default Projects;
