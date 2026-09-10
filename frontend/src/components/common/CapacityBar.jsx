// import React from 'react';

// const CapacityBar = ({ current = 0, limit = 10 }) => {
//   const safeLimit = limit > 0 ? limit : 1;
//   const percentage = Math.min(100, Math.round((current / safeLimit) * 100));

//   let statusClass = 'status-safe';
//   if (percentage >= 90) {
//     statusClass = 'status-critical';
//   } else if (percentage >= 70) {
//     statusClass = 'status-warning';
//   }

//   return (
//     <div className={`capacity-bar-container ${statusClass}`}>
//       <div className="capacity-bar-header">
//         <span className="capacity-label">
//           {current} / {limit} members
//         </span>
//         <span className="capacity-percentage">{percentage}%</span>
//       </div>
//       <div className="capacity-track">
//         <div
//           className={`capacity-fill ${statusClass}`}
//           style={{ width: `${percentage}%` }}
//         />
//       </div>
//     </div>
//   );
// };

// export default CapacityBar;

import React from 'react';

const CapacityBar = ({ current = 0, limit = 10 }) => {
  const safeLimit = limit > 0 ? limit : 1;
  const percentage = Math.min(100, Math.round((current / safeLimit) * 100));

  let statusClass = 'status-safe';
  if (percentage >= 90) {
    statusClass = 'status-critical';
  } else if (percentage >= 70) {
    statusClass = 'status-warning';
  }

  return (
    <div className={`capacity-bar-container ${statusClass}`}>
      <div className="capacity-bar-header">
        <span className="capacity-label">
          {current} / {limit} members
        </span>
        <span className="capacity-percentage">{percentage}%</span>
      </div>
      <div className="capacity-track">
        <div
          className={`capacity-fill ${statusClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default CapacityBar;