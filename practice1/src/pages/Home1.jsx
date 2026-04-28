import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from '../assets/6.jpg'
import Plan from '../assets/7.jpg'
import { Search, Bell, Settings, User } from "lucide-react";
import { Users, UserCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home1 = () => {


  const [usersData, setUsersData] = useState([]);
  const [peopleData, setPeopleData] = useState([]);


  useEffect(() => {
    axios.get("http://localhost:3001/users")
      .then(res => setUsersData(res.data))
      .catch(err => console.log(err));

    // axios.get("http://localhost:3001/people")
    
    
    //   .then(res => setPeopleData(res.data))
    //   .catch(err => console.log(err));




    axios.get("http://localhost:3001/people", {
  headers: {
    Authorization: localStorage.getItem("token")
  }
})
.then(res => setPeopleData(res.data))
.catch(err => console.log("PEOPLE ERROR:", err));

  }, []);





  const [open, setOpen] = useState(false);
  

  const [users, setUsers] = useState("");
const [password1, setPassword1] = useState("");




const handleAdddd = () => {
  axios.post("http://localhost:3001/user/add-user", {
    users,
    password1,
   
  }).then((res) => {
    alert(res.data.message);
    window.location.reload(); 
  });
};




// useNavigate();


const navigate = useNavigate()

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/api");
};


















// const handleAdd = () => {
//   axios.post("http://localhost:3001/user/add-user", {
//     username: users,
//     password: password1,
//   })
//   .then((res) => {
//     alert(res.data.message);
//     setOpen(false);
//   });
// };









  const [register, setRegister] = useState(false);

  const [name, setName] = useState("");
const [lastname, setLastname] = useState("");
const [age, setAge] = useState("");
const [work, setWork] = useState("");




const handleAddd = () => {
  axios.post("http://localhost:3001/user/add-person", {
    name,
    lastname,
    age,
    work
  }).then((res) => {
    alert(res.data.message);
    window.location.reload(); 
  });
};




  return (
    <div className='grid grid-cols-8 grid-rows-6 gap-3 h-screen p-3 bg-[#032342]'>


      <div className="rounded-xl shadow row-start-1 flex items-center gap-3 px-4">
        <img src={Logo} className="w-12 h-12 rounded-full object-cover border border-gray-500" />
        <h1 className="text-3xl font-bold text-amber-50">Dashcom</h1>
      </div>


      <div className=' rounded-xl shadow row-start-1 col-span-3'>

     


      </div>
      <div className=" rounded-xl shadow row-start-1 col-start-5 col-span-4 flex items-center px-4 py-2 gap-3">
  

  <Search className="text-gray-400" size={20} />


  <input
    type="text"
    placeholder="Search..."
 className="flex-1 outline-none text-amber-50 border-1 rounded-[25px] border-amber-50 px-4 py-3 "
  />


  <div className="flex items-center gap-3">
    <Bell className="text-amber-50 cursor-pointer hover:text-black" size={20} />
    <Settings className="text-amber-50 cursor-pointer hover:text-black" size={20} />
    <User className="text-amber-50 cursor-pointer hover:text-black" size={20} />
  </div>

</div>
  


<div className="bg-gradient-to-b from-[#032342] via-[#032342] to-white/40 rounded-[30px] row-start-2 row-end-7 flex flex-col items-center pt-[10vh] gap-10 border border-gray-700">

        <a href="#" className="text-amber-50 text-2xl hover:text-blue-500">Home</a>
        <a href="#" className="text-amber-50 text-2xl hover:text-blue-500">People</a>
        <a href="#" className="text-amber-50 text-2xl hover:text-blue-500">Register</a>
        <a href="#" className="text-amber-50 text-2xl hover:text-blue-500">Dashboard</a>
        <a href="#" className="text-amber-50 text-2xl hover:text-blue-500">Settings</a>
        <button
  onClick={handleLogout}
  className="text-amber-50 text-2xl hover:text-red-500"
>
  Logout
</button>

      </div>

      <div className=' row-start-2 row-end-7 col-span-7 grid grid-cols-20 grid-rows-10 gap-5'>

   <div className=' rounded-2xl row-start-1 r col-start-2 col-span-6 border border-gray-700'>

  <h1 className=" text-5xl text-amber-50 pl-[8vh] pt-[10px]">SQL DATA </h1>






   </div>
        <div className=' bg-[#034242] rounded-2xl row-start-2 row-end-4 col-start-2 col-span-6 p-4 overflow-auto border border-gray-700'>
    <div className="flex items-center justify-between h-full">

  <div className="flex items-center gap-5">

    <div className="bg-blue-500/20 p-4 rounded-2xl">
      <UserCheck className="text-blue-400" size={34} />
    </div>

    <div>
      <p className="text-gray-300 text-base">Login Users</p>
      <h2 className="text-white text-5xl font-extrabold leading-none">
        {usersData.length}
      </h2>
    </div>

  </div>


  <span className="text-sm text-blue-300 bg-blue-500/10 px-4 py-2 rounded-full">
    Active Accounts
  </span>

</div>
        </div>
        

        <div className=' bg-[#030342] rounded-2xl row-start-2 row-end-4 col-start-8 col-span-6 p-4 overflow-auto border border-gray-700'>


  <div className="flex items-center justify-between h-full">


  <div className="flex items-center gap-5">

    <div className="bg-green-500/20 p-4 rounded-2xl">
      <Users className="text-green-400" size={34} />
    </div>

    <div>
      <p className="text-gray-300 text-base">People</p>
      <h2 className="text-white text-5xl font-extrabold leading-none">
        {peopleData.length}
      </h2>
    </div>

  </div>


  <span className="text-sm text-green-300 bg-green-500/10 px-4 py-2 rounded-full">
    Registered Users
  </span>

</div>
        
        </div>


     <div className="bg-[#0B3054] rounded-2xl row-start-2 row-end-4 col-start-14 col-span-6 p-5 border border-gray-700 flex flex-col justify-center gap-4">


  <h2 className="text-white text-lg font-semibold mb-2">
    Actions
  </h2>


  <button onClick={() => setRegister(true)} className="bg-[#0B0B54] text-amber-50 font-semibold py-3 rounded-xl hover:bg-[#330B54] transition">
    Register People
  </button>

  <button     onClick={() => setOpen(true)} className="bg-[#0B5454] text-white font-semibold py-3 rounded-xl hover:bg-green-600 transition">
    Add User
  </button>

</div>


    <div className="bg-[#0B3054] rounded-2xl row-start-4 row-end-10 col-start-2 col-span-12 border border-gray-700 p-6">


  <div className="flex items-center justify-between mb-4">
    <h2 className="text-white text-xl font-semibold">People</h2>
    <span className="text-gray-300 text-sm">{peopleData.length} users</span>
  </div>


  <div className="space-y-3 max-h-[470px] overflow-y-auto pr-2">

    {peopleData.map((p) => (
      <div 
        key={p.id} 
        className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition duration-200"
      >
  
        <h3 className="font-semibold text-gray-800 text-lg">
          {p.name} {p.lastname}
        </h3>

    
        <div className="text-sm text-gray-500 mt-1">
          <p>Age: {p.age}</p>
          <p>Work: {p.work}</p>
        </div>
      </div>
    ))}

  </div>



        </div>
     <div className="bg-[#0B3054] rounded-2xl row-start-4 row-end-10 col-start-14 col-span-6 border border-gray-700 p-5">


  <div className="mb-4">
    <h2 className="text-white text-xl font-semibold">User Accounts</h2>
    <p className="text-gray-300 text-sm">Login credentials list</p>
  </div>


  <div className="space-y-3 max-h-[470px] overflow-y-auto pr-2">

    {usersData.map((user) => (
      <div
        key={user.id}
        className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition"
      >
  
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">
            {user.username}
          </h3>

          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            Active
          </span>
        </div>

    
        <p className="text-gray-500 text-sm mt-2">
          Password: <span className="tracking-widest">••••••••</span>
        </p>

      </div>
    ))}

  </div>

</div>










<div className='bg-gradient-to-b from-[#032342] via-[#032342] to-white/40 rounded-[30px] rounded-2xl row-start-10 row-end-10 col-span-20 overflow-hidden flex items-center px-4 border border-gray-700'>

  <div className="animate-scroll items-center gap-10">

  {[...Array(2)].map((_, i) => (
    <React.Fragment key={i}>
      <div className="flex items-center gap-2 text-white">
        <img src={Logo} className="w-8 h-8 rounded-full" />
        <span>New user registered</span>
      </div>

      <div className="flex items-center gap-2 text-white">
        <img src={Plan} className="w-8 h-8 rounded-full" />
        <span>Plan upgraded successfully</span>
      </div>

      <div className="flex items-center gap-2 text-white">
        <img src={Logo} className="w-8 h-8 rounded-full" />
        <span>System running smoothly</span>
      </div>

          <div className="flex items-center gap-2 text-white">
        <img src={Logo} className="w-8 h-8 rounded-full" />
        <span>System running smoothly</span>
      </div>

       <div className="flex items-center gap-2 text-white">
        <img src={Plan} className="w-8 h-8 rounded-full" />
        <span>Plan upgraded successfully</span>
      </div>

      
    </React.Fragment>
  ))}

</div>

</div>

      </div>
      {open && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

    <div className="bg-blue-900/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-[320px] text-center border border-white/20">

      <h2 className="text-2xl font-bold text-white mb-6">
        Register user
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
        onClick={handleAdddd}
      >
        Create Account
      </button>

      <button
        onClick={() => setOpen(false)}
        className="mt-3 text-red-400 w-full hover:text-red-300 transition"
      >
        Close
      </button> <table>1`</table>

    </div>
  </div>
)}







{register && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

    <div className="bg-blue-900/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-[320px] text-center border border-white/20">

      <h2 className="text-2xl font-bold text-white mb-6">
        Register people
      </h2>

      <input
        type="text"
        placeholder="FirstName"
        className="w-full mb-3 p-2 rounded-lg bg-white/70 outline-none"
        onChange={(e) => setName(e.target.value)}
      />




     <input
        type="text"
        placeholder="LastName"
        className="w-full mb-3 p-2 rounded-lg bg-white/70 outline-none"
        onChange={(e) => setLastname(e.target.value)}
      />


     <input
        type="Number"
        placeholder="Age"
        className="w-full mb-3 p-2 rounded-lg bg-white/70 outline-none"
        onChange={(e) => setAge(e.target.value)}
      />





      <input
        type="text"
        placeholder="Work"
        className="w-full mb-4 p-2 rounded-lg bg-white/70 "
        onChange={(e) => setWork(e.target.value)}
      />

      <button
        className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
        onClick={handleAddd}
      >
        Create Account
      </button>

      <button
        onClick={() => setRegister(false)}
        className="mt-3 text-red-400 w-full hover:text-red-300 transition"
      >
        Close
      </button>

    </div>
  </div>
)}














    </div>
  )
}

export default Home1;