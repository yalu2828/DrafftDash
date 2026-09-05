import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecentActivity } from "../../store/slices/auditSlice";

const RecentActivity = () => {
  const dispatch = useDispatch();

  const { recentActivity, loading } = useSelector((state) => state.audit);

  useEffect(() => {
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="card shadow-sm border-0">
        <div className="card-body text-center py-4">
          Loading recent activity...
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white">
        <h5 className="mb-0 fw-bold">Recent Activity</h5>
      </div>

      <div className="card-body">
        {recentActivity.length === 0 ? (
          <p className="text-muted text-center mb-0">
            No recent activity available.
          </p>
        ) : (
          <ul className="list-group list-group-flush">
            {recentActivity.map((activity) => (
              <li key={activity.id} className="list-group-item px-0">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="mb-1 fw-semibold">
                      {activity.action || activity.event}
                    </h6>

                    <p className="mb-1 text-muted">
                      {activity.description}
                    </p>

                    <small className="text-secondary">
                      {activity.username || activity.userName}
                    </small>
                  </div>

                  <small className="text-secondary">
                    {activity.timestamp}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;