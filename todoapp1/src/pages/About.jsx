import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* Hero Section */}
      <section className=" from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg max-w-3xl mx-auto">
            We build modern, responsive, and scalable web applications using
            React, Tailwind CSS, and the latest web technologies.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Team working together"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 mb-4 leading-7">
              We are a passionate team of developers and designers dedicated
              to creating high-quality websites and web applications. Our
              focus is on performance, user experience, and clean code.
            </p>

            <p className="text-gray-600 leading-7">
              Whether you're building a personal portfolio, an e-commerce
              platform, or a business application, we provide modern solutions
              that are reliable, scalable, and easy to maintain.
            </p>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          <div className="bg-blue-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-blue-700">
              🎯 Our Mission
            </h3>

            <p className="text-gray-700">
              To empower businesses and developers by delivering modern,
              innovative, and user-friendly web solutions that solve real-world
              problems.
            </p>
          </div>

          <div className="bg-indigo-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-indigo-700">
              🚀 Our Vision
            </h3>

            <p className="text-gray-700">
              To become a trusted technology partner by continuously learning,
              innovating, and delivering exceptional digital experiences.
            </p>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-4xl font-bold text-blue-600">150+</h2>
              <p className="mt-2 text-gray-600">Projects Completed</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-4xl font-bold text-blue-600">100+</h2>
              <p className="mt-2 text-gray-600">Happy Clients</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-4xl font-bold text-blue-600">25+</h2>
              <p className="mt-2 text-gray-600">Team Members</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-4xl font-bold text-blue-600">5+</h2>
              <p className="mt-2 text-gray-600">Years of Experience</p>
            </div>

          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold mb-4">
            Let's Build Something Great Together
          </h2>

          <p className="mb-8 text-lg">
            Whether you're starting a new project or improving an existing one,
            we're here to help you succeed.
          </p>

          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>

        </div>
      </section>

    </div>
  );
}

export default About;