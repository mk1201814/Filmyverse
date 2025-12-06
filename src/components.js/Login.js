import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./Firebase/Firebase";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setCpass] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !pass) {
      swal("Error", "Please fill all fields", "error");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      swal("Success", "Login Successful!", "success");
      navigate("/adminpanel"); // Login ke baad admin panel page
    } catch (error) {
      swal("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!email || !pass || !cpass) {
      swal("Error", "Please fill all fields", "error");
      return;
    }
    if (pass !== cpass) {
      swal("Error", "Passwords do not match", "error");
      return;
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      swal("Success", "Signup Successful! You can now login.", "success");
      setIsLogin(true); // Signup ke baad login tab open
    } catch (error) {
      swal("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="bg-gray-900 text-white p-8 rounded-lg shadow-lg w-full max-w-md">
        {/* Tab Buttons */}
        <div className="flex justify-center mb-6">
          <button
            className={`w-full py-2 font-semibold rounded-l ${isLogin ? "bg-red-600" : "bg-gray-700"}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`w-full py-2 font-semibold rounded-r ${!isLogin ? "bg-red-600" : "bg-gray-700"}`}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {/* Login Form */}
        {isLogin ? (
          <form onSubmit={handleLogin}>
            <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 mb-4 rounded border border-red-600 bg-white text-black"
            />
            <input
              type="password"
              placeholder="Enter your Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full p-2 mb-4 rounded border border-red-600 bg-white text-black"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        ) : (
          /* Signup Form */
          <form onSubmit={handleSignup}>
            <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 mb-4 rounded border border-red-600 bg-white text-black"
            />
            <input
              type="password"
              placeholder="Enter Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full p-2 mb-4 rounded border border-red-600 bg-white text-black"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={cpass}
              onChange={(e) => setCpass(e.target.value)}
              className="w-full p-2 mb-4 rounded border border-red-600 bg-white text-black"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded"
            >
              {loading ? "Signing up..." : "Signup"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
