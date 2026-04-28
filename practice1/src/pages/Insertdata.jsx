import axios from "axios";

function App() {
  const insertData = () => {
    axios.get("http://localhost:3001/insert-1000");
  };

  return (
    <div className=" pt-[20vh]">
      <button onClick={insertData}>
        Insert 1000 Names
      </button>
    </div>
  );
}

export default App;