import React from "react";

export default function CallToAction() {
  return (
    <section className="w-full px-4 md:px-10 py-6">
      {/* Outer container */}
      <div className="relative flex items-center justify-between max-w-7xl mx-auto rounded-2xl overflow-hidden border border-gray-200 bg-white/60 backdrop-blur-sm shadow-sm h-36 md:h-40">
        {/* Background image */}
        <img
          src="https://plus.unsplash.com/premium_photo-1661434914660-c68d9fd54753?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="Customer Support"
          className="absolute inset-0 w-full h-full object-cover object-[70%_50%] pointer-events-none"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "cover",
            maskSize: "cover",
          }}
        />

        {/* Soft left overlay for text visibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 25%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full px-4 md:px-10">
          {/* Left text */}
          <div className="flex flex-col gap-1 md:gap-2 text-center md:text-left">
            <p className="bg-teal-100 text-teal-700 text-xs font-medium px-3 py-1 rounded inline-block w-fit mx-auto md:mx-0">
              Call Of Action
            </p>
            <h2 className="text-xl md:text-3xl font-semibold leading-tight text-slate-900">
              Do you have any questions?
            </h2>
            <h3 className="text-lg md:text-2xl font-bold text-teal-700 italic">
              We are available 24/7
            </h3>
          </div>

          {/* Right buttons */}
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button className="border border-gray-300 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition">
              Call Now →
            </button>
            <span className="bg-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold shadow">
              +1-844-987-8700
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
