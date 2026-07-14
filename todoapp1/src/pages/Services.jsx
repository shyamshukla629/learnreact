import { Link } from "react-router-dom";

function Services() {

  const services = [
    {
      title: "Web Development",
      desc: "Modern responsive websites using React, Tailwind CSS and latest technologies."
    },
    {
      title: "API Integration",
      desc: "Connect applications with powerful REST APIs and backend services."
    },
    {
      title: "UI/UX Design",
      desc: "Beautiful user interfaces focused on user experience."
    },
    {
      title: "Database Management",
      desc: "Secure and scalable database solutions."
    },
    {
      title: "Mobile Applications",
      desc: "Build cross-platform mobile applications."
    },
    {
      title: "Cloud Services",
      desc: "Deploy and manage applications on cloud platforms."
    }
  ];


  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      <section className=" from-purple-600 to-pink-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold">
          Our Services
        </h1>
        <p className="mt-4 text-lg">
          Professional solutions for your digital growth
        </p>
      </section>


      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-8">

          {
            services.map((service)=>(
              <div 
                key={service.title}
                className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition"
              >

                <h2 className="text-2xl font-bold mb-3">
                  {service.title}
                </h2>

                <p className="text-gray-600">
                  {service.desc}
                </p>

              </div>
            ))
          }

        </div>

      </section>


      <div className="text-center pb-16">
        <Link 
        to="/contact"
        className="bg-purple-600 text-white px-8 py-3 rounded-lg"
        >
          Get Service
        </Link>
      </div>


    </div>
  )
}

export default Services;