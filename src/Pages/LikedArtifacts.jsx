import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../Components/Loading";
import { AuthContex } from "../Contex/AuthContex";

const LikedArtifacts = () => {
  useEffect(() => {
    document.title = "Liked Artifacts";
  }, []);

  const [likedArtifacts, setLikedArtifacts] = useState([]);
  const [loader, setLoader] = useState(true);
  const { user } = useContext(AuthContex);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(
          `https://artifacts-tracker-server-six.vercel.app/liked-artifacts/${user.email}`
        )
        .then((res) => {
          setLikedArtifacts(res.data);
          setLoader(false);
        })
        .catch((error) => {
          toast.error(error?.message);
          setLoader(false);
        });
    }
  }, [user]);

  if (loader) {
    return <Loading />;
  }

  return (
    <div className="px-3 py-3 max-w-full lg:max-w-[80%] mx-auto">
      {likedArtifacts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <p className="text-center text-2xl font-semibold text-[#5d4037] dark:text-white">
            You haven't liked any artifacts yet.
          </p>
        </div>
      ) : (
        likedArtifacts.map((likedArtifact, index) => (
          <div
            key={likedArtifact._id}
            className="mb-10 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700"
          >
            <p className="pl-6 pt-4 text-3xl font-bold text-[#5d4037]">
              {index + 1}
            </p>
            <div className="flex flex-col md:flex-row">
              <img
                className="w-full md:w-1/2 object-cover md:h-auto h-64"
                src={likedArtifact.image}
                alt={likedArtifact.name}
              />
              <div className="p-6 md:w-1/2 space-y-4">
                <h2 className="text-3xl font-bold text-[#4E342E] dark:text-white">
                  {likedArtifact.name}
                </h2>
                <p className="text-base italic text-gray-500 dark:text-gray-400">
                  Discovered in {likedArtifact.discoveredAt} by{" "}
                  {likedArtifact.discoveredBy}
                </p>
                <p className="text-lg font-medium text-[#6D4C41] dark:text-gray-300">
                  <strong>Type:</strong> {likedArtifact.type}
                </p>
                <p className="text-lg font-medium text-[#6D4C41] dark:text-gray-300">
                  <strong>Location:</strong> {likedArtifact.location}
                </p>
                <p className="text-gray-700 dark:text-gray-300 text-base">
                  {likedArtifact.description}
                </p>
                <p className="text-base text-gray-500 dark:text-gray-400">
                  <strong>Added by:</strong> {likedArtifact.addedByName} (
                  {likedArtifact.addedByEmail})
                </p>
                <p className="text-base text-gray-500 dark:text-gray-400">
                  <strong>Created At:</strong> {likedArtifact.createdAt}
                </p>
              </div>
            </div>

            {/* artifact context */}
            <div className="mt-5 p-6 bg-gray-100 dark:bg-gray-700 rounded-xl">
              <h3 className="text-xl font-semibold text-[#3E2723] dark:text-white mb-2">
                Context
              </h3>
              <p className="text-gray-800 dark:text-gray-300">
                {likedArtifact.context}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default LikedArtifacts;
