function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Tìm kiếm sản phẩm..."
      className="mb-6 w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
    />
  );
}

export default SearchBar;
