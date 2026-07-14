import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function AddEmployee() {

  const navigate = useNavigate();


  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    salary: ""
  });



  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });

  };




  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      await axios.post(
        "http://172.16.20.24:5500/employees",
        employee
      );


      alert("Employee added successfully");


      navigate("/users");


    } catch(error) {

      console.log(error);

      alert("Failed to add employee");

    }

  };




  return (

    <div className="
    min-h-screen
    bg-gray-100
    dark:bg-gray-950
    flex
    items-center
    justify-center
    p-6
    ">


      <div className="
      bg-white
      dark:bg-gray-800
      w-full
      max-w-lg
      p-8
      rounded-xl
      shadow-lg
      ">


        <h1 className="
        text-3xl
        font-bold
        text-center
        mb-6
        text-gray-900
        dark:text-white
        ">
          Add New Employee
        </h1>





        <form onSubmit={handleSubmit}>



          <input

            type="text"

            name="name"

            placeholder="Employee Name"

            value={employee.name}

            onChange={handleChange}

            className="
            w-full
            p-3
            mb-4
            border
            rounded-lg
            "

            required

          />





          <input

            type="email"

            name="email"

            placeholder="Email"

            value={employee.email}

            onChange={handleChange}

            className="
            w-full
            p-3
            mb-4
            border
            rounded-lg
            "

            required

          />





          <input

            type="text"

            name="department"

            placeholder="Department"

            value={employee.department}

            onChange={handleChange}

            className="
            w-full
            p-3
            mb-4
            border
            rounded-lg
            "

            required

          />





          <input

            type="number"

            name="salary"

            placeholder="Salary"

            value={employee.salary}

            onChange={handleChange}

            className="
            w-full
            p-3
            mb-6
            border
            rounded-lg
            "

            required

          />





          <button

            type="submit"

            className="
            w-full
            bg-amber-500
            hover:bg-amber-600
            text-white
            py-3
            rounded-lg
            font-semibold
            "

          >

            Add Employee

          </button>




        </form>


      </div>


    </div>

  );

}


export default AddEmployee;