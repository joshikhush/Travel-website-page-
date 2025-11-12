import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/**
 * TrendingPackages
 * - custom dots & arrows are rendered in the left column (like your template)
 * - slider is on the right and shows 3/2/1 slides depending on viewport
 */

export default function TrendingPackages() {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  const packages = [
    {
      id: 1,
      title: "Package to Mexico",
      duration: "8D/7N",
      price: "$650",
      rating: 5,
      reviews: 200,
      image:
        "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "Package to Mexico",
      duration: "8D/7N",
      price: "$650",
      rating: 5,
      reviews: 200,
      image:
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 3,
      title: "Package to Mexico",
      duration: "8D/7N",
      price: "$650",
      rating: 5,
      reviews: 200,
      image:
        "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 4,
      title: "Package to Mexico",
      duration: "8D/7N",
      price: "$650",
      rating: 5,
      reviews: 200,
      image:
        "https://images.unsplash.com/photo-1533636721434-0e2d61030955?auto=format&fit=crop&w=1200&q=80",
    },
    // add more if needed
  ];

  // slider settings - we hide slick dots/arrows and use our own controls
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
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
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  // recompute slidesToShow on window resize so dots mapping works well
  useEffect(() => {
    function updateSlides() {
      const w = window.innerWidth;
      if (w < 768) setSlidesToShow(1);
      else if (w < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    }
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  // number of pages (dots) = ceil(totalSlides / slidesToShow)
  const pages = Math.ceil(packages.length / slidesToShow);

  // go to page (index of page) -> translate to slide index
  function goToPage(pageIndex) {
    if (!sliderRef.current) return;
    sliderRef.current.slickGoTo(pageIndex * slidesToShow);
  }

  return (
    <section className="bg-[#f5fafc] py-12 px-5 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center relative">
        {/* LEFT: heading + description + dots */}
        <div
          className="md:col-span-4 relative z-30 bg-[#f5fafc] rounded-r-[3rem] pr-6 py-6 
                 shadow-[22px_0_45px_-12px_rgba(0,0,0,0.22)]"
        >
          {/* Optional gradient fade for natural blend */}
          <div className="absolute top-0 right-0 h-full w-16 bg-gradient-to-r from-[#f5fafc] via-[#f5fafc]/80 to-transparent pointer-events-none z-40"></div>

          <div className="pl-4 md:pl-8">
            <div className="flex items-start gap-3">
              <span className="inline-block w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
              </span>
              <div>
                <h2 className="text-[1.7rem] font-bold text-slate-900 leading-snug">
                  Trending Package
                </h2>
                <p className="text-gray-600 mt-3 leading-relaxed text-[0.95rem] max-w-md">
                  We prepare the best choice of places with high quality that is
                  guaranteed by the hotel assessment agency. Architectural
                  grandeur rises up all around you in the West End, ancient
                  remains dot the City and charming pubs punctuate the historic
                  quarters, leafy suburbs, and river banks.
                </p>
              </div>
            </div>

            {/* Custom Dots */}
            {/* Custom Dots + Arrows Row */}
            <div className="mt-6 flex items-center justify-start gap-4">
              {/* Dots */}
              <div className="flex items-center gap-2">
                {Array.from({ length: pages }).map((_, i) => {
                  const active = Math.floor(currentSlide / slidesToShow) === i;
                  return (
                    <button
                      key={i}
                      onClick={() => goToPage(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        active
                          ? "bg-teal-700 scale-110"
                          : "bg-white border border-slate-300"
                      }`}
                      aria-label={`Go to page ${i + 1}`}
                    />
                  );
                })}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => sliderRef.current?.slickPrev()}
                  className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-teal-50 transition-all duration-300"
                  aria-label="Previous"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 text-slate-700"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  onClick={() => sliderRef.current?.slickNext()}
                  className="w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-teal-50 transition-all duration-300"
                  aria-label="Next"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 text-slate-700"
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
            </div>
          </div>
        </div>

        {/* RIGHT: slider */}
        <div className="md:col-span-8">
          <Slider ref={sliderRef} {...settings}>
            {packages.map((pkg) => (
              <div key={pkg.id} className="px-3">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="relative">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-60 object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 text-gray-900 text-xs font-medium px-3 py-1 rounded-full shadow">
                      {pkg.duration}
                    </span>

                    <div className="absolute bottom-3 left-3 flex items-center bg-white/90 rounded-full px-3 py-1 text-xs font-medium gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="#facc15"
                        viewBox="0 0 20 20"
                        className="w-4 h-4"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.074 3.302a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.074 3.302c.3.921-.755 1.688-1.54 1.118l-2.802-2.034a1 1 0 00-1.176 0l-2.802 2.034c-.784.57-1.838-.197-1.539-1.118l1.074-3.302a1 1 0 00-.364-1.118L2.975 8.729c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.074-3.302z" />
                      </svg>
                      <span className="text-slate-800 text-xs">
                        {pkg.rating}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Grab the best offers on luxury tour packages to soak up
                      art, culture, history & more.
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="text-xs text-gray-400">
                        ({pkg.reviews} reviews)
                      </div>
                      <span className="bg-teal-700 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                        Starting from {pkg.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
