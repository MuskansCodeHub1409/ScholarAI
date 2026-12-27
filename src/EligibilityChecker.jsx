
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EligibilityChecker.css';

import scholarships from './scholarshipData';

export default function EligibilityChecker() {
  const navigate = useNavigate();

  const [level, setLevel] = useState('');
  const [marks, setMarks] = useState('');
  const [income, setIncome] = useState('');
  const [results, setResults] = useState(null);

  const checkEligibility = (event) => {
    event.preventDefault();

    const evaluated = scholarships
      .filter((scholarship) => scholarship.level === level)
      .map((scholarship) => {
        const reasons = [];

       if (typeof scholarship.minMarks !== 'number' ||
    !Number.isFinite(scholarship.minMarks)) {
  reasons.push(`Verify marks criteria: ${scholarship.minMarks}`);
} else if (Number(marks) < scholarship.minMarks) {
  reasons.push(`Minimum marks required: ${scholarship.minMarks}%`);
}

if (typeof scholarship.maxIncome !== 'number' ||
    !Number.isFinite(scholarship.maxIncome)) {
  reasons.push(`Verify income criteria: ${scholarship.maxIncome}`);
} else if (Number(income) > scholarship.maxIncome) {
  reasons.push(`Maximum family income: ₹${scholarship.maxIncome.toLocaleString('en-IN')}`);
}

        return {
          ...scholarship,
          eligible: reasons.length === 0,
          reasons
        };
      });

    setResults(evaluated);
  };

  const resetForm = () => {
    setLevel('');
    setMarks('');
    setIncome('');
    setResults(null);
  };

  const eligibleCount = results
    ? results.filter((item) => item.eligible).length
    : 0;

  return (
    <div className="ec-page">
      <div className="ec-container">

        <button
          className="ec-back"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>

        <h1>Scholarship Eligibility Checker</h1>

        <p className="ec-subtitle">
          Discover scholarships that match your academic
          qualifications and financial background.
        </p>

        <div className="ec-notice">
          Demo mode: Eligibility is based on fictional
          scholarship criteria. Final eligibility must be
          verified with official scholarship providers.
        </div>

        <form
          className="ec-form"
          onSubmit={checkEligibility}
        >
          <h2>Enter Your Details</h2>

          <label htmlFor="education">
            Education Level
          </label>

          <select
            id="education"
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              setResults(null);
            }}
            required
          >
            <option value="">Select Education Level</option>
            <option value="School">School</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
          </select>

          <label htmlFor="marks">
            Academic Percentage
          </label>

          <input
            id="marks"
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="Enter your percentage"
            value={marks}
            onChange={(e) => {
              setMarks(e.target.value);
              setResults(null);
            }}
            required
          />

          <label htmlFor="income">
            Annual Family Income (INR)
          </label>

          <input
            id="income"
            type="number"
            min="0"
            step="1"
            placeholder="Enter annual family income"
            value={income}
            onChange={(e) => {
              setIncome(e.target.value);
              setResults(null);
            }}
            required
          />

          <div className="ec-actions">
            <button type="submit" className="ec-submit">
              Check Eligibility
            </button>

            <button
              type="button"
              className="ec-reset"
              onClick={resetForm}
            >
              Reset
            </button>
          </div>
        </form>

        {results && (
          <section className="ec-results">
            <h2>Eligibility Results</h2>

            <div className="ec-stats">
              <div>
                <strong>{results.length}</strong>
                <span>Scholarships Checked</span>
              </div>

              <div>
                <strong>{eligibleCount}</strong>
                <span>Preliminary Match</span>
              </div>

              <div>
                <strong>
                  {results.length - eligibleCount}
                </strong>
                <span>Review Required</span>
              </div>
            </div>

            <div className="ec-grid">
              {results.map((scholarship) => (
                <article
                  className="ec-card"
                  key={scholarship.name}
                >
                  <span
                    className={
                      scholarship.eligible
                        ? 'ec-eligible'
                        : 'ec-ineligible'
                    }
                  >
                    {scholarship.eligible
                      ? 'Priliminary Match'
                      : 'Review Required'}
                  </span>

                  <h3>{scholarship.name}</h3>

                  <h2 className="ec-amount">
                   {typeof scholarship.amount === 'number' ? `₹${scholarship.amount.toLocaleString('en-IN')}` : (scholarship.amount ?? 'Check official website')}
                  </h2>

                  <p>
                    Minimum Marks: {typeof scholarship.minMarks === 'number' ? `${scholarship.minMarks}%` : (scholarship.minMarks ?? 'Check official criteria')}
                  </p>

                  <p>
                   Income Limit: {typeof scholarship.maxIncome === 'number' ? `₹${scholarship.maxIncome.toLocaleString('en-IN')}` : (scholarship.maxIncome ?? 'Check official criteria')}
                  </p>

                  {scholarship.eligible ? (
                    <p className="ec-success">
                      Preliminary match. Verify all eligibility criteria on the official website.
                    </p>
                  ) : (
                    <ul>
                      {scholarship.reasons.map((reason) => (
                        <li key={reason}>{reason}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>

            <button
              className="ec-submit"
              onClick={() => navigate('/scholarships')}
            >
              Explore Scholarships →
            </button>
          </section>
        )}

      </div>
    </div>
  );
}
