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
  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    emailjs.send(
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

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Navbar */}
      <nav className="bg-black text-white px-6 lg:px-10 py-5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="border border-blue-500 rounded-lg p-2">
              <span className="text-blue-500 font-bold">
                {"</>"}
              </span>
            </div>

            <div>
              <p className="text-xs text-gray-400">
                Built by
              </p>

              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Naitik
              </h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-12">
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

          {/* Hamburger Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <>
          {/* Dark Overlay */}
          {menuOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setMenuOpen(false)}
            />
          )}

          {/* Sidebar */}
          <div
            className={`fixed top-0 right-0 h-full w-72 bg-black text-white z-50 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"
              }`}
          >
            <div className="flex justify-end p-6">
              <button
                onClick={() => setMenuOpen(false)}
                className="text-3xl hover:text-blue-400"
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
        </>

      </nav>

      {/* Hero */}
      <section
        id="overview"
        className="max-w-7xl mx-auto px-10 py-20 flex items-center gap-20">
        <div className="w-80 h-80 overflow-hidden rounded-[80px] shadow-xl">
          <img
            src="/profile.jpeg"
            alt="Naitik"
            className="w-full h-full object-contain"
          />
        </div>

        <div>
          <h2 className="text-6xl font-bold mb-4">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Naitik
            </span>
          </h2>

          <p className="text-2xl text-gray-600 mb-5">
            Full Stack Developer & ECE Student
          </p>

          <div className="max-w-2xl">
            <p className="text-gray-700 leading-8 text-lg">
              I'm an ECE student and Full Stack Developer passionate about
              building modern, responsive, and high-performance web applications.
              I focus on creating user-friendly digital experiences that help
              businesses strengthen their online presence and convert visitors
              into customers.
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">
                Skills & Technologies
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "Next.js",
                  "Tailwind CSS",
                  "HTML",
                  "CSS",
                  "C++",
                  "DSA",
                  "Git",
                  "GitHub",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-white shadow-md border border-gray-200 hover:scale-105 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
              <a href="#contact">Contact Me</a>
            </button>
          </div>
        </div>
      </section>




      <section
        id="projects"
        className="max-w-7xl mx-auto px-10 py-24"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-gray-600 text-lg">
            Some of my recent work and web development projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Project 1 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">

            <img
              src="/project1.png"
              alt="Project 1"
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                Restaurant Website
              </h3>

              <p className="text-gray-600 mb-5">
                Modern responsive restaurant website with online menu and reservation system.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  React
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  TypeScript
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Tailwind
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="#"
                  target="_blank"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg"
                >
                  Live Demo
                </a>

                <a
                  href="#"
                  target="_blank"
                  className="border border-gray-300 px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">

            <img
              src="/project2.png"
              alt="Project 2"
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                Dental Clinic Website
              </h3>

              <p className="text-gray-600 mb-5">
                Professional healthcare website focused on patient conversion.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Next.js
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  TypeScript
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Tailwind
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="#"
                  target="_blank"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg"
                >
                  Live Demo
                </a>

                <a
                  href="#"
                  target="_blank"
                  className="border border-gray-300 px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">

            <img
              src="/project3.png"
              alt="Project 3"
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                Stock Screener
              </h3>

              <p className="text-gray-600 mb-5">
                Real-time stock screener with filtering, sorting and analytics dashboard.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  React
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  API
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  Tailwind
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="#"
                  target="_blank"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg"
                >
                  Live Demo
                </a>

                <a
                  href="#"
                  target="_blank"
                  className="border border-gray-300 px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
      <section
        id="contact"
        className="max-w-7xl mx-auto px-10 py-24"
      >
        <div className="grid md:grid-cols-2 gap-16">

          {/* Left Side */}
          <div>
            <h2 className="text-3xl font-bold tracking-[0.3em] uppercase mb-8">
              Online Inquiry
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-md outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-md outline-none focus:border-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-md outline-none focus:border-blue-500"
              />

              <select
                value={formData.interest}
                onChange={(e) =>
                  setFormData({ ...formData, interest: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-md outline-none focus:border-blue-500"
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
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-md outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-md hover:scale-105 hover:shadow-lg transition-all duration-300 font-medium"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-start">
            <h2 className="text-3xl font-bold tracking-[0.3em] uppercase mb-8">
              Contact Details
            </h2>

            <div className="space-y-10 text-center md:text-left">
              <div>
                <p className="text-lg font-medium">
                  naitik.work0104@gmail.com
                </p>

              </div>

              <div>
                <h3 className="font-bold text-xl mb-2">
                  Location
                </h3>

                <p className="text-gray-600">
                  Gujarat,

                  India
                </p>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-2">
                  LinkedIn
                </h3>

                <a
                  href="https://www.linkedin.com/in/naitik-vadher/"
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  linkedin.com/in/naitik-vadher
                </a>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-2">
                  GitHub
                </h3>

                <a
                  href="https://github.com/naitikwork0104-code"
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  github.com/naitikwork0104-code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App





