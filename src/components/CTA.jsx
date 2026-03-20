import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="cta bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl shadow-lg px-8 py-12 mt-20 text-center">

      <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 leading-snug">
        Seeking Full-Time Opportunities as a{" "}
        <span className="text-blue-600">Full Stack Developer</span>
      </h2>

      <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
        I’m eager to contribute to impactful projects and build scalable,
        high-performance applications. Let’s connect and create something meaningful.
      </p>

      <Link
        to="/contact"
        className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition-all duration-300"
      >
        Contact Me
      </Link>
    </section>
  );
};

export default CTA;