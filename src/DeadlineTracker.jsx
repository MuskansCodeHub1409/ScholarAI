
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import scholarshipData from "./scholarshipData.js";
import "./DeadlineTracker.css";

function getDaysLeft(deadline) {
  const today = new Date();

  const currentDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const deadlineDate = Date.parse(
    deadline + "T00:00:00Z"
  );

  return Math.round(
    (deadlineDate - currentDate) / 86400000
  );
}

export default function DeadlineTracker() {
  const navigate = useNavigate();

  const [level, setLevel] = useState("All");
  const [status, setStatus] = useState("All");

  const scholarships = scholarshipData.map((item) => {
    const days = getDaysLeft(item.deadline);

    let deadlineStatus = "Upcoming";

    if (!Number.isFinite(days)) {
      deadlineStatus = "Unknown";
    } else if (days < 0) {
      deadlineStatus = "Expired";
    } else if (days <= 7) {
      deadlineStatus = "Urgent";
    }

    return {
      ...item,
      days,
      deadlineStatus
    };
  });

  const filtered = scholarships
    .filter((item) => {
      return (
        (level === "All" || item.level === level) &&
        (status === "All" ||
          item.deadlineStatus === status)
      );
    })
    .sort((a, b) => a.days - b.days);

  const upcoming = scholarships.filter(
    (item) => item.days > 7
  ).length;

  const urgent = scholarships.filter(
    (item) => item.days >= 0 && item.days <= 7
  ).length;

  const expired = scholarships.filter(
    (item) => item.days < 0
  ).length;

  return (
    <div className="dt-page">
      <div className="dt-container">

        <button
          className="dt-back"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>Smart Deadline Tracker</h1>

        <p className="dt-subtitle">
          Track scholarship deadlines and never miss
          an opportunity.
        </p>

        <div className="dt-notice">
          Demo mode: All scholarship deadlines
          are fictional.
        </div>

        <div className="dt-summary">

          <div className="dt-stat upcoming">
            <h2>{upcoming}</h2>
            <p>Upcoming Deadlines</p>
          </div>

          <div className="dt-stat urgent">
            <h2>{urgent}</h2>
            <p>Urgent Deadlines</p>
          </div>

          <div className="dt-stat expired">
            <h2>{expired}</h2>
            <p>Expired Scholarships</p>
          </div>

        </div>

        <div className="dt-filters">

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="All">
              All Education Levels
            </option>
            <option value="School">School</option>
            <option value="Undergraduate">
              Undergraduate
            </option>
            <option value="Postgraduate">
              Postgraduate
            </option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Deadlines</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Urgent">Urgent</option>
            <option value="Expired">Expired</option>
            <option value="Unknown">Unknown</option>
          </select>

        </div>

        <p>{filtered.length} scholarships found</p>

        <div className="dt-grid">

          {filtered.map((item) => (
            <div
              className="dt-card"
              key={item.id}
            >

              <span
                className={
                  "dt-badge " +
                  item.deadlineStatus.toLowerCase()
                }
              >
                {item.deadlineStatus}
              </span>

              <h2>{item.name}</h2>

              <p>{item.provider}</p>

              <p>Education Level: {item.level}</p>

              <h3>
                ₹{item.amount.toLocaleString("en-IN")}
              </h3>

              <p>
                Deadline: {item.deadline}
              </p>

              <div
                className={
                  "dt-countdown " +
                  item.deadlineStatus.toLowerCase()
                }
              >
                {!Number.isFinite(item.days)
                  ? "Deadline unavailable"
                  : item.days < 0
                  ? "Deadline Passed"
                  : item.days === 0
                  ? "Last Date Today!"
                  : `${item.days} Days Remaining`}
              </div>

            </div>
          ))}

        </div>

        {filtered.length === 0 && (
          <p className="dt-empty">
            No scholarships found for this filter.
          </p>
        )}

      </div>
    </div>
  );
}
