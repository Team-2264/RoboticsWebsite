
import React from "react";
import awardsData from "../data/awardsData.js";

export default function AwardsShowcase() {
  console.log("Awards data:", awardsData);
  console.log("Is array:", Array.isArray(awardsData));

  if (!Array.isArray(awardsData)) {
    return (
      <section className="py-12 text-center">
        <p className="text-red-500">
          Awards data is not loading correctly.
        </p>
      </section>
    );
  }

  return (
    <section className="awards-section w-full px-5 sm:px-8 py-12">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <p className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-3">
          Celebrating Our Accomplishments
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
          Our Achievements
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          From regional recognition to engineering excellence,
          we're proud of the milestones our team has accomplished
          throughout the years.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
        {awardsData.map((award, index) => (
          <div
            key={`${award.year}-${award.title}-${index}`}
            className="award-card bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
            style={{ "--delay": `${index * 100}ms` }}
          >
            <div className="bg-blue-900 p-4 sm:p-5 flex items-center justify-center aspect-[4/5] overflow-hidden">
              <img
                src={award.image}
                alt={`${award.title} - ${award.year}`}
                className="award-image w-full h-full object-contain"
                loading="lazy"
              />
            </div>

            <div className="p-4 sm:p-5">
              <span className="text-xs font-bold text-yellow-600 uppercase tracking-wider">
                {award.year}
              </span>

              <h3 className="text-blue-900 font-bold text-sm sm:text-base mt-2 leading-snug">
                {award.title}
              </h3>

              <p className="text-gray-500 text-xs sm:text-sm mt-2">
                {award.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
