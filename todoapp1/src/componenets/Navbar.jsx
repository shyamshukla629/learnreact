import { NavLink } from "react-router-dom";
import Theme from "./Theme";

function Navbar() {
  return (
    <nav className="bg-amber-500 p-5 flex items-center justify-between shadow-lg">

      {/* Left Side Links */}
      <div className="flex flex-wrap gap-5">

        <NavLink className="text-white font-semibold hover:text-black" to="/">
          Home
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/about">
          About
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/services">
          Services
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/blog">
          Blog
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/contact">
          Contact
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/dashboard">
          Dashboard
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/users">
          Users
        </NavLink>

        <NavLink className="text-white font-semibold hover:text-black" to="/admin">
          Admin
        </NavLink>
         <NavLink className="text-white font-semibold hover:text-black" to="/addemploye">
          Add Employe
        </NavLink>
        


      </div>



      {/* Right Side Links */}
      <div className="flex items-center gap-5">

        <NavLink 
          className="text-white font-semibold hover:text-black"
          to="/profile"
        >
          Profile
        </NavLink>


        <NavLink 
          className="text-white font-semibold hover:text-black"
          to="/login"
        >
          Login
        </NavLink>


        <NavLink 
          className="text-white font-semibold hover:text-black"
          to="/signup"
        >
          Signup
        </NavLink>


        <Theme />

      </div>


    </nav>
  );
}

export default Navbar;