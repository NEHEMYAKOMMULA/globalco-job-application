import { useState } from "react";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import SearchBar from "../components/SearchBar";
import FeaturedCompanies from "../components/FeaturedCompanies";
import JobCard from "../components/JobCard";

import jobs from "../data/jobs";

function Home() {
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("");
  const [location, setLocation] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      jobType === "" || job.type === jobType;

    const matchesLocation =
      location === "" || job.location === location;

    return matchesSearch && matchesType && matchesLocation;
  });

  return (
    <>
      <Hero />

      <Stats />

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Search & Filters */}

        <div className="grid md:grid-cols-3 gap-4 mb-8">

          <input
            type="text"
            placeholder="Search by Job Title, Company or Location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl p-4 shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border rounded-xl p-4 shadow"
          >
            <option value="">All Locations</option>
            <option>Hyderabad</option>
            <option>Bangalore</option>
            <option>Chennai</option>
            <option>Pune</option>
            <option>Noida</option>
          </select>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="border rounded-xl p-4 shadow"
          >
            <option value="">All Job Types</option>
            <option>Full Time</option>
            <option>Internship</option>
          </select>

        </div>

      </div>

      <FeaturedCompanies />

      <div className="max-w-7xl mx-auto px-6 pb-12">

        <h2 className="text-3xl font-bold mb-8">
          Latest Job Openings
        </h2>

        {filteredJobs.length === 0 ? (

          <div className="bg-gray-100 rounded-xl p-12 text-center">

            <h2 className="text-3xl font-bold text-gray-700">
              No Jobs Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try another Job Title, Company or Location.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}

          </div>

        )}

      </div>

    </>
  );
}

export default Home;