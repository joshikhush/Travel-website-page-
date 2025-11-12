import React from "react";
import ImageSlider from "./ImageSlider";
import ContactForm from "./ContactForm";
import heroimg from "../assets/heroimg.jpg";

export default function Hero() {
  return (
    <section className="relative w-screen left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] max-w-none">
      {/* Top full-width image */}
      <img
        src={heroimg}
        alt="Resort"
        className="w-full h-[150px] md:h-[250px] object-cover mt-4"
      />
      {/*content grid*/}
      <div className=" max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 sm:px-6 lg:px-8 mt-8">
        {/* Left side: Title, Subtitle, Description, Mini-Slider */}
        <div className="lg:col-span-7">
          <p className="text-sm text-red-600 mb-2">Welcome to Mexico</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            The Journey Of Culture, Adventures, and Tranquility
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed mb-6">
            Immersed in centuries of history, Mexico unfolds as a land where
            adventure, culture, and breathtaking beauty blend seamlessly into an
            unforgettable journey. Its rich seams of exploration stretch across
            every corner—towering ancient pyramids whisper stories of
            civilizations long gone, while vibrant cities overflow with color,
            music, and authentic charm. Miles of pristine beaches and
            crystal-blue coastlines create the perfect escape for relaxation,
            offering peaceful sunsets and warm ocean breezes. Beyond the iconic
            attractions, Mexico reveals its heart through bustling plazas,
            traditional markets, cobblestone towns, and serene riverbanks, each
            adding a new layer to its captivating narrative. From the lively
            energy of metropolitan streets to the tranquil rhythm of small
            villages, the country invites travelers to discover new landscapes,
            savor diverse flavors, and immerse themselves in experiences that
            blend innovation with deep-rooted tradition. Whether you seek
            thrilling adventures, quiet retreats, or cultural wonders, Mexico
            promises a journey filled with discovery, joy, and unforgettable
            memories.
          </p>

          {/* Mini slider/feature card */}
         <div className="max-w-lg mx-auto">
        <ImageSlider /> 
      </div>
        </div>

        {/* Right side: Contact Form */}
        <aside className="lg:col-span-5 flex justify-center items-start -mt-32 z-10">
          <div className="w-full max-w-[350px] ">
            <ContactForm />
          </div>
        </aside>
      </div>
    </section>
  );
}
