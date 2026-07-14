function SearchBar({ search, setSearch }) {
  return (
    <div className="max-w-5xl mx-auto py-10">
      <input
        type="text"
        placeholder="Search by Job Title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-4 shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default SearchBar;