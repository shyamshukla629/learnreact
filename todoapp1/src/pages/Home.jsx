import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* Hero Section */}
      <section className=" from-amber-500 to-orange-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-xl">
            <h1 className="text-5xl font-bold mb-6">
              Build Amazing React Applications
            </h1>

            <p className="text-lg mb-8">
              Learn React Router, Authentication, API Integration, and
              Tailwind CSS by building real-world projects.
            </p>

            <div className="flex gap-4">
              <Link
                to="/signup"
                className="bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
              >
                <h1>Get Started</h1>
              </Link>

              <Link
                to="/services"
                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-amber-600"
              >
                Our Services
              </Link>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
            alt="Developer"
            className="w-full  rounded-xl shadow-2xl mt-10 md:mt-0"
          />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-4">
                ⚡ Fast Performance
              </h3>

              <p className="text-gray-600">
                Optimized React applications with modern best practices for
                speed and scalability.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-4">
                🔒 Secure Authentication
              </h3>

              <p className="text-gray-600">
                Build secure login and signup systems using JWT, Firebase,
                or your own backend.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-4">
                🌐 API Integration
              </h3>

              <p className="text-gray-600">
                Fetch data from REST APIs using Axios and display dynamic
                content in your application.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-center mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Web Development",
              "React Projects",
              "UI/UX Design",
              "API Development",
              "Mobile Apps",
              "Cloud Hosting",
              "Database Design",
              "SEO Optimization",
            ].map((service) => (
              <div
                key={service}
                className="bg-gray-100 p-6 rounded-lg shadow hover:bg-amber-500 hover:text-white transition"
              >
                <h3 className="font-bold text-xl">{service}</h3>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-amber-500 text-white py-20">

        <div className="text-center">

          <h2 className="text-4xl font-bold mb-4">
            Ready to Build Your Next Project?
          </h2>

          <p className="mb-8 text-lg">
            Join thousands of developers building modern web applications.
          </p>

          <Link
            to="/signup"
            className="bg-white text-amber-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Create Free Account
          </Link>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">

        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between">

          <div>
            <h2 className="text-2xl font-bold">ReactApp</h2>
            <p className="text-gray-400 mt-2">
              Building modern web experiences.
            </p>
          </div>

          <div className="mt-6 md:mt-0">
            <p>📧 Aditya.Shukla@cardinaltsinc.net</p>
            <p>📞 +91 7081209701</p>
          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;