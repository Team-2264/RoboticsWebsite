import React from "react";
import Footer from "../components/footer";
import NavBar from "../components/NavBar";
import sponsorsDict from "../data/sponsors";

export default function Sponsors() {
  const params = new URLSearchParams(window.location.search);
  const year = params.get("year") || "2027";

  const filteredSponsors = sponsorsDict.filter(
    (sponsor) => sponsor.year === year
  );

  return (
    <div>
      <NavBar />

      <div className="max-w-3xl mx-auto">
        <h1 className="font-bold text-2xl pt-6">
          Sponsors of Trojan Robotics
        </h1>

        <p className="text-gray-700 pt-2">
          We are grateful to our Trojan Robotics sponsors who have helped us
          make an impact on our students every year. The organizations listed
          below provide generous financial support, materials, and services to
          make our program possible.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-6 gap-6">
          {filteredSponsors.map((sponsor, index) => (
            <div key={`${sponsor.name}-${index}`}>
              {sponsor.company_link ? (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={sponsor.company_link}
                >
                  <img
                    alt={`${sponsor.name} logo`}
                    className="mx-auto object-contain"
                    width="160"
                    height="160"
                    src={sponsor.logoSource}
                  />
                </a>
              ) : (
                <img
                  alt={`${sponsor.name} logo`}
                  className="mx-auto object-contain"
                  width="160"
                  height="160"
                  src={sponsor.logoSource}
                />
              )}

              <p className="text-gray-700 text-center text-xs pt-2">
                {sponsor.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}