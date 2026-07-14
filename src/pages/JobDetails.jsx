import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";
import ApplyModal from "../components/ApplyModal";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((j) => j.id === Number(id));

  const [openModal, setOpenModal] = useState(false);

  if (!job) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold">Job Not Found</h1>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-5xl mx-auto py-10 px-6">

        <Link
          to="/"
          className="text-blue-600 hover:underline font-semibold"
        >
          ← Back to Jobs
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 mt-6">

          <h1 className="text-4xl font-bold">{job.title}</h1>

          <p className="text-xl text-gray-600 mt-2">
            {job.company}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>
              <p><strong>📍 Location:</strong> {job.location}</p>
              <p><strong>💰 Salary:</strong> {job.salary}</p>
              <p><strong>💼 Job Type:</strong> {job.type}</p>
            </div>

            <div>
              <p><strong>🧑 Experience:</strong> {job.experience || "0-2 Years"}</p>
              <p><strong>📅 Posted:</strong> {job.posted || "Recently Posted"}</p>
            </div>

          </div>

          <h2 className="text-2xl font-bold mt-8">
            Skills
          </h2>

          <div className="flex flex-wrap gap-3 mt-4">

            {job.skills?.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}

          </div>

          <h2 className="text-2xl font-bold mt-8">
            Description
          </h2>

          <p className="text-gray-700 mt-3 leading-8">
            {job.description}
          </p>

          <button
            onClick={() => setOpenModal(true)}
            className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold"
          >
            Apply Now
          </button>

        </div>

      </div>

      <ApplyModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}

export default JobDetails;