import React, { useState } from "react";
import axios from "axios";

function SearchData() {
  const [keyword, setKeyword] = useState("");
  const [data, setData] = useState([]);

  const handleSearch = async () => {
    try {


      if (!keyword.trim()){
        setData([]);
        return;
      }
      const res = await axios.get(
        `http://localhost:3001/search?name=${keyword}`
      );
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className=" pt-[20vh]">
      <h2>Search Person</h2>

      <input
        placeholder="Enter name"
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Lastname</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SearchData;