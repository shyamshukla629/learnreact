import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login(){

const navigate = useNavigate();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");


const handleLogin=(e)=>{

e.preventDefault();


const user=JSON.parse(
localStorage.getItem("user")
);


if(user?.email===email && user?.password===password){

alert("Login successful");

navigate("/");

}
else{

alert("Invalid email or password");

}

};



return(

<div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center">


<div className="bg-white max-w-md w-full p-8 rounded-xl shadow-xl">


<h1 className="text-3xl font-bold text-center mb-6">
Login
</h1>


<form onSubmit={handleLogin}>


<input

className="w-full border p-3 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500"

type="email"

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>



<input

className="w-full border p-3 rounded-lg mb-6 focus:ring-2 focus:ring-blue-500"

type="password"

placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>



<button

className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"

>

Login

</button>


</form>


</div>


</div>


)

}


export default Login;