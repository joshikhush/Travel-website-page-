import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function OffersSection() {
  const sliderRef = useRef(null);

  const offers = [
    {
      id: 1,
      title: "Upto 50% off",
      subtitle: "on Hotels",
      tag: "Hotel24",
      image:
        "https://images.unsplash.com/photo-1517840901100-8179e982acb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG90ZWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 2,
      title: "Upto 40% off",
      subtitle: "on Mount Hotels",
      tag: "Hotel24",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      title: "Upto 50% off",
      subtitle: "on Luxury Hotels",
      tag: "Hotel24",
      image:
        "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 4,
      title: "Upto 45% off",
      subtitle: "on Beach Resorts",
      tag: "Hotel24",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvdGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    },
  ];

  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false, // ❌ Hide default slick arrows (we’ll make custom ones)
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="bg-[#f5fafc] py-6 md:py-8 px-4 md:px-16 -mt-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Custom Arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-4 md:px-6 z-20">
          {/* Prev */}
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-teal-700 hover:text-white transition-all duration-300"
            aria-label="Previous"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="w-4 h-4 md:w-5 md:h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-teal-700 hover:text-white transition-all duration-300"
            aria-label="Next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="w-4 h-4 md:w-5 md:h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Slider */}
        <Slider ref={sliderRef} {...settings}>
          {offers.map((o) => (
            <div key={o.id} className="px-3">
              <div className="relative rounded-[16px] overflow-hidden shadow-sm hover:shadow-md transform hover:scale-[1.02] transition-transform duration-300">
                <img
                  src={o.image}
                  alt={o.title}
                  className="w-full h-48 object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-transparent flex flex-col justify-center px-5">
                  <div className="text-white">
                    <div className="text-base md:text-lg font-semibold">
                      {o.title}
                    </div>
                    <div className="text-xs md:text-sm text-white/90 mt-1">
                      {o.subtitle}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2">
                      <span className="bg-white text-teal-700 px-3 py-1 text-xs rounded-md font-medium">
                        {o.tag}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
