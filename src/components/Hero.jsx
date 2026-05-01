
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

// 👇 image import
import heroImg from "../assets/hero2.webp";

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white min-h-screen flex items-center pt-24 md:pt-0">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="text-blue-400">
              <Typewriter
                words={["Abhishek Yadav", "MERN Developer", "Full Stack Developer"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>

          <h3 className="text-2xl md:text-3xl mt-4 font-semibold text-gray-300">
            Building modern & scalable web applications
          </h3>

          <p className="mt-6 text-gray-400 leading-relaxed">
            I build scalable full-stack web applications using React, Node.js,
            Express, and MongoDB. Passionate about creating modern UI and
            efficient backend systems.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-blue-800 hover:bg-blue-900 px-6 py-3 rounded-lg font-medium transition duration-300 shadow-md hover:shadow-blue-800/40"
            >
              View Projects
            </a>

            <a
              href="/abhishek_resume.pdf"
              className="border border-gray-600 hover:border-white px-6 py-3 rounded-lg font-medium transition"
            >
              Download Resume
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5 mt-8 text-2xl text-gray-400">
            <a href="https://github.com/Abhishek99356" target="_blank" rel="noreferrer">
              <FaGithub className="hover:text-white hover:scale-110 transition" />
            </a>
            <a href="https://www.linkedin.com/in/abhishek-yadav-06b297263" target="_blank" rel="noreferrer">
              <FaLinkedin className="hover:text-white hover:scale-110 transition" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={heroImg}
            alt="developer"
            className="w-full max-w-md rounded-xl shadow-lg hover:scale-105 transition duration-300"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;