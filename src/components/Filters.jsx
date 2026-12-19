export default function Filters({ search, onSearch, categories, category, onCategory, sort, onSort }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search products by title"
      />
      <select value={category} onChange={(e) => onCategory(e.target.value)} aria-label="Filter by category">
        <option value="all">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select value={sort} onChange={(e) => onSort(e.target.value)} aria-label="Sort by price">
        <option value="none">Sort by price</option>
        <option value="asc">Low to High</option>
        <option value="desc">High to Low</option>
      </select>
    </div>
  );
}
