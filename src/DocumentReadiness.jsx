import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DocumentReadiness.css";

const documents = [
  "Academic Marksheet",
  "Identity Proof",
  "Income Certificate",
  "Admission Proof",
  "Passport Size Photograph",
  "Bank Account Proof",
  "Scholarship Application Form"
];

export default function DocumentReadiness() {
  const navigate = useNavigate();
  const [checked, setChecked] = useState([]);

  const toggleDocument = (doc) => {
    setChecked((prev) =>
      prev.includes(doc)
        ? prev.filter((item) => item !== doc)
        : [...prev, doc]
    );
  };

  const total = documents.length;
  const available = checked.length;
  const missing = documents.filter(
    (doc) => !checked.includes(doc)
  );

  const score = Math.round(
    (available / total) * 100
  );

  return (
    <div className="dr-page">
      <div className="dr-container">

        <button
          className="dr-back"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>AI Document Readiness Checker</h1>

        <p>
          Prepare your documents before applying
          for scholarships.
        </p>

        <div className="dr-notice">
          Demo mode: Checklist-based assessment.
          No actual documents are uploaded or verified.
        </div>

        <div className="dr-summary">

          <div className="dr-stat">
            <h2>{total}</h2>
            <p>Total Documents</p>
          </div>

          <div className="dr-stat">
            <h2>{available}</h2>
            <p>Available Documents</p>
          </div>

          <div className="dr-stat">
            <h2>{missing.length}</h2>
            <p>Missing Documents</p>
          </div>

        </div>

        <div className="dr-score">
          <h2>Document Readiness Score</h2>

          <h1>{score}%</h1>

          <div className="dr-progress">
            <div
              className="dr-progress-fill"
              style={{ width: `${score}%` }}
            />
          </div>

          <p>
            {score === 100
              ? "Sample checklist complete!"
              : score >= 70
              ? "Almost ready!"
              : "More documents are required."}
          </p>
        </div>

        <div className="dr-checklist">
          <h2>Required Documents Checklist</h2>

          <p>Select the documents you have ready.</p>

          {documents.map((doc) => (
            <label className="dr-item" key={doc}>
              <input
                type="checkbox"
                checked={checked.includes(doc)}
                onChange={() => toggleDocument(doc)}
              />

              <span>{doc}</span>

              <span className="dr-status">
                {checked.includes(doc)
                  ? "Available"
                  : "Missing"}
              </span>
            </label>
          ))}
        </div>

        <div className="dr-suggestions">
          <h2>Smart Recommendations</h2>

          {missing.length === 0 ? (
            <p>
              All sample documents are marked ready.
              Check the official scholarship requirements
              before applying.
            </p>
          ) : (
            <>
              <p>Prepare the following documents:</p>

              <ul>
                {missing.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <button
          className="dr-reset"
          onClick={() => setChecked([])}
        >
          Reset Checklist
        </button>

      </div>
    </div>
  );
}