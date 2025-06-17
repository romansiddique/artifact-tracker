import React from "react";

const Accordium = () => {
  return (
    <div  className="px-4 py-12 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-10 text-[#4E342E]">Frequently Asked Question</h1>
      <div
      id="accordion-collapse"
      data-accordion="collapse"
      className="bg-white shadow-md rounded-xl overflow-hidden dark:bg-gray-900"
    >
      {/* Question 1 */}
      <h2 id="accordion-collapse-heading-1">
        <button
          type="button"
          className="flex items-center justify-between w-full p-5 font-semibold text-gray-800 border-b border-gray-200 focus:ring-2 focus:ring-blue-200 dark:focus:ring-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
          data-accordion-target="#accordion-collapse-body-1"
          aria-expanded="true"
          aria-controls="accordion-collapse-body-1"
        >
          <span className="text-xl">What is Artifactum?</span>
          <svg
            data-accordion-icon
            className="w-4 h-4 shrink-0 transition-transform duration-300 rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5 5 1 1 5"
            />
          </svg>
        </button>
      </h2>
      <div
        id="accordion-collapse-body-1"
        className="hidden"
        aria-labelledby="accordion-collapse-heading-1"
      >
        <div className="p-5 border-b border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-400">
            Artifactum is a web application designed to track, showcase, and preserve historical artifacts from around the world. Users can explore, like, and learn about various culturally significant items.
          </p>
        </div>
      </div>

      {/* Question 2 */}
      <h2 id="accordion-collapse-heading-2">
        <button
          type="button"
          className="flex items-center justify-between w-full p-5 font-semibold text-gray-800 border-b border-gray-200 focus:ring-2 focus:ring-blue-200 dark:focus:ring-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
          data-accordion-target="#accordion-collapse-body-2"
          aria-expanded="false"
          aria-controls="accordion-collapse-body-2"
        >
          <span className="text-xl">Can users like or save their favorite artifacts?</span>
          <svg
            data-accordion-icon
            className="w-4 h-4 shrink-0 transition-transform duration-300 rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5 5 1 1 5"
            />
          </svg>
        </button>
      </h2>
      <div
        id="accordion-collapse-body-2"
        className="hidden"
        aria-labelledby="accordion-collapse-heading-2"
      >
        <div className="p-5 border-b border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-400">
            Yes! Users can like their favorite artifacts, which helps highlight the most admired historical items on the platform. Each like increases the artifact's popularity count.
          </p>
        </div>
      </div>

      {/* Question 3 */}
      <h2 id="accordion-collapse-heading-3">
        <button
          type="button"
          className="flex items-center justify-between w-full p-5 font-semibold text-gray-800 border-b border-gray-200 focus:ring-2 focus:ring-blue-200 dark:focus:ring-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
          data-accordion-target="#accordion-collapse-body-3"
          aria-expanded="false"
          aria-controls="accordion-collapse-body-3"
        >
          <span className="text-xl">How are artifacts added to Artifactum?</span>
          <svg
            data-accordion-icon
            className="w-4 h-4 shrink-0 transition-transform duration-300 rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 10 6"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5 5 1 1 5"
            />
          </svg>
        </button>
      </h2>
      <div
        id="accordion-collapse-body-3"
        className="hidden"
        aria-labelledby="accordion-collapse-heading-3"
      >
        <div className="p-5 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-400">
            Artifacts are added by registered users or administrators through a secure form. Each entry includes details like artifact name, origin, period, image, and description to ensure authenticity and educational value.
          </p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Accordium;
