import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Bground from "../assets/5.jpg";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";

function Startapi() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const [open, setOpen] = useState(false);



const [showPassword, setShowPassword] = useState(false);


  const navigate = useNavigate();

  const handleLogin = () => {
    axios.post("http://localhost:3001/user/login", {
        username,
        password,
      })
      .then((res) => {
      if (res.data.message === "Login successful") {
  localStorage.setItem("token", res.data.token);
  navigate("/home1");
} else {
          alert("Invalid credentials");
        }
      });
  };



  const [users, setUsers] = useState("");
const [password1, setPassword1] = useState("");




const handleAdd = () => {
  axios.post("http://localhost:3001/user/add-user", {
    users,
    password1,
   
  }).then((res) => {
    alert(res.data.message);
    window.location.reload(); 
  });
};






  return (
    <div className="min-h-screen relative flex items-center justify-center">

    
      <img
        src={Bground}
        alt=""
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

   
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

   
      <div className="bg-blue-900/5 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[320px] text-center border border-white/20">

        <h2 className="text-2xl font-bold text-white mb-6">
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 rounded-lg bg-white/70 outline-none"
          onChange={(e) => setUsername(e.target.value)}
        />

 <div className="relative w-full mb-4">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    className="w-full p-2 rounded-lg bg-white/70 outline-none pr-10"
    onChange={(e) => setPassword(e.target.value)}
  />

<button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="absolute right-3 top-2.5 text-gray-600"
>
  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
</button>
</div>
        <button
          onClick={handleLogin}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition"
        >
          Login
        </button>
        
             {/* <button
          onClick={handleLogin}
          className="w-full bg-blue-400 mt-[5px] hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition"
        >
     Register
        </button> */}


    <h3 className="text-amber-50 mt-[5px]">
  Don't have an account?{" "}
  <button
    onClick={() => setOpen(true)}
    className="text-[20px] text-blue-400 underline"
  >
    Register
  </button>
</h3>
             <div className="grid sm:grid-cols-6  gap-3 ">

  <div className="sm:col-span-2  h-[8vh] flex items-center justify-center">
    <FaFacebook className="text-3xl text-white hover:text-sky-500  transition cursor-pointer" />
  </div>

  <div className="sm:col-span-2  h-[8vh] flex items-center justify-center">
    <FaInstagram className="text-3xl text-white hover:text-pink-500 transition cursor-pointer" />
  </div>

  <div className="sm:col-span-2  h-[8vh] flex items-center justify-center">
    <FaTwitter className="text-3xl  hover:text-sky-400 transition cursor-pointer" />
  </div>





</div>


      </div>
{open && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

    <div className="bg-blue-900/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-[320px] text-center border border-white/20">

      <h2 className="text-2xl font-bold text-white mb-6">
        Register
      </h2>

      <input
        type="text"
        placeholder="Username"
        className="w-full mb-3 p-2 rounded-lg bg-white/70 outline-none"
        onChange={(e) => setUsers(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full mb-4 p-2 rounded-lg bg-white/70 outline-none"
        onChange={(e) => setPassword1(e.target.value)}
      />

      <button
        className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
       
      >
        Create Account
      </button>

      <button
        onClick={() => setOpen(false)}
        className="mt-3 text-red-400 w-full hover:text-red-300 transition"
      >
        Close
      </button>

    </div>

  </div>


)}

    </div>
  );
}

export default Startapi;