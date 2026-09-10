// import React from 'react';
// import { Search, X } from 'lucide-react';

// const SearchFilterBar = ({
//   searchValue = '',
//   statusValue = '',
//   onSearchChange,
//   onStatusChange,
//   onClear,
//   searchPlaceholder = 'Search by document title'
// }) => {
//   const isFilterActive = Boolean(searchValue || statusValue);

//   return (
//     <div className="search-filter-bar">
//       <div className="search-input-wrapper">
//         <input
//           id="search-filter-input"
//           type="text"
//           className="search-input"
//           placeholder={searchPlaceholder}
//           value={searchValue}
//           onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
//         />
//       </div>

//       <div className="status-select-wrapper">
//         <select
//           id="search-filter-status"
//           className="status-select"
//           value={statusValue}
//           onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
//         >
//           <option value="">All Statuses</option>
//           <option value="DRAFT">DRAFT</option>
//           <option value="IN_REVIEW">IN_REVIEW</option>
//           <option value="APPROVED">APPROVED</option>
//           <option value="REJECTED">REJECTED</option>
//           <option value="ARCHIVED">ARCHIVED</option>
//         </select>
//       </div>

//       {isFilterActive && (
//         <button
//           id="search-filter-clear"
//           type="button"
//           className="btn-clear"
//           onClick={onClear}
//         >
//           Clear
//         </button>
//       )}
//     </div>
//   );
// };

// export default SearchFilterBar;

import React from 'react';
import { Search, X } from 'lucide-react';

const SearchFilterBar = ({
  searchValue = '',
  statusValue = '',
  onSearchChange,
  onStatusChange,
  onClear,
  searchPlaceholder = 'Search by document title'
}) => {
  const isFilterActive = Boolean(searchValue || statusValue);

  return (
    <div className="search-filter-bar">
      <div className="search-input-wrapper">
        <input
          id="search-filter-input"
          type="text"
          className="search-input"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      <div className="status-select-wrapper">
        <select
          id="search-filter-status"
          className="status-select"
          value={statusValue}
          onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="DRAFT">DRAFT</option>
          <option value="IN_REVIEW">IN_REVIEW</option>
          <option value="APPROVED">APPROVED</option>
          <option value="REJECTED">REJECTED</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>
      </div>

      {isFilterActive && (
        <button
          id="search-filter-clear"
          type="button"
          className="btn-clear"
          onClick={onClear}
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchFilterBar;