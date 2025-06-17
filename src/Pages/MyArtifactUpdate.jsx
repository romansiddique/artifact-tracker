import axios from "axios";
import { useContext } from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import { AuthContex } from "../Contex/AuthContex";

const MyArtifactUpdate = () => {
  const updateArtifactData = useLoaderData();
  const { user } = useContext(AuthContex);
  // console.log(updateArtifactData);

  const handleSubmit = (e, id) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const updatedData = Object.fromEntries(formData.entries());

    axios
      .patch(
        `https://artifacts-tracker-server-six.vercel.app/handle-my-artifact-update/${id}`,
        updatedData
      )
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Update Successfully",
            showConfirmButton: false,
            timer: 2000,
          });
        } else {
          Swal.fire({
            position: "center",
            icon: "info",
            title: "No changes were made",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      })
      .catch((error) => {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Something went wrong!",
          text: error.message,
          showConfirmButton: true,
        });
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f1efece5] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-3xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-[#5D4037]">
          Update Artifact
        </h1>
        <form
          onSubmit={(e) => handleSubmit(e, updateArtifactData._id)}
          className="space-y-4"
        >
          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Artifact Name
            </label>
            <input
              type="text"
              name="name"
              defaultValue={updateArtifactData.name}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Image URL
            </label>
            <input
              type="text"
              name="image"
              defaultValue={updateArtifactData.image}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Artifact Type
            </label>
            <select
              name="type"
              defaultValue={updateArtifactData.type}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            >
              <option value="">Select Type</option>
              <option value="Tools">Tools</option>
              <option value="Weapons">Weapons</option>
              <option value="Documents">Documents</option>
              <option value="Writings">Writings</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Historical Context
            </label>
            <textarea
              name="context"
              defaultValue={updateArtifactData.context}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            ></textarea>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Short Description
            </label>
            <textarea
              name="description"
              defaultValue={updateArtifactData.description}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-semibold text-gray-800 dark:text-white">
                Created At
              </label>
              <input
                type="text"
                name="createdAt"
                defaultValue={updateArtifactData.createdAt}
                required
                className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold text-gray-800 dark:text-white">
                Discovered At
              </label>
              <input
                type="text"
                name="discoveredAt"
                defaultValue={updateArtifactData.discoveredAt}
                required
                className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Discovered By
            </label>
            <input
              type="text"
              name="discoveredBy"
              defaultValue={updateArtifactData.discoveredBy}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Present Location
            </label>
            <input
              type="text"
              name="location"
              defaultValue={updateArtifactData.location}
              required
              className="w-full border rounded-lg p-2.5 text-base dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-semibold text-gray-800 dark:text-white">
                Adder Name
              </label>
              <input
                type="text"
                value={user?.displayName || ""}
                readOnly
                className="w-full border rounded-lg p-2.5 text-base bg-gray-100 dark:bg-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold text-gray-800 dark:text-white">
                Adder Email
              </label>
              <input
                type="text"
                value={user?.email || ""}
                readOnly
                className="w-full border rounded-lg p-2.5 text-base bg-gray-100 dark:bg-gray-600 dark:text-white"
              />
            </div>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="cursor-pointer w-full bg-[#5D4037] hover:bg-[#4E342E] text-white text-lg py-2.5 rounded-lg hover:text-[#FFD54F] transition-all"
            >
              Update Artifact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyArtifactUpdate;
