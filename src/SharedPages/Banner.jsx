import React from "react";
import carousel1 from "../assets/carousel1.jpg";
import carousel2 from "../assets/carousel2.jpg";
import carousel3 from "../assets/carousel3.jpg";
import carousel4 from "../assets/carouser4.jpg";

const Banner = () => {
  return (
    <div id="default-carousel" className="relative w-full" data-carousel="slide">
      {/* Carousel wrapper */}
      <div className="relative h-56 overflow-hidden md:h-[450px]">
        {/* Slide 1 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <img
            src={carousel1}
            className="absolute block w-full h-full object-fill"
            alt="Slide 1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-center items-center">
            <h2 className="text-white text-2xl md:text-4xl font-bold text-center mb-2">
              Elegance of Classical Antiquity
            </h2>
            <p className="text-white text-sm md:text-base  text-center w-[60%]">Admire the weathered beauty of this classical stone statue, adorned with a floral headpiece, reflecting the artistic mastery of ancient Greece or Rome.</p>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <img
            src={carousel2}
            className="absolute block w-full h-full object-fill"
            alt="Slide 2"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-center items-center">
            <h2 className="text-white text-2xl md:text-4xl font-bold text-center mb-2">
              Mysteries of Ancient Egypt
            </h2>
            <p className="text-white text-sm md:text-base  text-center w-[60%]">Unveil the enigmatic charm of this painted wooden mask, a likely relic from an Egyptian tomb, with its striking eyes.</p>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <img
            src={carousel3}
            className="absolute block w-full h-full object-fill"
            alt="Slide 3"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-center items-center">
            <h2 className="text-white text-2xl md:text-4xl font-bold text-center mb-2">
              Echoes of Ancient Craftsmanship
            </h2>
            <p className="text-white text-sm md:text-base  text-center w-[60%]">Explore the rustic allure of this broken clay vessel, a testament to the daily life.</p>
          </div>
        </div>

        {/* Slide 4 */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
          <img
            src={carousel4}
            className="absolute block w-full h-full object-fill"
            alt="Slide 4"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-center items-center">
            <h2 className="text-white text-2xl md:text-4xl font-bold text-center mb-2">
              Majesty of Abu Simbel
            </h2>
            <p className="text-white text-sm md:text-base  text-center w-[60%]">Stand in awe before the colossal statues of Ramesses II at Abu Simbel, a monumental tribute to ancient Egyptian power and artistry.</p>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            type="button"
            className="w-3 h-3 rounded-full bg-white"
            aria-current={index === 0}
            aria-label={`Slide ${index + 1}`}
            data-carousel-slide-to={index}
          ></button>
        ))}
      </div>

      {/* Slider controls */}
      <button
        type="button"
        className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group"
        data-carousel-prev
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
          ❮
        </span>
      </button>
      <button
        type="button"
        className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group"
        data-carousel-next
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
          ❯
        </span>
      </button>
    </div>
  );
};

export default Banner;
