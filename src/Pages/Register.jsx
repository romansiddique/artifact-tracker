import { Button } from "flowbite-react";
import React, { useContext, useEffect } from "react";
import { AuthContex } from "../Contex/AuthContex";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Register = () => {
  useEffect(() => {
    document.title = `Register`;
  }, []);

  const navigate = useNavigate();
  const { createUser, updateUser, setUser, googleSignIn } = useContext(AuthContex);

  const validatePassword = (password) => {
    if (password.length < 6) return "Password must be at least 6 characters long.";
    if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter.";
    if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
    return "";
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoUrl = form.photoUrl.value;
    const password = form.password.value;

    const errorMessage = validatePassword(password);
    if (errorMessage) {
      toast.error(errorMessage);
      return;
    }

    createUser(email, password)
      .then((result) => {
        updateUser({ displayName: name, photoURL: photoUrl })
          .then(() => setUser({ ...result.user, displayName: name, photoURL: photoUrl }))
          .catch(() => setUser(result.user));
        toast.success("Register Successful");
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // sign in with google
  // google log in
  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => {
        toast.success('log in successful')
      })
      .catch((error) => {
        toast.error(error)
      })
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f1efece5] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-[#5D4037]">Register Now</h1>
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 text-base focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:text-white"
              placeholder="example: johnson randa"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 text-base focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:text-white"
              placeholder="example@mail.com"
            />
          </div>

          <div>
            <label htmlFor="photoUrl" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Your Photo URL
            </label>
            <input
              type="text"
              name="photoUrl"
              id="photoUrl"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 text-base focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:text-white"
              placeholder="example: https://i.ibb.co/xyz.jpg"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Your Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 text-base focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:text-white"
              placeholder="example: 12aB!?"
            />
          </div>

          <Button
            type="submit"
            className="cursor-pointer w-full bg-[#5D4037] text-lg hover:bg-[#4E342E] hover:text-[#FFD54F] transition-all"
          >
            Register
          </Button>
        </form>

        {/* Google Sign In Button */}
        <div className="mt-6 text-center">
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="cursor-pointer w-full flex items-center justify-center gap-2 text-white bg-[#4285F4] hover:bg-[#3367D6] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 dark:focus:ring-blue-800 transition-all"
          >
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 18 19"
            >
              <path
                fillRule="evenodd"
                d="M8.842 18.083a8.8 8.8 0 0 1-8.65-8.948 8.841 8.841 0 0 1 8.8-8.652h.153a8.464 8.464 0 0 1 5.7 2.257l-2.193 2.038A5.27 5.27 0 0 0 9.09 3.4a5.882 5.882 0 0 0-.2 11.76h.124a5.091 5.091 0 0 0 5.248-4.057L14.3 11H9V8h8.34c.066.543.095 1.09.088 1.636-.086 5.053-3.463 8.449-8.4 8.449l-.186-.002Z"
                clipRule="evenodd"
              />
            </svg>
            Log in with Google
          </button>
        </div>

        <h1 className="mt-2">Already have an account! <span className="underline text-[#4285F4]"><Link to={'/login'}>login</Link></span></h1>
      </div>
    </div>
  );
};

export default Register;
