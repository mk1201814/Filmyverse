import React, { useEffect, useState } from "react";
import ReactStars from "react-stars";
import { moviesRef } from "./Firebase/Firebase";
import { ThreeDots } from "react-loader-spinner";
import { getDocs } from "firebase/firestore";

const Card = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      setLoading(true);
      const newData = await getDocs(moviesRef);

      const allMovies = [];
      newData.forEach((doc) => {
        allMovies.push(doc.data());
      });

      setData(allMovies);
      setLoading(false);
    }
    getData();
  }, []);

  return (
    <div className="p-4 min-h-screen bg-black">
      {loading ? (
        <div className="w-full flex justify-center items-center h-96">
          <ThreeDots height={40} color="white" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((e, i) => (
            <div
              key={i}
              className="text-white p-4 bg-slate-900 rounded-lg shadow-lg hover:-translate-y-2 cursor-pointer transition-all duration-500"
            >
              <img
                className="h-60 w-full object-cover rounded-md mb-4"
                src={e.Image}
                alt="Movie"
              />
              <h1 className="text-lg font-bold mb-1">
                <span className="text-blue-500 mr-1">Name:</span>
                {e.Name}
              </h1>
              <h1 className="mb-1">
                <span className="text-blue-500 mr-1">Year:</span>
                {e.Year}
              </h1>
              <h1 className="flex items-center mb-1">
                <span className="text-blue-500 mr-1">Rating:</span>
                <ReactStars
                  size={20}
                  half={true}
                  value={e.Rating || 3.5}
                  edit={false}
                />
              </h1>
              <h1 className="text-sm">
                <span className="text-blue-500 mr-1">Description:</span>
                {e.Description || "No description available"}
              </h1>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
