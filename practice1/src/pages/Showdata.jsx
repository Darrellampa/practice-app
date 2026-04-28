import { useState, useEffect } from "react";
import axios from "axios";

function Showdata() {

  const [peopleData, setPeopleData] = useState([]);
  const [keyword, setKeyword] = useState("");

  //  Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Fetch data
  useEffect(() => {
    axios.get("http://localhost:3001/people", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    })
    .then(res => setPeopleData(res.data))
    .catch(err => console.log("PEOPLE ERROR:", err));
  }, []);


  useEffect(() => {
    setCurrentPage(1);
  }, [keyword]);

  //  FILTER (SEARCH)
  const filteredData = peopleData.filter((p) =>
    `${p.name} ${p.lastname}`
      .toLowerCase()
      .includes(keyword.toLowerCase())
  );

  //  PAGINATION LOGIC
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentData = filteredData.slice(indexOfFirst, indexOfLast);

  return (
    <div className="space-y-3 max-h-[470px] pr-2 pt-[10vh]">

      {/*  SEARCH */}
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        type="text"
        placeholder="Search name..."
        className="flex-1 outline-none text-black border rounded-[25px] border-black px-4 py-3 w-[10vh]"
      />


      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl overflow-hidden">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">People List</h2>
        </div>

        <table className="w-full text-left">
          <thead className="bg-amber-200 text-amber-900">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Lastname</th>
              <th className="p-3">Age</th>
              <th className="p-3">Work</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length > 0 ? (
              currentData.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{p.id}</td>
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.lastname}</td>
                  <td className="p-3">{p.age}</td>
                  <td className="p-3">{p.work}</td>
                  <td className="p-3">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded">
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/*  PAGINATION */}
        <div className="flex justify-between items-center p-4">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="font-medium">
            Page {currentPage} of {Math.ceil(filteredData.length / itemsPerPage)}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={indexOfLast >= filteredData.length}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>

      </div>
    </div>
  );
}

export default Showdata;