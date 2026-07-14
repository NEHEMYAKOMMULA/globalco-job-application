import { useState } from "react";
import jobsData from "../data/jobs";

function Admin() {
  const [jobs, setJobs] = useState(jobsData);
  const [search, setSearch] = useState("");

  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    type: "Full Time",
  });

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const addJob = () => {
    if (
      !newJob.title ||
      !newJob.company ||
      !newJob.location ||
      !newJob.salary
    ) {
      alert("Please fill all fields");
      return;
    }

    setJobs([
      ...jobs,
      {
        id: jobs.length + 1,
        ...newJob,
      },
    ]);

    setNewJob({
      title: "",
      company: "",
      location: "",
      salary: "",
      type: "Full Time",
    });

    alert("Job Added Successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-blue-600 text-white rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold">{jobs.length}</h2>
          <p>📄 Total Jobs</p>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold">
            {[...new Set(jobs.map((j) => j.company))].length}
          </h2>
          <p>🏢 Companies</p>
        </div>

        <div className="bg-purple-600 text-white rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold">
            {[...new Set(jobs.map((j) => j.location))].length}
          </h2>
          <p>📍 Locations</p>
        </div>

      </div>

      {/* Add Job */}

      <div className="bg-white shadow rounded-xl p-6 mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Add New Job
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            placeholder="Job Title"
            className="border p-3 rounded"
            value={newJob.title}
            onChange={(e) =>
              setNewJob({ ...newJob, title: e.target.value })
            }
          />

          <input
            placeholder="Company"
            className="border p-3 rounded"
            value={newJob.company}
            onChange={(e) =>
              setNewJob({ ...newJob, company: e.target.value })
            }
          />

          <input
            placeholder="Location"
            className="border p-3 rounded"
            value={newJob.location}
            onChange={(e) =>
              setNewJob({ ...newJob, location: e.target.value })
            }
          />

          <input
            placeholder="Salary"
            className="border p-3 rounded"
            value={newJob.salary}
            onChange={(e) =>
              setNewJob({ ...newJob, salary: e.target.value })
            }
          />

          <select
            className="border p-3 rounded"
            value={newJob.type}
            onChange={(e) =>
              setNewJob({ ...newJob, type: e.target.value })
            }
          >
            <option>Full Time</option>
            <option>Internship</option>
          </select>

        </div>

        <button
          onClick={addJob}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          Add Job
        </button>

      </div>

      {/* Job List */}

      <div className="bg-white shadow rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          Job List
        </h2>

        <input
          type="text"
          placeholder="🔍 Search Jobs..."
          className="border rounded-lg p-3 w-full mb-6"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="w-full">

          <thead>

            <tr className="border-b bg-gray-100">

              <th className="text-left p-3">Title</th>

              <th className="text-left p-3">Company</th>

              <th className="text-left p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredJobs.length === 0 ? (

              <tr>

                <td colSpan="3" className="text-center py-8 text-gray-500">
                  No Jobs Found
                </td>

              </tr>

            ) : (

              filteredJobs.map((job) => (

                <tr key={job.id} className="border-b hover:bg-gray-50">

                  <td className="p-3">{job.title}</td>

                  <td className="p-3">{job.company}</td>

                  <td className="p-3 space-x-2">

                    <button
                      onClick={() => setNewJob(job)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this job?"
                          )
                        ) {
                          deleteJob(job.id);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Admin;