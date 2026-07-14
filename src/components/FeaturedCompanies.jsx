function FeaturedCompanies() {
  const companies = [
    "Infosys",
    "TCS",
    "Wipro",
    "IBM",
    "Microsoft",
    "Accenture",
    "Capgemini",
    "Cognizant",
    "Deloitte",
    "HCLTech",
  ];

  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Featured Companies
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 cursor-pointer transition"
          >
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedCompanies;