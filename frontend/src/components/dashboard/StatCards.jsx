// import React from 'react';
// import { useSelector } from 'react-redux';
// import { 
//   FolderKanban, 
//   FileText, 
//   FileEdit, 
//   Clock, 
//   CheckCircle2, 
//   AlertCircle 
// } from 'lucide-react';

// const StatCards = () => {
//   const { role } = useSelector((state) => state.auth || {});
//   const workspaces = useSelector((state) => state.workspaces?.items || []);
//   const documents = useSelector((state) => state.documents?.items || []);
//   const reviews = useSelector((state) => state.reviews?.items || []);

//   const activeWorkspacesCount = workspaces.filter((w) => w.status !== 'ARCHIVED').length;
//   const totalDocsCount = documents.length;
//   const draftDocsCount = documents.filter((d) => d.currentStatus === 'DRAFT').length;
//   const inReviewDocsCount = documents.filter((d) => d.currentStatus === 'IN_REVIEW').length;
//   const approvedDocsCount = documents.filter((d) => d.currentStatus === 'APPROVED').length;
//   const pendingReviewsCount = reviews.length;

//   const cards = [
//     {
//       title: 'Active Workspaces',
//       count: activeWorkspacesCount,
//       accentClass: 'accent-card-blue',
//       icon: <FolderKanban size={18} color="#3b82f6" />
//     },
//     {
//       title: 'Total Documents',
//       count: totalDocsCount,
//       accentClass: 'accent-card-indigo',
//       icon: <FileText size={18} color="#6366f1" />
//     },
//     {
//       title: 'Draft Documents',
//       count: draftDocsCount,
//       accentClass: 'accent-card-amber',
//       icon: <FileEdit size={18} color="#f59e0b" />
//     },
//     {
//       title: 'Under Review',
//       count: inReviewDocsCount,
//       accentClass: 'accent-card-purple',
//       icon: <Clock size={18} color="#7c3aed" />
//     },
//     {
//       title: 'Approved Documents',
//       count: approvedDocsCount,
//       accentClass: 'accent-card-emerald',
//       icon: <CheckCircle2 size={18} color="#10b981" />
//     },
//     {
//       title: 'Pending Reviews',
//       count: pendingReviewsCount,
//       accentClass: 'accent-card-rose',
//       icon: <AlertCircle size={18} color="#ef4444" />
//     }
//   ];

//   const visibleCards = role === 'CONTENT_CREATOR'
//     ? cards.filter((card) => card.title !== 'Pending Reviews')
//     : cards;

//   return (
//     <div className="stat-cards-grid">
//       {visibleCards.map((card) => (
//         <div key={card.title} className={`stat-card-widget ${card.accentClass}`}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <span className="stat-card-title">{card.title}</span>
//             {card.icon}
//           </div>
//           <span className="stat-card-number">{card.count}</span>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StatCards;

import React from 'react';
import { useSelector } from 'react-redux';
import { 
  FolderKanban, 
  FileText, 
  FileEdit, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

const StatCards = () => {
  const { role } = useSelector((state) => state.auth || {});
  const workspaces = useSelector((state) => state.workspaces?.items || []);
  const documents = useSelector((state) => state.documents?.items || []);
  const reviews = useSelector((state) => state.reviews?.items || []);

  const activeWorkspacesCount = workspaces.filter((w) => w.status !== 'ARCHIVED').length;
  const totalDocsCount = documents.length;
  const draftDocsCount = documents.filter((d) => d.currentStatus === 'DRAFT').length;
  const inReviewDocsCount = documents.filter((d) => d.currentStatus === 'IN_REVIEW').length;
  const approvedDocsCount = documents.filter((d) => d.currentStatus === 'APPROVED').length;
  const pendingReviewsCount = reviews.length;

  const cards = [
    {
      title: 'Active Workspaces',
      count: activeWorkspacesCount,
      accentClass: 'accent-card-blue',
      icon: <FolderKanban size={18} color="#3b82f6" />
    },
    {
      title: 'Total Documents',
      count: totalDocsCount,
      accentClass: 'accent-card-indigo',
      icon: <FileText size={18} color="#6366f1" />
    },
    {
      title: 'Draft Documents',
      count: draftDocsCount,
      accentClass: 'accent-card-amber',
      icon: <FileEdit size={18} color="#f59e0b" />
    },
    {
      title: 'Under Review',
      count: inReviewDocsCount,
      accentClass: 'accent-card-purple',
      icon: <Clock size={18} color="#7c3aed" />
    },
    {
      title: 'Approved Documents',
      count: approvedDocsCount,
      accentClass: 'accent-card-emerald',
      icon: <CheckCircle2 size={18} color="#10b981" />
    },
    {
      title: 'Pending Reviews',
      count: pendingReviewsCount,
      accentClass: 'accent-card-rose',
      icon: <AlertCircle size={18} color="#ef4444" />
    }
  ];

  const visibleCards = role === 'CONTENT_CREATOR'
    ? cards.filter((card) => card.title !== 'Pending Reviews')
    : cards;

  return (
    <div className="stat-cards-grid">
      {visibleCards.map((card) => (
        <div key={card.title} className={`stat-card-widget ${card.accentClass}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-card-title">{card.title}</span>
            {card.icon}
          </div>
          <span className="stat-card-number">{card.count}</span>
        </div>
      ))}
    </div>
  );
};

export default StatCards;