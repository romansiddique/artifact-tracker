import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router";

const FeaturedArtifact = () => {
  const [featuredArtifacts, setFeaturedArtifacts] = useState([]);

  useEffect(() => {
    fetch("https://artifacts-tracker-server-six.vercel.app/top-liked-artifact")
      .then((res) => res.json())
      .then((data) => setFeaturedArtifacts(data));
  }, []);

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-10 text-[#4E342E]">
        Featured Artifacts
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredArtifacts.map((artifact) => (
          <div
            key={artifact._id}
            className="flex flex-col h-full bg-white rounded-3xl shadow-md overflow-hidden border border-[#D7CCC8] hover:shadow-xl transition duration-300 dark:bg-gray-800"
          >
            <img
              src={artifact.image}
              alt={artifact.name}
              className="w-full h-60 object-cover"
            />

            <div className="flex flex-col justify-between flex-grow p-6 space-y-3">
              <div>
                <h3 className="text-2xl font-semibold text-[#3E2723] dark:text-white">
                  {artifact.name}
                </h3>

                <p className="text-gray-700 dark:text-gray-400 text-base leading-relaxed">
                  {artifact.description?.slice(0, 100)}...
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="flex items-center gap-1 text-[#D84315] font-semibold text-lg">
                  <FaHeart className="text-red-600" /> {artifact.likeCount}{" "}
                  Likes
                </p>

                <Link
                  to={`/artifact-details/${artifact._id}`}
                  className="px-4 py-1.5 text-base font-medium text-white bg-[#5D4037] hover:bg-[#3E2723] rounded-full transition-all"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/all-artifacts"
          className="inline-block px-6 py-3 bg-[#4e342ede] text-white rounded-full hover:bg-[#3E2723] transition-all text-lg"
        >
          See All Artifacts →
        </Link>
      </div>
    </div>
  );
};

export default FeaturedArtifact;
