import aboutImg from "../assets/web1.jpg";

const About = () => {
  return (
    <section id="about" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* LEFT IMAGE (TOP ALIGNED) */}
          <div className="flex justify-center md:justify-start items-start">
            <img
              src={aboutImg}
              alt="about"
              className="mt-20 w-full max-w-md md:max-w-lg rounded-lg transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-blue-400">Me</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4">
              I hold a Bachelor of Technology (B.Tech) in Computer Science and Engineering
              from Bundelkhand University.
            </p>

            <p className="text-gray-400 leading-relaxed mb-4">
              I am a passionate MERN Stack Developer with hands-on experience in building
              scalable full-stack web applications using React, Node.js, Express, and MongoDB.
            </p>

            <p className="text-gray-400 leading-relaxed mb-4">
              I focus on writing clean, efficient, and maintainable code while creating
              intuitive and user-friendly interfaces. I enjoy solving real-world problems
              and continuously improving my development skills.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              Currently, I am seeking opportunities where I can contribute effectively,
              learn new technologies, and grow as a professional developer.
            </p>

            {/* INFO CARDS */}
            <div className="grid grid-cols-2 gap-4">

              <div className="bg-gray-800/60 backdrop-blur-md border border-gray-700 p-4 rounded-xl hover:border-blue-400/40 transition duration-300">
                <h3 className="text-blue-400 font-semibold mb-1">Education</h3>
                <p className="text-gray-300 text-sm">B.Tech (CSE)</p>
              </div>

              <div className="bg-gray-800/60 backdrop-blur-md border border-gray-700 p-4 rounded-xl hover:border-blue-400/40 transition duration-300">
                <h3 className="text-blue-400 font-semibold mb-1">Projects</h3>
                <p className="text-gray-300 text-sm">5+ Completed</p>
              </div>

              <div className="bg-gray-800/60 backdrop-blur-md border border-gray-700 p-4 rounded-xl hover:border-blue-400/40 transition duration-300">
                <h3 className="text-blue-400 font-semibold mb-1">Speciality</h3>
                <p className="text-gray-300 text-sm">Full Stack (MERN)</p>
              </div>

              <div className="bg-gray-800/60 backdrop-blur-md border border-gray-700 p-4 rounded-xl hover:border-blue-400/40 transition duration-300">
                <h3 className="text-blue-400 font-semibold mb-1">Location</h3>
                <p className="text-gray-300 text-sm">India</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;