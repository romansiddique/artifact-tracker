import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Loading from "../Components/Loading";
import { AuthContex } from "../Contex/AuthContex";

const MyArtifacts = () => {
  const [loader, setLoader] = useState(true);
  const [myArtifacts, setMyArtifacts] = useState([]);
  const { user } = useContext(AuthContex);

  useEffect(() => {
    document.title = "My Artifacts";
  }, []);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(
          `https://artifacts-tracker-server-six.vercel.app/my-artifacts/${user.email}`
        )
        .then((res) => {
          setMyArtifacts(res.data);
          setLoader(false);
        })
        .catch((err) => {
          toast.error(err.message);
          setLoader(false);
        });
    }
  }, [user]);

  // handle delete with fetch
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#5d4037",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://artifacts-tracker-server-six.vercel.app/delete-my-artifact/${id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              const remainingTasks = myArtifacts.filter(
                (task) => task._id !== id
              );
              setMyArtifacts(remainingTasks);
              Swal.fire({
                title: "Deleted!",
                text: "Your artifact has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  if (loader) return <Loading />;

  return (
    <div className="p-6">
      {myArtifacts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <p className="text-center text-xl font-semibold text-[#5d4037] dark:text-white">
            You haven't added any artifacts yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow-lg">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-[#5d4037] text-white">
              <tr>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Discovered At
                </th>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-base font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-300 dark:divide-gray-700">
              {myArtifacts.map((artifact, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <td className="px-6 py-4">
                    <img
                      src={artifact.image}
                      alt={artifact.name}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-300"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {artifact.name}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {artifact.type}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {artifact.discoveredAt}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    {artifact.location}
                  </td>
                  <td className="px-6 py-4 space-x-2 flex flex-col justify-center items-center w-full">
                    <Link
                      to={`/my-artifact-update/${artifact._id}`}
                      className="cursor-pointer bg-[#5d4037e2] hover:bg-[#5d4037] px-4 py-1 rounded-md text-white text-base font-semibold mb-2 w-full text-center"
                    >
                      Update
                    </Link>
                    <button
                      onClick={() => handleDelete(artifact._id)}
                      className="cursor-pointer px-4 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-base font-semibold w-full text-center"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyArtifacts;
