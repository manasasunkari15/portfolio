import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";

const HomeInfo = ({ currentStage }) => {
  if (currentStage === 1)
    return (
      <div className="flex flex-col items-center gap-2">
        <h1 className='sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5 shadow-lg'>
          Hi, I'm
          <span className='font-semibold mx-2 text-white'>Manasa</span>

          <br />
          A Full Stack Developer from Hyderabad, Telangana
        </h1>

        <div className="mt-4 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-slate-100 animate-pulse flex items-center justify-center gap-2 text-slate-700 text-sm sm:text-base font-medium">
          🎮 Drag left or right to explore • Click 🔊 for sound
        </div>
      </div>
    );

  if (currentStage === 2) {
    return (
      <div className='info-box'>
        <p className='font-medium sm:text-xl text-center'>
          Experienced in Full Stack Development <br /> with Java, Spring Boot, Node, React, MySQL & more
        </p>

        <Link to='/about' className='neo-brutalism-white neo-btn'>
          Learn more
          <img src={arrow} alt='arrow' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    );
  }

  if (currentStage === 3) {
    return (
      <div className='info-box'>
        <p className='font-medium text-center sm:text-xl'>
          Built full-stack applications end-to-end. <br /> Curious about what I've created?
        </p>

        <Link to='/projects' className='neo-brutalism-white neo-btn'>
          Visit my projects
          <img src={arrow} alt='arrow' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    );
  }

  if (currentStage === 4) {
    return (
      <div className='info-box'>
        <p className='font-medium sm:text-xl text-center'>
          Open to new opportunities and collaborations! <br /> I'm just a few keystrokes away
        </p>

        <Link to='/contact' className='neo-brutalism-white neo-btn'>
          Let's talk
          <img src={arrow} alt='arrow' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    );
  }

  return null;
};

export default HomeInfo;
