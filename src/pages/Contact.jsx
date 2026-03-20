import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import { Fox } from "../models";
import { Loader } from "../components";

const Contact = () => {
  return (
    <section className="relative flex lg:flex-row flex-col max-container">

      {/* LEFT SIDE */}
      <div className="flex-1 min-w-[50%] flex flex-col justify-center">

        <h1 className="head-text">Contact Me</h1>

        <p className="mt-3 text-slate-600 max-w-xl leading-relaxed">
          I’m actively seeking full-time opportunities as a Software Engineer.
          Feel free to reach out through any of the platforms below — I’d love to connect!
        </p>

        {/* CONTACT CARD */}
        <div className="mt-8 bg-white shadow-lg rounded-2xl p-6 border border-slate-200">

          <div className="flex flex-col gap-5 text-slate-700">

            {/* EMAIL */}
            <div className="flex items-center gap-3">
              <span className="text-lg">📧</span>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <a
                  href="mailto:manasasunkari85@gmail.com"
                  className="text-blue-600 font-medium hover:underline"
                >
                  manasasunkari85@gmail.com
                </a>
              </div>
            </div>


            {/* LINKEDIN */}
            <div className="flex items-center gap-3">
              <span className="text-lg">🔗</span>
              <div>
                <p className="text-sm text-slate-500">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/manasa-devi-sunkari-4946b727a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:underline"
                >
                  linkedin.com/in/manasa-devi-sunkari
                </a>
              </div>
            </div>

            {/* GITHUB */}
            <div className="flex items-center gap-3">
              <span className="text-lg">💻</span>
              <div>
                <p className="text-sm text-slate-500">GitHub</p>
                <a
                  href="https://github.com/manasasunkari15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:underline"
                >
                  github.com/manasasunkari15
                </a>
              </div>
            </div>

            {/* RESUME DOWNLOAD */}
            <div className="flex items-center gap-3">
              <span className="text-lg">📄</span>
              <div>
                <p className="text-sm text-slate-500">Resume</p>
                <a
                  href="https://drive.google.com/uc?export=download&id=1Dcno9Jd7pT4oJinbf0OGGWIYTL6_gFCI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition"
                >
                  Download Resume
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE (3D MODEL) */}
      <div className="lg:w-1/2 w-full lg:h-auto md:h-[550px] h-[350px]">
        <Canvas
          camera={{
            position: [0, 0, 5],
            fov: 75,
            near: 0.1,
            far: 1000,
          }}
        >
          <directionalLight position={[0, 0, 1]} intensity={2.5} />
          <ambientLight intensity={1} />
          <pointLight position={[5, 10, 0]} intensity={2} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            intensity={2}
          />

          <Suspense fallback={<Loader />}>
            <Fox
              currentAnimation="idle"
              position={[0.5, 0.35, 0]}
              rotation={[12.629, -0.6, 0]}
              scale={[0.5, 0.5, 0.5]}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default Contact;