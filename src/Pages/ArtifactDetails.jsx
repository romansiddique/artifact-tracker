import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContex } from "../Contex/AuthContex";
const ArtifactDetails = () => {
  const artifact = useLoaderData();
  // console.log("Artifact Details:", artifact);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const { user } = useContext(AuthContex);

  useEffect(() => {
    if (artifact._id) {
      axios
        .get(
          `https://artifacts-tracker-server-six.vercel.app/like-count/${artifact._id}`
        )
        .then((res) => setLikeCount(res.data.count));

      axios
        .get(
          `https://artifacts-tracker-server-six.vercel.app/like-check/${artifact._id}/${user?.email}`
        )
        .then((res) => setLiked(res.data.liked));
    }
  }, [artifact._id, user]);

  const handleLikeDislike = () => {
    // console.log("i am from like");
    const dataForLikeCollection = {
      artifactId: artifact._id,
      likedBy: user.email,
    };
    // console.log(dataForLikeCollection);

    axios
      .post(
        "https://artifacts-tracker-server-six.vercel.app/like-disLike",
        dataForLikeCollection
      )
      .then((res) => {
        if (res.data.liked) {
          setLiked(true);
          setLikeCount(likeCount + 1);
        } else {
          setLiked(false);
          setLikeCount(likeCount - 1);
        }
      });
  };

  return (
    <div className="px-6 py-10 max-w-[80%] mx-auto">
      <div className="flex flex-col md:flex-row bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xs border border-gray-200 dark:border-gray-700">
        <img
          className="w-full md:w-1/2 object-cover md:h-auto h-64 "
          src={artifact.image}
          alt={artifact.name}
        />
        <div className="p-6 md:w-1/2 space-y-4">
          <h2 className="text-3xl font-bold text-[#4E342E] dark:text-white">
            {artifact.name}
          </h2>

          <p className="text-base italic text-gray-500 dark:text-gray-400">
            Discovered in {artifact.discoveredAt} by {artifact.discoveredBy}
          </p>

          <p className="text-lg font-medium text-[#6D4C41] dark:text-gray-300">
            <strong>Type:</strong> {artifact.type}
          </p>

          <p className="text-lg font-medium text-[#6D4C41] dark:text-gray-300">
            <strong>Location:</strong> {artifact.location}
          </p>

          <p className="text-gray-700 dark:text-gray-300 text-base">
            {artifact.description}
          </p>

          <p className="text-base text-gray-500 dark:text-gray-400">
            <strong>Added by:</strong> {artifact.addedByName} (
            {artifact.addedByEmail})
          </p>

          <p className="text-base text-gray-500 dark:text-gray-400">
            <strong>Created At:</strong> {artifact.createdAt}
          </p>

          <p className="text-xl text-[#5d4037] dark:text-gray-400">
            <strong>Total Like:</strong> {likeCount}
          </p>

          {liked ? (
            <button
              onClick={handleLikeDislike}
              className="bg-[#5d4037] text-lg text-white px-3 py-2 w-full rounded-full cursor-pointer hover:bg-[#47312a] transition-all"
            >
              Dislike 👎
            </button>
          ) : (
            <button
              onClick={handleLikeDislike}
              className="bg-[#5d4037] text-lg text-white px-3 py-2 w-full rounded-full cursor-pointer hover:bg-[#47312a] transition-all"
            >
              Liked 👍
            </button>
          )}
        </div>
      </div>

      {/* artifact contex */}
      <div className="mt-6 p-6 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-inner">
        <h3 className="text-xl font-semibold text-[#3E2723] dark:text-white mb-2">
          Context
        </h3>
        <p className="text-gray-800 dark:text-gray-300">{artifact.context}</p>
      </div>
    </div>
  );
};

export default ArtifactDetails;
