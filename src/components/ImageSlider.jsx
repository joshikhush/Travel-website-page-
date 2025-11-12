import React, { useState } from "react";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa";

// IMPORTANT: import local images so Vite bundles them
import pyramid from "../assets/pyramid.jpg";
import heroimg from "../assets/heroimg.jpg";

// You can also use external URLs:
// const pyramid = "https://images.pexels.com/photos/3011573/pexels-photo-3011573.jpeg?auto=compress&cs=tinysrgb&w=800";

const images = [pyramid, heroimg];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const nextSlide = () => setCurrent((c) => (c === length - 1 ? 0 : c + 1));
  const prevSlide = () => setCurrent((c) => (c === 0 ? length - 1 : c - 1));

  if (!Array.isArray(images) || length === 0) return null;

  return (
    <section className="relative flex justify-center items-center w-full max-w-3xl mx-auto">
      {/* left arrow */}
      <FaArrowAltCircleLeft
        className="absolute left-2 md:left-0 top-1/2 transform -translate-y-1/2 text-2xl md:text-3xl cursor-pointer text-gray-700 hover:text-gray-900 z-20"
        onClick={prevSlide}
        aria-label="Previous slide"
      />

      {/* slides */}
      <div className="w-full overflow-hidden">
        {images.map((img, index) => (
          <div
            key={index}
            className={`w-full transition-opacity duration-700 ease-in-out ${index === current ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            aria-hidden={index === current ? "false" : "true"}
          >
            {index === current && (
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-[200px] md:h-[220px] lg:h-[240px] object-cover rounded-lg"
                onError={(e) => {
                  // hide broken image so UI doesn't show broken icon
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* right arrow */}
      <FaArrowAltCircleRight
        className="absolute right-2 md:right-0 top-1/2 transform -translate-y-1/2 text-2xl md:text-3xl cursor-pointer text-gray-700 hover:text-gray-900 z-20"
        onClick={nextSlide}
        aria-label="Next slide"
      />
    </section>
  );
}
