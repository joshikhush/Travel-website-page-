import React, { useState } from "react";

export default function BlogSection() {
  const [expanded, setExpanded] = useState(false);

  const intro = `Mexico is a land of adventure, both in terms of its culture and its geography. It's the home of the ancient pyramids and one of the largest freshwater aquariums in the world. There are also many opportunities for outdoor recreation in Mexico—from snorkeling with sea turtles at Isla Mujeres to exploring the jungle canopy on a zipline at Calakmul.`;

  const paragraphs = [
    `Mexico's history dates back more than 10,000 years. The ancient Mayan civilization left behind incredible ruins in its cities that have become major tourist destinations for travelers who want to experience an authentic slice of history.`,
    `The country has been influenced by many other cultures over time — Spanish colonization, Indigenous peoples, and more recent global influences. That mix makes Mexico's food, music, art, and architecture uniquely vibrant.`,
    `Food is one of the big draws: regional cuisines vary dramatically. From the coastal fresh seafood to the spicy stews of the interior, there is something for every palate.`,
    `Mexico's natural diversity is equally impressive: deserts, tropical coasts, highland plateaus, and dense jungles. This variety supports a huge range of outdoor activities — diving, hiking, birdwatching, and more.`,
    `Travel tips: pick a region to focus on instead of trying to see everything. Mexico is huge — try a single state or a few neighboring cities to get a richer, less rushed experience.`,
  ];

  const visibleParagraphs = expanded ? paragraphs : paragraphs.slice(0, 2);

  return (
    <section className="bg-[#f5fafc] px-4 md:px-16 py-10 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-white border border-gray-100 rounded-2xl shadow-lg p-6 md:p-10">
          {/* Decorative watermark (optional subtle palm style) */}
          <div className="absolute left-0 top-0 w-40 h-40 opacity-10 bg-[url('https://i.ibb.co/YZx1nLk/palm.png')] bg-contain bg-no-repeat pointer-events-none"></div>

          {/* Heading */}
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-2">
            Explore Mexico
          </h2>

          <p className="text-sm md:text-base text-gray-700 mb-6 leading-relaxed">
            {intro}
          </p>

          {/* Blog content */}
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            {visibleParagraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}

            <h3 className="text-lg font-semibold text-slate-900 mt-6">
              Top Bucket List Experiences in Mexico
            </h3>

            <p>
              As a traveler, the experience of exploring Mexico is like nothing
              else. The people are warm and welcoming, the food is delicious and
              varied, and the sights are breathtaking. You'll find opportunities
              to explore ancient pyramids, coral reefs, colonial towns, and
              vibrant city life all within relatively short travel distances.
            </p>
          </div>

          {/* Read More / Less button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-rose-600 font-medium text-sm flex items-center gap-1 hover:text-rose-700 transition-colors"
            >
              {expanded ? "Read Less" : "Read More"}
              <svg
                className={`w-4 h-4 transform transition-transform ${
                  expanded ? "-rotate-180" : ""
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 01.707.293l5 5a1 1 0 11-1.414 1.414L10 5.414 5.707 9.707A1 1 0 114.293 8.293l5-5A1 1 0 0110 3z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
