import { useState } from "react";
import emailjs from "@emailjs/browser";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          interest: formData.interest,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("Message Sent!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          interest: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message");
      });
  };

  const skills = [
  "C++",
  "Python",
  "JavaScript",
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "PostgreSQL",
  "SQL",
  "Redux",
  "Mongoose",
  "Git",
  "GitHub",
  "Docker",
  "GitHub Actions",
  "CI/CD",
  "Linux",
  "DSA",
];

  const stockScreenerTech = [
    "Next.js",
    "TypeScript",
    "React",
    "Zustand",
    "TanStack",
    "Tailwind CSS",
    "WebSocket",
  ];

  const smartBatchTech = [
    "React",
    "TypeScript",
    "Tailwind",
    "Node.js",
    "Express",
    "MongoDB",
    "JWT",
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-gray-900 overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-black text-white px-4 sm:px-6 lg:px-10 py-4 sm:py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="border border-blue-500 rounded-lg p-1.5 sm:p-2">
              <span className="text-blue-500 font-bold text-sm sm:text-base">
                {"</>"}
              </span>
            </div>

            <div>
              <p className="text-[10px] sm:text-xs text-gray-400">
                Built by
              </p>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Naitik
              </h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-12">
            <li className="hover:text-blue-400 transition-colors">
              <a href="#overview">Overview</a>
            </li>

            <li className="hover:text-blue-400 transition-colors">
              <a href="#projects">Projects</a>
            </li>

            <li className="hover:text-blue-400 transition-colors">
              <a href="#contact">Contact</a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl sm:text-3xl p-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}

        {/* Mobile Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-black text-white z-50 transform transition-transform duration-300 md:hidden ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-end p-5 sm:p-6">
            <button
              onClick={() => setMenuOpen(false)}
              className="text-3xl hover:text-blue-400 transition-colors"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <ul className="flex flex-col gap-8 px-8 text-xl">
            <li>
              <a
                href="#overview"
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-400 transition-colors"
              >
                Overview
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-400 transition-colors"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-400 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>


      {/* ================= HERO ================= */}
      <section
        id="overview"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 xl:gap-20">

          {/* Profile Image */}
          <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 shrink-0 overflow-hidden rounded-[50px] sm:rounded-[60px] lg:rounded-[80px] shadow-xl bg-white">
            <img
              src="/profile.jpeg"
              alt="Naitik"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Hero Content */}
          <div className="w-full text-center lg:text-left">

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Naitik
              </span>
            </h2>

            <p className="text-xl sm:text-2xl text-gray-600 mb-5">
              Full Stack Developer & ECE Student
            </p>

            <div className="max-w-2xl mx-auto lg:mx-0">
            <p className="text-gray-700 leading-7 sm:leading-8 text-base sm:text-lg">
  I'm a Software Engineering student at MNIT Jaipur with strong foundations
  in C++, Python, Data Structures & Algorithms, and full-stack development.
  I build secure and scalable web applications with experience in REST APIs,
  backend systems, databases, CI/CD pipelines, and Linux-based deployment.
  I'm currently focused on strengthening my software engineering skills
  through real-world projects, competitive programming, and system development.
</p>

              {/* Skills */}
              <div className="mt-8">
                <h3 className="text-lg sm:text-xl font-semibold mb-4">
                  Skills & Technologies
                </h3>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white shadow-md border border-gray-200 text-sm sm:text-base hover:scale-105 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <div className="flex justify-center lg:justify-start mt-8">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 flex justify-between"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              Featured{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
              Some of my recent work and web development projects.
            </p>
          </div>


          {/* Project Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">


            {/* ========== PROJECT 1 ========== */}
            <div className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300 flex flex-col">

              {/* Image */}
              <div className="w-full h-48 sm:h-52 lg:h-56 overflow-hidden">
                <img
                  src="/project1.png"
                  alt="Smart Batch Management System"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">

                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  Smart Batch Management System
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
                  Full-stack student management system for managing ECE batch
                  records, authentication, academic data, dashboards, and
                  reports.
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {smartBatchTech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <a
                    href="https://github.com/naitikwork0104-code/smart-batch-management-system"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 text-center border border-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>


            {/* ========== PROJECT 2 ========== */}
            {/* <div className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300 flex flex-col">

              <div className="w-full h-48 sm:h-52 lg:h-56 overflow-hidden">
                <img
                  src="/project2.png"
                  alt="Dental Clinic Website"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">

                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  Dental Clinic Website
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
                  Professional healthcare website focused on creating a clean
                  user experience and improving patient conversion.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {["Next.js", "TypeScript", "Tailwind"].map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-auto">

                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2.5 rounded-lg hover:scale-[1.02] transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 text-center border border-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition"
                  >
                    GitHub
                  </a>

                </div>
              </div>
            </div> */}


            {/* ========== PROJECT 3 ========== */}
            <div className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300 flex flex-col">

              {/* Image */}
              <div className="w-full h-48 sm:h-52 lg:h-56 overflow-hidden">
                <img
                  src="/project3.png"
                  alt="Stock Screener"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">

                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  Stock Screener
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
                  Production-grade stock screener supporting 5,200+ stocks
                  with advanced filtering, virtualized data tables,
                  real-time price updates, watchlists, and interactive
                  technical-analysis charts.
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {stockScreenerTech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">


                  <a
                    href="https://github.com/naitikwork0104-code/Stock-Screener"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 text-center border border-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition"
                  >
                    GitHub
                  </a>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.15em] sm:tracking-[0.3em] uppercase mb-8">
              Online Inquiry
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 sm:space-y-5"
            >

              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                required
                className="w-full border border-gray-200 bg-gray-50 p-3.5 sm:p-4 rounded-md outline-none focus:border-blue-500 transition"
              />

              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                required
                className="w-full border border-gray-200 bg-gray-50 p-3.5 sm:p-4 rounded-md outline-none focus:border-blue-500 transition"
              />

              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value,
                  })
                }
                className="w-full border border-gray-200 bg-gray-50 p-3.5 sm:p-4 rounded-md outline-none focus:border-blue-500 transition"
              />

              <select
                value={formData.interest}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    interest: e.target.value,
                  })
                }
                required
                className="w-full border border-gray-200 bg-gray-50 p-3.5 sm:p-4 rounded-md outline-none focus:border-blue-500 transition"
              >
                <option value="">Select An Interest</option>

                <option value="Website Development">
                  Website Development
                </option>

                <option value="Website Redesign">
                  Website Redesign
                </option>

                <option value="Frontend Development">
                  Frontend Development
                </option>

                <option value="Full Stack Project">
                  Full Stack Project
                </option>
              </select>

              <textarea
                rows={6}
                placeholder="Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                required
                className="w-full border border-gray-200 bg-gray-50 p-3.5 sm:p-4 rounded-md outline-none focus:border-blue-500 transition resize-none"
              />

              <button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-500 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-md hover:scale-[1.02] hover:shadow-lg transition-all duration-300 font-medium"
              >
                Send Message
              </button>

            </form>
          </div>


          {/* Contact Details */}
          <div className="flex flex-col justify-start">

            <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.15em] sm:tracking-[0.3em] uppercase mb-8">
              Contact Details
            </h2>

            <div className="space-y-8 sm:space-y-10">

              {/* Email */}
              <div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  Email
                </h3>

                <a
                  href="mailto:naitik.work0104@gmail.com"
                  className="text-gray-600 break-all hover:text-blue-600 transition"
                >
                  naitik.work0104@gmail.com
                </a>
              </div>


              {/* Location */}
              <div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  Location
                </h3>

                <p className="text-gray-600">
                  Gujarat, India
                </p>
              </div>


              {/* LinkedIn */}
              <div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  LinkedIn
                </h3>

                <a
                  href="https://www.linkedin.com/in/naitik-vadher/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  linkedin.com/in/naitik-vadher
                </a>
              </div>


              {/* GitHub */}
              <div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  GitHub
                </h3>

                <a
                  href="https://github.com/naitikwork0104-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  github.com/naitikwork0104-code
                </a>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ================= FOOTER ================= */}
      <footer className="bg-black text-white py-6 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Naitik. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;

