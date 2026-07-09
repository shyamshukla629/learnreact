import React, { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please fill all required fields");
      return;
    }

    if (!isLogin) {
      if (!name) {
        setError("Please enter your name");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (isLogin) {
      console.log("Login Data:", {
        email,
        password,
      });

      alert("Login Successful");
    } else {
      console.log("Signup Data:", {
        name,
        email,
        password,
      });

      alert("Signup Successful");
    }
  };


  return (
    <div className="container">

      <div className="form-container">

        <div className="form-toggle">

          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              setError("");
            }}
          >
            Login
          </button>


          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              setError("");
            }}
          >
            Sign Up
          </button>

        </div>


        <form onSubmit={handleSubmit}>

          <h2>
            {isLogin ? "Login Form" : "Signup Form"}
          </h2>


          {error && (
            <p className="error">
              {error}
            </p>
          )}



          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          )}



          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />



          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              autoComplete={
                isLogin
                ? "current-password"
                : "new-password"
              }
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />


            <button
              type="button"
              onClick={()=>setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </button>

          </div>



          {!isLogin && (

            <input
              type="password"
              placeholder="Confirm Password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />

          )}



          {isLogin && (
            <div className="options">

              <label>
                <input type="checkbox"/>
                Remember Me
              </label>


              <a href="#">
                Forgot Password?
              </a>

            </div>
          )}



          <button type="submit">
            {isLogin ? "Login" : "Sign Up"}
          </button>



          {isLogin && (

            <p>
              Not a member?

              <a
                href="#"
                onClick={(e)=>{
                  e.preventDefault();
                  setIsLogin(false);
                }}
              >
                Sign Up now
              </a>

            </p>

          )}


        </form>

      </div>

    </div>
  );
}

export default Login;