import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaLandmark, FaUsers, FaHeart, FaArchive } from "react-icons/fa";

const ReactCountUp = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    {
      label: "Artifacts",
      end: 1500,
      icon: <FaLandmark className="text-4xl text-[#5d4037] dark:text-[#d7ccc8] mb-2" />,
    },
    {
      label: "Users",
      end: 820,
      icon: <FaUsers className="text-4xl text-[#5d4037] dark:text-[#d7ccc8] mb-2" />,
    },
    {
      label: "Likes",
      end: 6200,
      icon: <FaHeart className="text-4xl text-[#5d4037] dark:text-[#d7ccc8] mb-2" />,
    },
    {
      label: "Collections",
      end: 120,
      icon: <FaArchive className="text-4xl text-[#5d4037] dark:text-[#d7ccc8] mb-2" />,
    },
  ];

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 py-10 bg-white dark:bg-gray-900 rounded-2xl shadow-lg"
    >
      {stats.map((stat, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:scale-105 transition-transform duration-300"
        >
          {stat.icon}
          <h2 className="text-3xl font-extrabold text-[#5d4037] dark:text-[#d7ccc8]">
            {inView && <CountUp end={stat.end} duration={2} separator="," />}
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-300 text-sm font-medium uppercase tracking-wide">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ReactCountUp;
