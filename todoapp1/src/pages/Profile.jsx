import axios from "axios";
import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => setUser(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-amber-500 flex items-center justify-center text-white text-4xl font-bold">
            {user.name ? user.name.charAt(0) : "U"}
          </div>
        </div>


        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Profile
        </h1>


        <div className="space-y-4">

          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">
              Name
            </p>
            <h3 className="text-xl font-semibold text-gray-800">
              {user.name}
            </h3>
          </div>


          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">
              Email
            </p>
            <p className="text-lg font-medium">
              {user.email}
            </p>
          </div>


          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">
              Phone
            </p>
            <p className="text-lg font-medium">
              {user.phone}
            </p>
          </div>


          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-500 text-sm">
              Website
            </p>
            <p className="text-lg font-medium text-blue-600">
              {user.website}
            </p>
          </div>


        </div>

      </div>

    </div>
  );
}

export default Profile;