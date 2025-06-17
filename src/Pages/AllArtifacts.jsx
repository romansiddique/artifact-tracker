import React, { useContext, useEffect } from "react";
import { useLoaderData, Link } from "react-router";
import { AuthContex } from "../Contex/AuthContex";

const AllArtifacts = () => {
  useEffect(() => {
    document.title = "All Artifacts";
  }, []);

  const allArtifactsData = useLoaderData();
  const { user } = useContext(AuthContex);
  console.log(user?.email);
  return (
    <div className="px-4 py-8 max-w-7xl mx-auto">
      <h1 className="mb-10 text-4xl font-bold text-center text-[#4E342E]">
        Explore Historical Artifacts
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      
        {allArtifactsData.map((artifact) => (
          <div
            key={artifact._id}
            className="bg-white rounded-3xl shadow-md overflow-hidden border border-[#D7CCC8] hover:shadow-xl transition duration-300 dark:bg-gray-800"
          >
            <img
              className="w-full h-60 object-cover"
              src={artifact.image}
              alt={artifact.name}
            />

            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-semibold text-[#3E2723] dark:text-white">
                {artifact.name}
              </h3>

              <div className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                <p>
                  <span className="font-medium text-[#6D4C41]">Type:</span>{" "}
                  {artifact.type}
                </p>
                <p>
                  <span className="font-medium text-[#6D4C41]">Location:</span>{" "}
                  {artifact.location}
                </p>
              </div>

              <p className="text-gray-700 dark:text-gray-400 text-base leading-relaxed">
                {artifact.description.slice(0, 100)}...
              </p>

              <div className="flex items-center justify-between">
                <Link
                  to={`/artifact-details/${artifact._id}`}
                  className="inline-block mt-4 px-5 py-2 text-lg font-medium text-white bg-[#5D4037] hover:bg-[#3E2723] rounded-full transition-all"
                >
                  See Details →
                </Link>
                {user?.email === artifact.addedByEmail && (
                  <p className="text-sm italic text-[#6D4C41]">
                    You added this artifact
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllArtifacts;
