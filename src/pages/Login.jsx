import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();
  useEffect(() => {
  const userEmail = localStorage.getItem("userEmail");

  if (userEmail) {
    navigate("/browse");
  }
}, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(
  auth,
  email,
  password
);

localStorage.setItem("userEmail", email);

alert("Login Successful!");

navigate("/browse");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-black min-h-screen flex justify-center items-center">
      <div className="bg-gray-900 p-10 rounded w-112.5">

        <h1 className="text-4xl text-white mb-6">
          Sign In
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-600 bg-gray-800 p-3 mb-4 rounded text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-600 bg-gray-800 p-3 mb-4 rounded text-white"
        />

        <button
          onClick={handleLogin}
          className="bg-red-600 hover:bg-red-700 w-full p-3 rounded text-white font-semibold"
        >
          Sign In
        </button>

        <p className="text-gray-400 mt-5">
          New to Netflix?
          <span
            onClick={() => navigate("/signup")}
            className="text-white ml-2 cursor-pointer hover:underline"
          >
            Sign up now
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;