import axios from "axios";
import { useContext, useEffect } from "react";
import { toast } from "react-toastify";
import { AuthContex } from "../Contex/AuthContex";

const AddArtifact = () => {
  const { user } = useContext(AuthContex);

  useEffect(() => {
    document.title = "Add Artifact";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const artifact = {
      name: form.name.value,
      image: form.image.value,
      type: form.type.value,
      context: form.context.value,
      description: form.description.value,
      createdAt: form.createdAt.value,
      discoveredAt: form.discoveredAt.value,
      discoveredBy: form.discoveredBy.value,
      location: form.location.value,
      addedByName: user?.displayName,
      addedByEmail: user?.email,
    };

    // implement axios
    axios
      .post(
        "https://artifacts-tracker-server-six.vercel.app/add-artifacts",
        artifact
      )
      .then((res) => {
        if (res.data.insertedId) {
          toast.success("artifact add successfully");
        }
      })
      .catch((err) => {
        toast.error(err.message || "something went wrong");
      });

    // console.log("Artifact Added:", artifact);
    form.reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f1efece5] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-3xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-[#5D4037]">
          Add New Artifact
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-lg font-semibold text-gray-800 dark:text-white">
              Artifact Name
            </label>
            <input
              type="text"
              name="name"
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
                required
                placeholder="e.g., 100 BC"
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
                required
                placeholder="e.g., 1799"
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
              Add Artifact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddArtifact;
