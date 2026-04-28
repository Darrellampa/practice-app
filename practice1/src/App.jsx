import { useEffect, useState, useRef } from "react";
import { Routes, Route, useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";

import Header from "./pages/Header.jsx";
import Services from './routes/Services.jsx';
import About1 from "./routes/About1.jsx";
import Home from "./routes/Home.jsx";

import Grid from "./pages/Grid.jsx";
import Grid1 from "./pages/Grid1.jsx";
import Grid2 from "./pages/Grid2.jsx";
import Grid3 from "./pages/Grid3.jsx";
import Grid4 from "./pages/Grid4.jsx";
import Grid5 from "./pages/Grid5.jsx";
import Grid6 from "./pages/Grid6.jsx";

import Row from "./pages/Row.jsx";
import Array from "./pages/Array.jsx";
import Modal from "./pages/Modal.jsx";
import Startapi from "./pages/Startapi.jsx";
import People from "./pages/People.jsx";
import Showdata from "./pages/Showdata.jsx";
import SearchData from "./pages/Searchdata.jsx";
import Home1 from "./pages/Home1.jsx";
import ProtectedRoute from './pages/ProtectedRoute.jsx';
import Insertdata from './pages/Insertdata.jsx';

export default function App() {

  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);


  
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      if (location.pathname !== "/api") {
        navigate("/api");
      }
      return;
    }

    axios.get("http://localhost:3001/verify", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .catch(() => {
      localStorage.removeItem("token");
      navigate("/api");
    });

  }, []);



  const resetTimer = () => {

    
    if (location.pathname === "/api") return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      localStorage.removeItem("token");
      setOpen(true);
    }, 10000); 
  };


  useEffect(() => {

    const events = ["click", "mousemove", "keydown", "scroll"];

    events.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    resetTimer();

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );

      if (timerRef.current) clearTimeout(timerRef.current);
    };

  }, [location.pathname]);


  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About1 />} />

        <Route path="/grid" element={<Grid />} />
        <Route path="/grid1" element={<Grid1 />} />
        <Route path="/grid2" element={<Grid2 />} />
        <Route path="/grid3" element={<Grid3 />} />
        <Route path="/grid4" element={<Grid4 />} />
        <Route path="/grid5" element={<Grid5 />} />
        <Route path="/grid6" element={<Grid6 />} />

        <Route path="/row" element={<Row />} />
        <Route path="/array" element={<Array />} />
        <Route path="/modal" element={<Modal />} />

        <Route path="/api" element={<Startapi />} />

      
        <Route
          path="/people"
          element={
            <ProtectedRoute>
              <People />
            
            </ProtectedRoute>
          }
        />
        <Route
  path="/home1"
  element={
    <ProtectedRoute>
      <Home1 />
    </ProtectedRoute>
  }
/>

        <Route path="/showdata" element={<Showdata />} />
        <Route path="/search" element={<SearchData />} />
        <Route path="/home1" element={<Home1 />} />
        <Route path="/insert" element={<Insertdata />} />
      </Routes>



      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl text-center shadow-lg">

            <h1 className="text-xl font-bold text-red-500 mb-3">
              Expired Session
            </h1>

            <p className="mb-4 text-gray-700">
              Your session has expired 
            </p>

            <Link
              to="/api"
              onClick={() => setOpen(false)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Back to Login
            </Link>

          </div>

        </div>
      )}

    </>
  );
}