import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border p-6 hover:-translate-y-1">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
            {job.company.charAt(0)}
          </div>

         <div>
  <h2 className="text-xl font-bold">{job.title}</h2>

  <p className="text-gray-500">{job.company}</p>

  {job.featured && (
    <span className="inline-block mt-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
      ⭐ Featured
    </span>
  )}
</div>

        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          {job.type}
        </span>

      </div>

      {/* Body */}
      <div className="mt-5 space-y-2 text-gray-700">

        <p>📍 {job.location}</p>

        <p>💰 {job.salary}</p>

        <p>🧑 {job.experience || "0-2 Years"}</p>

        <p>📅 {job.posted || "Recently Posted"}</p>

      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-5">

        {job.skills?.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}

      </div>

      {/* Button */}
      <Link to={`/job/${job.id}`}>

        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold">
          View Details
        </button>

      </Link>

    </div>
  );
}

export default JobCard;