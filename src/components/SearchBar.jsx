<SearchBar
  placeholder="Search buildings..."
  value={searchQuery}
  onChange={(value) => setSearchQuery(value)}
  onSubmit={() => handleSearch()}
  onClear={() => setSearchQuery("")}
/>;
