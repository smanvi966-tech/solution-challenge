import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/crises/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setDescription(res.data.description);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/crises/${id}`, {
      title,
      description,
    });

    navigate("/");
  };

  return (
    <div className="container">
      <h1>Edit Crisis</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-yellow">
          Update
        </button>
      </form>
    </div>
  );
}

export default Edit;