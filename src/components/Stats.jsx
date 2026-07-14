import jobs from "../data/jobs";

function Stats() {
  const companies = [...new Set(jobs.map(job => job.company))].length;
  const locations = [...new Set(jobs.map(job => job.location))].length;

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold text-blue-600">{jobs.length}</h2>
          <p className="text-gray-600 mt-2">Jobs Available</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold text-green-600">{companies}</h2>
          <p className="text-gray-600 mt-2">Companies</p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-4xl font-bold text-purple-600">{locations}</h2>
          <p className="text-gray-600 mt-2">Locations</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;