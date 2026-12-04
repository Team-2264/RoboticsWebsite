
import React from "react";
import timelineData from "../data/timelineData";

export default function Timeline() {
  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;

  const months = {
    january: 1, jan: 1,
    february: 2, feb: 2,
    march: 3, mar: 3,
    april: 4, apr: 4,
    may: 5,
    june: 6, jun: 6,
    july: 7, jul: 7,
    august: 8, aug: 8,
    september: 9, sep: 9, sept: 9,
    october: 10, oct: 10,
    november: 11, nov: 11,
    december: 12, dec: 12,
  };

  const getSortDate = (item) => {
    const date = item.date.toLowerCase();

    const monthMatch = date.match(
      /\b(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)\b/
    );

    const dayMatch = date.match(
      /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\s+(\d{1,2})\b/i
    );

    const month = monthMatch ? months[monthMatch[0]] : 1;
    const day = dayMatch ? parseInt(dayMatch[1], 10) : 1;
    const year = parseInt(item.year, 10);

    return new Date(year, month - 1, day).getTime();
  };

  const filteredData = timelineData
    .filter((item) => {
      const year = parseInt(item.year, 10);
      return year === currentYear || year === previousYear;
    })
    .sort((a, b) => getSortDate(b) - getSortDate(a));

  return (
    <div className="bg-white mx-auto px-5 sm:px-8 py-12 max-w-7xl">

      {/* Heading */}
      <div className="mb-12">
        <h1 className="font-bold text-3xl sm:text-4xl text-yellow-500">
          What We've Been Up To:
        </h1>
        <p className="text-gray-500 mt-3">
          A look back at our recent events, competitions, and outreach!
        </p>
      </div>

      {/* Horizontal Timeline */}
      <div className="overflow-x-auto pb-8">
        <div className="relative flex w-max min-w-full pt-2">

          {/* Connecting line */}
          <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded-full" />

          {filteredData.map((item, index) => {
            const isNewYear =
              index === 0 ||
              item.year !== filteredData[index - 1].year;

            return (
              <div
                key={`${item.year}-${item.title}-${index}`}
                className="relative w-72 sm:w-80 shrink-0 px-4"
              >

                {/* Timeline Marker */}
                <div className="relative z-10 flex items-center h-10 mb-7">
                  <div className="w-10 h-10 rounded-full bg-blue-900 border-4 border-white shadow-md flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  </div>

                  {isNewYear && (
                    <span className="ml-3 text-sm font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full">
                      {item.year}
                    </span>
                  )}
                </div>

                {/* Event Card */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 min-h-56 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

                  <h3 className="text-lg font-bold text-blue-900 mb-2">
                    {item.title}
                  </h3>

                  <time className="block text-sm font-semibold text-yellow-600 mb-4">
                    {item.date}
                  </time>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>

                </div>
              </div>
            );
          })}

          {filteredData.length === 0 && (
            <p className="text-gray-500 py-8">
              No events for this year or last year.
            </p>
          )}

        </div>
      </div>

      {/* Scroll Hint */}
      {filteredData.length > 2 && (
        <div className="flex items-center justify-end gap-2 text-gray-400 text-sm mt-2">
          <span>Scroll to explore more events</span>
          <span className="text-blue-900">→</span>
        </div>
      )}

    </div>
  );
}
