import React from "react";

const SearchFilterBar = ({
  searchValue,
  onSearchChange,
  filterValue,
  onFilterChange,
  placeholder = "Search by document title",
  showStatusFilter = true
}) => {
  return (
    <div className="row g-3 align-items-center mb-4">
      <div className={showStatusFilter ? "col-md-8" : "col-md-12"}>
        <input
          id="search-input"
          type="text"
          className="form-control"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {showStatusFilter && (
        <div className="col-md-4">
          <select
            id="status-filter"
            className="form-select"
            value={filterValue}
            onChange={(e) => onFilterChange(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="IN_REVIEW">In Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default SearchFilterBar;