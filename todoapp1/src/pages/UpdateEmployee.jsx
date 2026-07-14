import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";


function UpdateEmployee(){

  const {id} = useParams();
  const navigate = useNavigate();


  const [employee,setEmployee] = useState({
    name:"",
    email:"",
    department:"",
    salary:""
  });



  useEffect(()=>{

    axios
    .get(`http://172.16.20.24:5500/employees/${id}`)
    .then((res)=>{

      setEmployee(res.data);

    })
    .catch((error)=>{
      console.log(error);
    });


  },[id]);




  const handleChange=(e)=>{

    setEmployee({
      ...employee,
      [e.target.name]:e.target.value
    });

  };




  const handleSubmit=async(e)=>{

    e.preventDefault();


    try{

      await axios.put(
        `http://172.16.20.24:5500/employees/${id}`,
        employee
      );


      alert("Employee updated successfully");


      navigate("/users");


    }
    catch(error){

      console.log(error);

      alert("Update failed");

    }

  };




  return(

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
      p-8
      rounded-xl
      shadow-lg
      w-full
      max-w-lg
      ">


      <h1 className="
      text-3xl
      font-bold
      mb-6
      text-center
      dark:text-white
      ">
        Update Employee
      </h1>



      <form onSubmit={handleSubmit}>


      <input
      name="name"
      value={employee.name}
      onChange={handleChange}
      placeholder="Name"
      className="w-full p-3 mb-4 border rounded"
      />



      <input
      name="email"
      value={employee.email}
      onChange={handleChange}
      placeholder="Email"
      className="w-full p-3 mb-4 border rounded"
      />



      <input
      name="department"
      value={employee.department}
      onChange={handleChange}
      placeholder="Department"
      className="w-full p-3 mb-4 border rounded"
      />



      <input
      name="salary"
      value={employee.salary}
      onChange={handleChange}
      placeholder="Salary"
      className="w-full p-3 mb-6 border rounded"
      />



      <button
      className="
      w-full
      bg-blue-600
      text-white
      py-3
      rounded-lg
      "
      >
        Update Employee
      </button>


      </form>


      </div>


    </div>

  );

}


export default UpdateEmployee;