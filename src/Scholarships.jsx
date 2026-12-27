import { useState } from "react";
import { useNavigate } from "react-router-dom";
import scholarshipData from "./scholarshipData.js";
import "./Scholarships.css";

export default function Scholarships() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [marks, setMarks] = useState("");
  const [income, setIncome] = useState("");

  const filtered = scholarshipData.filter((item) => {
    const matchesSearch = (
      item.name + " " + item.provider
    ).toLowerCase().includes(search.toLowerCase());

    const matchesLevel =
      level === "All" || item.level === level;

    return matchesSearch && matchesLevel;
  });

  function getMatch(item) {
    if (
      level === "All" ||
      marks === "" ||
      income === "" ||
      Number(marks) < 0 ||
      Number(marks) > 100 ||
      Number(income) < 0
    ) {
      return null;
    }

    let score = 0;

    if (item.level === level) score += 40;
    if (Number(marks) >= item.minMarks) score += 30;
    if (Number(income) <= item.maxIncome) score += 30;

    return score;
  }

  return (
    <div className="sch-page">
      <div className="sch-container">

        <button
          className="sch-back"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>Smart Scholarship Matching</h1>

        <p className="sch-subtitle">
          Discover scholarships based on your
          education and academic profile.
        </p>

        <div className="sch-notice">
         Explore collected scholarship opportunities. Verify eligibility, deadlines and application details on official websites. Use sample student information for this demo.
        </div>

        <div className="sch-filters">

          <input
            placeholder="Search scholarships..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option>All</option>
            <option>School</option>
            <option>Undergraduate</option>
            <option>Postgraduate</option>
          </select>

          <input
            type="number"
            min="0"
            max="100"
            placeholder="Academic percentage"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />

          <input
            type="number"
            min="0"
            placeholder="Annual family income (₹)"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />

        </div>

        <p className="sch-count">
          {filtered.length} scholarships found
        </p>

        <div className="sch-grid">

          {filtered.map((item) => {
            const match = getMatch(item);

            return (
              <div className="sch-card" key={item.id}>

                <span className="sch-tag">
                  {item.level}
                </span>

                <h2>{item.name}</h2>

                <p>{item.provider}</p>

                <h3>
                  {typeof item.amount === "number" ? `₹${item.amount.toLocaleString("en-IN")}` : item.amount}
                </h3>

                <p>{item.description}</p>

                <p>Minimum Marks: {typeof item.minMarks === "number" ? `${item.minMarks}%` : item.minMarks}</p>

                <p>
                 Maximum Income: {typeof item.maxIncome === "number" ? `₹${item.maxIncome.toLocaleString("en-IN")}` : item.maxIncome}
                </p>

                <p>Deadline: {item.deadline}</p>

                {match !== null && (
                  <div className="sch-match">
                    <strong>{match}% Demo Match</strong>

                    <div className="sch-progress">
                      <div
                        style={{ width: `${match}%` }}
                      />
                    </div>
                  </div>
                )}

               <button
  className="sch-apply"
  disabled={!/^https?:\/\//i.test(item.link?.trim() || '')}
  onClick={() =>
    window.open(item.link.trim(), '_blank', 'noopener,noreferrer')
  }
  style={{
    background: '#4338ca',
    color: '#ffffff',
    cursor: 'pointer'
  }}
>
  {/^https?:\/\//i.test(item.link?.trim() || '')
    ? 'Apply Now'
    : 'Link Not Available'}
</button>

              </div>
            );
          })}

        </div>

        {filtered.length === 0 && (
          <p>No matching scholarships found.</p>
        )}

      </div>
    </div>
  );
}