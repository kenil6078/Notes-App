import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import SpotlightCard from "./SpotlightCard";
import "./Form.css";

const API = "http://localhost:3000/api/v1/note";

const Form = () => {
  const [data, setData] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
  });

  // 🔹 Fetch notes
  const getData = async () => {
    try {
      const res = await axios.get(API);
      setData(res.data.allNotes);
    } catch (error) {
      toast.error("Failed to fetch notes");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // 🔹 Create note
  const submitHandler = async (e) => {
    e.preventDefault();

    const title = e.target.title.value;
    const description = e.target.description.value;

    try {
      const res = await axios.post(API, { title, description });

      setData((prev) => [res.data.newNote, ...prev]);

      toast.success(res.data.message);
      e.target.reset();
    } catch (error) {
      toast.error("Failed to add note ❌", error.message);
    }
  };

  // 🔹 Delete note
  const deleteHandler = async (id) => {
    try {
      const del = await axios.delete(`${API}/${id}`);

      setData((prev) => prev.filter((note) => note._id !== id));

      toast.error(del.data.message);
    } catch (error) {
      toast.error("Failed to delete note ❌", error.message);
    }
  };

  // 🔹 Update note
  const updateHandler = async (id) => {
    try {
      const res = await axios.put(`${API}/${id}`, editData);

      setData((prev) =>
        prev.map((note) => (note._id === id ? res.data.updatedNote : note)),
      );

      setEditId(null);
      setEditData({ title: "", description: "" });

      toast.success("Note updated ✨");
    } catch (error) {
      toast.error("Failed to update note ❌");
    }
  };

  return (
    <div className="container">
      {/* ================= FORM ================= */}
      <div className="wrapper-form">
        <form onSubmit={submitHandler}>
          <h4>Create New Note</h4>

          <input type="text" name="title" placeholder="Enter title" required />

          <textarea
            name="description"
            rows="6"
            placeholder="Enter your note here..."
            required
          />

          <button type="submit">Add Note</button>
        </form>
      </div>

      {/* ================= CARDS ================= */}
      <div className="card-wrapper">
        {data.map((note) => (
          <SpotlightCard
            key={note._id}
            spotlightColor="rgba(254, 142, 235, 0.23)"
            className="card"
          >
            {editId === note._id ? (
              <>
                <input
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      title: e.target.value,
                    })
                  }
                />

                <textarea
                  rows="4"
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      description: e.target.value,
                    })
                  }
                />

                <div className="btn">
                  <button
                    className="update-btn"
                    onClick={() => updateHandler(note._id)}
                  >
                    Save
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => setEditId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3>{note.title}</h3>
                <p>{note.description}</p>

                <div className="btn">
                  <button
                    className="delete-btn"
                    onClick={() => deleteHandler(note._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="update-btn"
                    onClick={() => {
                      setEditId(note._id);
                      setEditData({
                        title: note.title,
                        description: note.description,
                      });
                    }}
                  >
                    Update
                  </button>
                </div>
              </>
            )}
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default Form;
