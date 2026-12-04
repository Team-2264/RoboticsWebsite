
import React from "react";

import Footer from "../components/footer";
import NavBar from "../components/NavBar";
import Hero from "../components/hero";
import LatestNews from "../components/lastestNews";
import UpcomingEvents from "../components/upcomingEvents";
import Timeline from "../components/timeline";
import AwardsShowcase from "../components/awardsShowcase";

import "../App.css";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto">

      <NavBar />

      <Hero />

      <div className="mt-8">
        <UpcomingEvents />

        <div className="mt-8">
          <LatestNews />
        </div>
      </div>

      <AwardsShowcase />

      <Timeline />

      <Footer />

    </div>
  );
}
