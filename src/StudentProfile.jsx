import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentProfile.css";

export default function StudentProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: "",
    educationLevel: "",
    course: "",
    state: "",
    category: "",
    income: "",
    marks: "",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className="sp-page">
      <div className="sp-card">

        <button
          className="sp-back"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h1>Student Profile</h1>

        <p className="sp-subtitle">
          Complete your profile to discover
          scholarships that match your eligibility.
        </p>

        <p className="sp-notice">
          Demo mode: Use fictional information only.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="sp-grid">

            <label>
              Full Name
              <input
                name="fullName"
                placeholder="Enter your name"
                value={profile.fullName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Education Level
              <select
                name="educationLevel"
                value={profile.educationLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select level</option>
                <option>School</option>
                <option>Undergraduate</option>
                <option>Postgraduate</option>
              </select>
            </label>

            <label>
              Class / Course
              <input
                name="course"
                placeholder="e.g. Class 12 or B.Tech"
                value={profile.course}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              State
              <input
                name="state"
                placeholder="Enter your state"
                value={profile.state}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Category (Optional)
              <select
                name="category"
                value={profile.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option>General</option>
                <option>OBC</option>
                <option>SC</option>
                <option>ST</option>
                <option>EWS</option>
                <option>Prefer not to say</option>
              </select>
            </label>

            <label>
              Annual Family Income (Optional)
              <select
                name="income"
                value={profile.income}
                onChange={handleChange}
              >
                <option value="">Select income range</option>
                <option>Below ₹1 Lakh</option>
                <option>₹1 - ₹2.5 Lakh</option>
                <option>₹2.5 - ₹5 Lakh</option>
                <option>₹5 - ₹8 Lakh</option>
                <option>Above ₹8 Lakh</option>
              </select>
            </label>

            <label>
              Academic Percentage
              <input
                type="number"
                name="marks"
                min="0"
                max="100"
                step="0.01"
                placeholder="Enter percentage"
                value={profile.marks}
                onChange={handleChange}
                required
              />
            </label>

          </div>

          <button type="submit" className="sp-save">
            Save Profile
          </button>

          {saved && (
            <p className="sp-success" role="status">
              ✓ Demo profile validated successfully.
              Database saving is not connected yet.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}