import { Button } from "flowbite-react";
import React, { useContext, useEffect } from "react";
import { AuthContex } from "../Contex/AuthContex";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {
  useEffect(() => {
    document.title = "Login";
  }, []);

  const navigate = useNavigate();
  const { logIn, googleSignIn } = useContext(AuthContex);
  const goLocation = useLocation()

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    logIn(email, password)
      .then(() => {
        navigate(`${goLocation.state ? goLocation.state : '/'}`)
        toast.success("Login successful");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => {
        navigate(`${goLocation.state ? goLocation.state : '/'}`)
        toast.success("Login successful with Google");
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="flex justify-center items-center bg-[#f1efece5] p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-[#5D4037]">Login</h1>
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Email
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
            <label htmlFor="password" className="block text-lg font-semibold text-gray-800 dark:text-white">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-gray-900 text-base focus:ring-[#5D4037] focus:border-[#5D4037] dark:bg-gray-700 dark:text-white"
              placeholder="Your password"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#5D4037] text-lg hover:bg-[#4E342E] hover:text-[#FFD54F] transition-all cursor-pointer"
          >
            Login
          </Button>
        </form>

        {/* Google Sign In Button */}
        <div className="mt-6 text-center cursor-pointer">
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-2 text-white bg-[#4285F4] hover:bg-[#3367D6] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 dark:focus:ring-blue-800 transition-all cursor-pointer"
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
        <h1 className="mt-2">Create Account! <span className="underline text-[#4285F4]"><Link to={'/register'}>register</Link></span></h1>
      </div>
    </div>
  );
};

export default Login;
