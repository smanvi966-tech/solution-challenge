import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [crises, setCrises] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/crises");
    setCrises(res.data);
  };

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/crises/${id}`);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <h1>Crisis Reports</h1>

      <Link to="/create" className="btn btn-blue">
        Add Crisis
      </Link>

      {crises.map(item => (
        <div key={item.id} className="card">
          <h2>{item.title}</h2>
          <p>{item.description}</p>

          <Link to={`/edit/${item.id}`} className="btn btn-yellow">
            Edit
          </Link>

          <button onClick={() => deleteItem(item.id)} className="btn btn-red">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;