import { Routes,Route } from 'react-router-dom';
// import Todo from './Todo';
import Navbar from "./componenets/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Users from "./pages/Users";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
// import Theme from './componenets/Theme';
import AddEmployee from './pages/AddEmployee';
import UpdateEmployee from './pages/UpdateEmployee';
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/users" element={<Users />} />
        <Route path="/admin" element={<Admin/>}/>
        <Route path="*" element={<NotFound />} />
        {/* <Route path="/theme" element={<Theme />} /> */}
        <Route path="/addemploye" element ={<AddEmployee/>}/>
        <Route path ="/update/:id" element ={<UpdateEmployee/>}/>
      </Routes>
    </>
  );
}

export default App
