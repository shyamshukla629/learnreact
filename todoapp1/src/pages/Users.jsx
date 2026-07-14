import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Users() {

  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");
   const navigate = useNavigate();


  // Get Employees
  useEffect(() => {

    axios
      .get("http://172.16.20.24:5500/employees")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);



  // Search Button
  const handleSearch = () => {

    setSearch(searchText);

  };



  // Delete Employee
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );


    if (!confirmDelete) return;


    try {

      await axios.delete(
        `http://172.16.20.24:5500/employees/${id}`
      );


      setUsers(
        users.filter((user)=>user.id !== id)
      );


      alert("Employee deleted successfully");


    } catch(error){

      console.log(error);
      alert("Delete failed");

    }

  };




  // Update Employee
   const handleUpdate = (user) => {
    navigate(`/update/${user.id}`);
  };





  // Filter Employees
  const filteredUsers = users.filter((user)=>{

    return (

      user.name
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      user.id.toString() === search
    );

  });




  return (

    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-10">


      <h1 className="
      text-4xl 
      font-bold 
      text-center 
      mb-8 
      text-gray-900 
      dark:text-white
      ">
        Employees List
      </h1>





      {/* Search Section */}

      <div className="
      max-w-xl 
      mx-auto 
      mb-10 
      flex 
      gap-3
      ">


        <input

          type="text"

          placeholder="Search by Employee ID or Name..."

          value={searchText}

          onChange={(e)=>setSearchText(e.target.value)}

          className="
          flex-1
          p-3
          rounded-lg
          border
          shadow
          focus:outline-none
          focus:ring-2
          focus:ring-amber-500
          "

        />



        <button

          onClick={handleSearch}

          className="
          bg-amber-500
          hover:bg-amber-600
          text-white
          px-6
          py-3
          rounded-lg
          font-semibold
          "

        >

          Search

        </button>



      </div>





      {/* Employee Cards */}


      <div className="
      grid 
      md:grid-cols-3 
      gap-6
      ">


        {

          filteredUsers.map((user)=>(


            <div

              key={user.id}

              className="
              bg-white
              dark:bg-gray-800
              p-6
              rounded-xl
              shadow-lg
              "


            >



              {/* Profile Icon */}

              <div

                className="
                w-16
                h-16
                bg-amber-500
                rounded-full
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-bold
                mb-4
                "

              >

                {user.name.charAt(0)}

              </div>





              <h2 className="
              text-2xl
              font-bold
              text-gray-900
              dark:text-white
              ">

                {user.name}

              </h2>





              <p className="
              mt-2
              text-gray-600
              dark:text-gray-300
              ">

                📧 {user.email}

              </p>





              <p className="
              mt-2
              text-gray-600
              dark:text-gray-300
              ">

                🏢 Department: {user.department}

              </p>





              <p className="
              mt-2
              text-gray-600
              dark:text-gray-300
              ">

                💰 Salary: ₹{user.salary}

              </p>





              <p className="
              mt-2
              text-gray-500
              dark:text-gray-400
              ">

                Employee ID: {user.id}

              </p>





              {/* Buttons */}

              <div className="
              flex 
              gap-3 
              mt-6
              ">



                <button

                  onClick={()=>handleUpdate(user)}

                  className="
                  flex-1
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-2
                  rounded-lg
                  "

                >

                  Update

                </button>





                <button

                  onClick={()=>handleDelete(user.id)}

                  className="
                  flex-1
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  py-2
                  rounded-lg
                  "

                >

                  Delete

                </button>



              </div>



            </div>


          ))

        }


      </div>



    </div>

  );

}


export default Users;