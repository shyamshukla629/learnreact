function Admin() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Admin Dashboard
      </h1>


      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-blue-600">
            250
          </h2>
          <p className="text-gray-600">
            Total Users
          </p>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-green-600">
            120
          </h2>
          <p className="text-gray-600">
            Active Users
          </p>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-purple-600">
            75
          </h2>
          <p className="text-gray-600">
            Projects
          </p>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-red-600">
            15
          </h2>
          <p className="text-gray-600">
            Reports
          </p>
        </div>

      </div>


      <div className="mt-10 bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-5">
          Admin Controls
        </h2>


        <div className="flex flex-wrap gap-4">

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Manage Users
          </button>


          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Add Product
          </button>


          <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">
            View Reports
          </button>

        </div>

      </div>


    </div>
  );
}

export default Admin;