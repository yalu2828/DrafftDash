// import React from 'react';
// import { FolderOpen } from 'lucide-react';

// const EmptyState = ({
//   icon,
//   title = 'Nothing here yet',
//   description = '',
//   ctaLabel,
//   onCta
// }) => {
//   return (
//     <div className="empty-state-container">
//       <div className="empty-state-icon" aria-hidden="true">
//         {icon || <FolderOpen size={48} color="#818cf8" />}
//       </div>
//       <h3 className="empty-state-title">{title}</h3>
//       {description && <p className="empty-state-description">{description}</p>}
//       {ctaLabel && onCta && (
//         <button type="button" className="btn-primary" onClick={onCta}>
//           {ctaLabel}
//         </button>
//       )}
//     </div>
//   );
// };

// export default EmptyState;

import React from 'react';
import { FolderOpen } from 'lucide-react';

const EmptyState = ({
  icon,
  title = 'Nothing here yet',
  description = '',
  ctaLabel,
  onCta
}) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon" aria-hidden="true">
        {icon || <FolderOpen size={48} color="#818cf8" />}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-description">{description}</p>}
      {ctaLabel && onCta && (
        <button type="button" className="btn-primary" onClick={onCta}>
          {ctaLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;