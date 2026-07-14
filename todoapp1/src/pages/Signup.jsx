import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name:"",
    email:"",
    password:""
  });


  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };


  const handleSignup=(e)=>{
    e.preventDefault();

    if(!form.name || !form.email || !form.password){
      alert("Fill all fields");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(form)
    );

    alert("Account created successfully");

    navigate("/login");
  };


  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-xl">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>


        <form onSubmit={handleSignup}>

          <input
            className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />


          <input
            className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
            name="email"
            placeholder="Email"
            type="email"
            onChange={handleChange}
          />


          <input
            className="w-full border p-3 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-amber-500"
            name="password"
            placeholder="Password"
            type="password"
            onChange={handleChange}
          />


          <button
            className="w-full bg-amber-500 text-white py-3 rounded-lg font-semibold hover:bg-amber-600 transition"
          >
            Create Account
          </button>


        </form>


      </div>

    </div>

  );
}


export default Signup;