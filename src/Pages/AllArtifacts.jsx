import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import Loading from "../Components/Loading";
import { AuthContex } from "../Contex/AuthContex";

const AllArtifacts = () => {
  const [search, setSearch] = useState("");
  const [allArtifactsData, setAllArtifactsData] = useState([]);
  const [loader, setLoader] = useState(true);

  // console.log(search);

  useEffect(() => {
    document.title = "All Artifacts";
  }, []);

  useEffect(() => {
    fetch(
      `https://artifacts-tracker-server-six.vercel.app/add-artifacts?searchParams=${search}`
    )
      .then((res) => res.json())
      .then((data) => {
        setLoader(false);
        setAllArtifactsData(data);
      });
  }, [search]);

  const { user } = useContext(AuthContex);

  if (loader) {
    return <Loading></Loading>;
  }
  return (
    <div className="px-4 py-8 max-w-7xl mx-auto">
      <h1 className="mb-10 text-4xl font-bold text-center text-[#4E342E]">
        Explore Historical Artifacts
      </h1>

      {/* Search Field */}
      <div className="max-w-md mx-auto mb-10">
        <label
          htmlFor="artifact-search"
          className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
        >
          Search
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            id="artifact-search"
            placeholder="Search artifacts..."
            className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-[#5D4037] dark:focus:border-[#5D4037]"
          />
        </div>
      </div>

      {/* Artifact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {allArtifactsData.map((artifact) => (
          <div
            key={artifact._id}
            className="bg-white rounded-3xl shadow-md overflow-hidden border border-[#D7CCC8] hover:shadow-xl transition duration-300 dark:bg-gray-800 flex flex-col"
          >
            <img
              className="w-full h-60 object-cover"
              src={artifact.image}
              alt={artifact.name}
            />

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex-grow space-y-3">
                <h3 className="text-2xl font-semibold text-[#3E2723] dark:text-white">
                  {artifact.name}
                </h3>

                <div className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                  <p>
                    <span className="font-medium text-[#6D4C41]">Type:</span>{" "}
                    {artifact.type}
                  </p>
                  <p>
                    <span className="font-medium text-[#6D4C41]">
                      Location:
                    </span>{" "}
                    {artifact.location}
                  </p>
                </div>

                <p className="text-gray-700 dark:text-gray-400 text-base leading-relaxed">
                  {artifact.description.slice(0, 100)}...
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <Link
                  to={`/artifact-details/${artifact._id}`}
                  className="inline-block px-5 py-2 text-lg font-medium text-white bg-[#5D4037] hover:bg-[#3E2723] rounded-full transition-all"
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
