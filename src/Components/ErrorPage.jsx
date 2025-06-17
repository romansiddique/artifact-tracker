import React from "react";
import { Link } from "react-router";
import errorImg from "/error.png";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full text-center bg-white p-8">
        <img
          src={errorImg}
          alt="Error image"
          className="mx-auto mb-8 w-96 rounded-lg object-contain"
        />
        <Link
          to="/"
          className="inline-block px-10 py-3 rounded-full bg-[#5D4037] text-white font-semibold text-lg shadow-lg hover:bg-[#4A342E] transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
