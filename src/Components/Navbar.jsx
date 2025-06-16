import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router";
import artifactsLogo from "../assets/artifact-tracker-logo.png";
import { AuthContex } from "../Contex/AuthContex";
import "../Style/navbarActiveStyle.css";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContex);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Toggle user dropdown menu
  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle mobile menu visibility
  const toggleMobileMenu = () => {
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) {
      mobileMenu.classList.toggle("hidden");
    }
  };


  // handle log out
    const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Log out successful",
                    showConfirmButton: false,
                    timer: 1500
                  });
      })
      .catch((error) => {
        toast.error(error)
      });
  };


  return (
    <nav className="bg-[#5D4037] border-b border-gray-300 text-white">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          to="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src={artifactsLogo}
            className="h-10 w-10 rounded-full"
            alt="Artifact Logo"
          />
          <span className="text-2xl font-semibold whitespace-nowrap text-[#ffff]">
            Artifactum
          </span>
        </Link>
        <span className="hidden md:inline text-base italic text-[#FFD700] drop-shadow-sm">
          Unearth. Discover. Remember.
        </span>
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          {/* User dropdown */}
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-[#C0A060] ring-opacity-50 cursor-pointer"
              >
                <span className="sr-only">Open user menu</span>
                <img
                  className="w-8 h-8 rounded-full"
                  src={user?.photoURL}
                  alt="user avatar"
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#5D4037] rounded-lg shadow-lg z-50 ring-1 ring-black ring-opacity-5">
                  <div className="px-4 py-3 border-b border-gray-600">
                    <p className="text-base font-semibold text-[#FFFF] truncate">
                      {user?.displayName}
                    </p>
                    <p className="text-sm text-[#FFFF] truncate opacity-80">
                      {user?.email}
                    </p>
                  </div>
                  <ul>
                    <li>
                      <NavLink
                        to="/my-artifacts"
                        className="block px-4 py-2 text-sm text-[#FFFF] hover:bg-[#6D4C41]"
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Artifacts
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/liked-artifacts"
                        className="block px-4 py-2 text-sm text-[#FFFF] hover:bg-[#6D4C41]"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Liked Artifacts
                      </NavLink>
                    </li>
                    <li>
                      <button
                        className="cursor-pointer w-full text-left px-4 py-2 text-sm text-[#FFFF] hover:bg-[#6D4C41]"
                        onClick={() => {
                          setDropdownOpen(false);
                          handleLogOut()
                        }}
                      >
                        Log Out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            // Login/Register buttons
            <div className="bg-[#FFF3E0] px-3 py-2 rounded-full hidden md:flex space-x-4 rtl:space-x-reverse">
              <NavLink
                to="/login"
                className="text-[#5D4037] font-bold hover:text-[#e98e72]"
              >
                Log in
              </NavLink>
              <span className="text-[#5D4037] font-bold">/</span>
              <NavLink
                to="/register"
                className="text-[#5D4037] font-bold hover:text-[#e98e72]"
              >
                Register
              </NavLink>
            </div>
          )}

          {/* Mobile menu toggle button */}
          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            className="md:hidden text-[#FFFF]"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className="hidden md:flex flex-col md:flex-row md:justify-center md:space-x-8 py-3 bg-[#5D4037] text-white"
      >
        <NavLink
          to="/"
          className="px-3 py-2 rounded hover:text-[#C0A060] font-medium"
        >
          Home
        </NavLink>
        <NavLink
          to="/all-artifacts"
          className="px-3 py-2 rounded hover:text-[#C0A060] font-medium"
        >
          All Artifacts
        </NavLink>
        <NavLink
          to="/add-artifacts"
          className="px-3 py-2 rounded hover:text-[#C0A060] font-medium"
        >
          Add Artifacts
        </NavLink>
        <NavLink
          to="/about-us"
          className="px-3 py-2 rounded hover:text-[#C0A060] font-medium"
        >
          About Us
        </NavLink>

        {/* Show login/register on mobile only if no user */}
        {!user && (
          <div className="md:hidden flex justify-center space-x-3 mt-2">
            <NavLink
              to="/login"
              className="text-white font-bold hover:text-[#e98e72]"
            >
              Log in
            </NavLink>
            <span className="text-white font-bold">/</span>
            <NavLink
              to="/register"
              className="text-white font-bold hover:text-[#e98e72]"
            >
              Register
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
