import React, { useState, useEffect } from "react";
import { auth } from "./Firebase/Firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { db } from "./Firebase/Firebase";
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import swal from "sweetalert";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);

  const [Name, setName] = useState("");
  const [Description, setDescription] = useState("");
  const [Image, setImage] = useState("");
  const [Year, setYear] = useState("");
  const [Rating, setRating] = useState("");

  const [editId, setEditId] = useState(null); // for editing

  const moviesCollection = collection(db, "Movies");

  const fetchMovies = async () => {
    const data = await getDocs(moviesCollection);
    setMovies(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleAddMovie = async () => {
    if (!Name || !Description || !Image || !Year || !Rating) {
      swal("Error", "Please fill all fields!", "error");
      return;
    }

    try {
      if (editId) {
        const movieDoc = doc(db, "Movies", editId);
        await updateDoc(movieDoc, {
          Name,
          Description,
          Image,
          Year,
          Rating,
        });
        swal("Success", "Movie Updated!", "success");
        setEditId(null);
      } else {
        await addDoc(moviesCollection, {
          Name,
          Description,
          Image,
          Year,
          Rating,
        });
        swal("Success", "Movie Added!", "success");
      }
      setName("");
      setDescription("");
      setImage("");
      setYear("");
      setRating("");
      fetchMovies();
    } catch (error) {
      console.error(error);
      swal("Error", "Something went wrong!", "error");
    }
  };

  const handleDeleteMovie = async (id) => {
    const movieDoc = doc(db, "Movies", id);
    await deleteDoc(movieDoc);
    swal("Deleted", "Movie Deleted Successfully!", "success");
    fetchMovies();
  };

  const handleEditClick = (movie) => {
    setEditId(movie.id);
    setName(movie.Name);
    setDescription(movie.Description);
    setImage(movie.Image);
    setYear(movie.Year);
    setRating(movie.Rating);
  };

  const handleLogout = async () => {
    await signOut(auth);
    swal("Logged Out", "You have been logged out!", "success");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Form */}
      <div className="grid gap-4 mb-6">
        <input
          type="text"
          placeholder="Name"
          value={Name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 rounded bg-white text-black"
        />
        <textarea
          placeholder="Description"
          value={Description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 rounded bg-white text-black"
        ></textarea>
        <input
          type="text"
          placeholder="Image URL"
          value={Image}
          onChange={(e) => setImage(e.target.value)}
          className="p-2 rounded bg-white text-black"
        />
        <input
          type="number"
          placeholder="Year"
          value={Year}
          onChange={(e) => setYear(e.target.value)}
          className="p-2 rounded bg-white text-black"
        />
        <input
          type="number"
          placeholder="Rating"
          step="0.1"
          value={Rating}
          onChange={(e) => setRating(e.target.value)}
          className="p-2 rounded bg-white text-black"
        />
        <button
          onClick={handleAddMovie}
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold"
        >
          {editId ? "Update Movie" : "Add Movie"}
        </button>
      </div>

      {/* Movie list */}
      <div className="space-y-4">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 p-4 rounded flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">{movie.Name}</h2>
              <p>{movie.Description}</p>
              <img src={movie.Image} alt={movie.Name} className="w-32 mt-2 rounded" />
              <p>Year: {movie.Year}</p>
              <p>Rating: {movie.Rating}</p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleEditClick(movie)}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteMovie(movie.id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
