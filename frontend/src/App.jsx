import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [emails, setEmails] = useState([]);
  const [analysis, setAnalysis] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState({});
  const [analysisTime, setAnalysisTime] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState("");
  const [translations, setTranslations] = useState({});
  const [language, setLanguage] = useState("English");
  const [darkMode, setDarkMode] = useState(false);

 const fetchEmails = () => {
  setRefreshing(true);

  axios
    .get("http://127.0.0.1:8000/emails")
    .then((response) => {
  setEmails(response.data);

  setRefreshMessage("✅ Emails Updated Successfully");

  setTimeout(() => {
    setRefreshMessage("");
  }, 3000);
})
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      setRefreshing(false);
    });
};

useEffect(() => {
  fetchEmails();
}, []);

  const handleSummarize = async (index, emailText) => {
    try {
      setLoading(index);
      const startTime = performance.now();
    
      const response = await axios.post(
        "http://127.0.0.1:8000/summarize",
        {
          email: emailText,
        }
      );

      setAnalysis((prev) => ({
        ...prev,
        [index]: response.data,
      }));
      setShowAnalysis((prev) => ({
  ...prev,
  [index]: true,
}));
      
      const endTime = performance.now();

setAnalysisTime((prev) => ({
  ...prev,
  [index]: ((endTime - startTime) / 1000).toFixed(2),
}));

      setLoading(null);
    } catch (error) {
      console.log(error);
      setLoading(null);
    }
  };
  const handleTranslate = async (index) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/translate",
      {
        text: `
Summary:
${analysis[index].summary}

Purpose:
${analysis[index].purpose}

Category:
${analysis[index].category}

Priority:
${analysis[index].priority}

Recommendation:
${analysis[index].recommendation}

Spam:
${analysis[index].spam}

Phishing:
${analysis[index].phishing}

Confidence:
${analysis[index].confidence}

Reason:
${analysis[index].reason}
        `,
        language: language,
      }
    );

    setTranslations((prev) => ({
      ...prev,
      [index]: response.data.translated_text,
    }));
  } catch (error) {
    console.log(error);
  }
};
const handleCopyAnalysis = (index) => {
  if (!analysis[index]) return;

  const text = `
📧 SmartMail AI Analysis

📝 Summary:
${analysis[index].summary}

🎯 Purpose:
${analysis[index].purpose}

📂 Category:
${analysis[index].category}

⭐ Priority:
${analysis[index].priority}

💡 Recommendation:
${analysis[index].recommendation}

🚫 Spam:
${analysis[index].spam}

🎣 Phishing:
${analysis[index].phishing}

📊 Confidence:
${analysis[index].confidence}

🧠 Reason:
${analysis[index].reason}
`;

  navigator.clipboard.writeText(text);

  alert("✅ Analysis copied to clipboard!");
};
// ==============================
// Dashboard Statistics
// ==============================

const analyzedEmails = Object.values(analysis);

const highPriority = analyzedEmails.filter(
  (email) => email.priority === "High"
).length;

const mediumPriority = analyzedEmails.filter(
  (email) => email.priority === "Medium"
).length;

const lowPriority = analyzedEmails.filter(
  (email) => email.priority === "Low"
).length;

const spamEmails = analyzedEmails.filter(
  (email) => email.spam === "Spam"
).length;

const phishingEmails = analyzedEmails.filter(
  (email) => email.phishing === "High Risk"
).length;

const safeEmails = analyzedEmails.filter(
  (email) =>
    email.spam !== "Spam" &&
    email.phishing === "Low Risk"
).length;
// ==============================
// Email Health Percentage
// ==============================

const emailHealth =
  analyzedEmails.length > 0
    ? Math.round((safeEmails / analyzedEmails.length) * 100)
    : 0;
    // ==============================
// Recent AI Activity
// ==============================

const recentActivity = Object.entries(analysis)
  .slice(-5)
  .reverse();
  
  const filteredEmails = emails.filter(
    (email) =>
      email.subject.toLowerCase().includes(search.toLowerCase()) ||
      email.sender.toLowerCase().includes(search.toLowerCase())
  );

  const getPriorityBadge = (priority) => {
    if (priority === "High") return "badge bg-danger";
    if (priority === "Medium") return "badge bg-warning text-dark";
    return "badge bg-success";
  };

  const getSpamBadge = (spam) => {
    if (spam === "Spam") return "badge bg-danger";
    return "badge bg-success";
  };

  const getPhishingBadge = (risk) => {
    if (risk === "High Risk") return "badge bg-danger";
    if (risk === "Medium Risk") return "badge bg-warning text-dark";
    return "badge bg-success";
  };

  return (
    <div
  className={`container-fluid py-4 ${
    darkMode ? "bg-dark text-light" : "bg-light text-dark"
  }`}
  style={{
    minHeight: "100vh",
    transition: "all 0.4s ease",
  }}
>

      {/* Header */}
{/* Header */}
<div className="text-center mb-4">

  <h1 className={darkMode ? "text-white" : "text-dark"}>
    📧 SmartMail AI
  </h1>

  <p className={darkMode ? "text-light" : "text-muted"}>
    &nbsp; &nbsp;Intelligent Email Understanding, Security & Accessibility Platform
  </p>

</div>

      {/* Dashboard */}

<div className="row g-3 mb-5">

  <div className="col-md-3">
    <div
  className={`card shadow text-center border-primary ${
    darkMode ? "bg-secondary text-white" : ""
  }`}
>
      <div className="card-body">
        <h5>📧 Total Emails</h5>
        <h2 className={darkMode ? "text-white" : "text-dark"}>
  {emails.length}
</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-success">
      <div className="card-body">
        <h5>🤖 AI Analyzed</h5>
        <h2>{Object.keys(analysis).length}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-danger">
      <div className="card-body">
        <h5>🔴 High Priority</h5>
        <h2>{highPriority}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-warning">
      <div className="card-body">
        <h5>🟡 Medium Priority</h5>
        <h2>{mediumPriority}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-success">
      <div className="card-body">
        <h5>🟢 Low Priority</h5>
        <h2>{lowPriority}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-danger">
      <div className="card-body">
        <h5>🚫 Spam Emails</h5>
        <h2>{spamEmails}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-warning">
      <div className="card-body">
        <h5>🎣 Phishing</h5>
        <h2>{phishingEmails}</h2>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card shadow text-center border-info">
      <div className="card-body">
        <h5>🛡️ Safe Emails</h5>
        <h2>{safeEmails}</h2>
      </div>
    </div>
  </div>

</div>
{/* Email Health Monitor */}

<div className="card shadow mb-4">

  <div className="card-body">

    <h4 className="mb-3">
      🛡️ Email Health Monitor
    </h4>

    <div className="progress" style={{ height: "30px" }}>

      <div
        className={`progress-bar ${
          emailHealth >= 80
            ? "bg-success"
            : emailHealth >= 50
            ? "bg-warning"
            : "bg-danger"
        }`}
        role="progressbar"
        style={{ width: `${emailHealth}%` }}
      >
        {emailHealth}%
      </div>

    </div>

    <p className="mt-3 mb-0">
      <strong>Safe Emails:</strong> {safeEmails} / {analyzedEmails.length}
    </p>

  </div>

</div>
{/* Recent AI Activity */}

<div className="card shadow mb-4">

  <div className="card-body">

    <h4 className="mb-3">
      📌 Recent AI Activity
    </h4>

    {recentActivity.length === 0 ? (

      <p className="text-muted">
        No emails analyzed yet.
      </p>

    ) : (

      <ul className="list-group">

        {recentActivity.map(([key, item]) => (

          <li
            key={key}
            className="list-group-item d-flex justify-content-between align-items-center"
          >

            ✔ {item.purpose}

            <span className="badge bg-success">
              Completed
            </span>

          </li>

        ))}

      </ul>

    )}

  </div>

</div>

      {/* Search */} 
      <input
        type="text"
        className="form-control mb-4"
        placeholder="🔍 Search by Subject or Sender..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="row mb-4 align-items-end">

  <div className="col-md-4">
    <label className="form-label">
      🌐 Select Language
    </label>

    <select
      className="form-select"
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
    >
      <option>English</option>
      <option>Telugu</option>
      <option>Hindi</option>
      <option>Tamil</option>
      <option>Kannada</option>
      <option>Marathi</option>
    </select>
  </div>

  <div className="col-md-2">
    <button
  className="btn btn-primary w-100"
  onClick={fetchEmails}
  disabled={refreshing}
>
  {refreshing ? "⏳ Refreshing..." : "🔄 Refresh"}
</button>
  </div>

</div>

      {/* Email Cards */}
      {filteredEmails.map((email, index) => (
        <div
          key={index}
          className="card shadow-lg mb-4"
        > 
          <div className="card-body">

            <h4>📧 {email.subject}</h4>

          <div className="mb-2">
  <strong>👤 From:</strong>{" "}
  <span>{email.sender}</span>
</div>

<div className="mb-3">
  <strong>📄 Snippet:</strong>{" "}
  <span>{email.snippet}</span>
</div>

            <div className="mt-3">

  <button
    className="btn btn-success me-2"
    onClick={() => handleSummarize(index, email.snippet)}
  >
    🤖 Analyze Email
  </button>

  {analysis[index] && (
  <>
    <button
      className="btn btn-primary me-2"
      onClick={() => handleTranslate(index)}
    >
      🌐 Translate
    </button>

    <button
      className="btn btn-secondary"
      onClick={() => handleCopyAnalysis(index)}
    >
      📋 Copy Analysis
    </button>
  </>
)}

</div>

            {loading === index && (
              <p className="mt-3 text-primary">
                🤖 AI is analyzing this email...
              </p>
            )}

            {analysis[index] && showAnalysis[index] && (
              <div
                className="mt-4 p-3 rounded"
                style={{
                  backgroundColor: "#f8f9fa",
                  borderLeft: "5px solid #198754",
                }}
              >
                <h4 className="mb-3">🤖 AI Email Analysis</h4>
                <div className="text-end mb-3">
  <button
    className="btn btn-outline-secondary btn-sm"
    onClick={() =>
      setShowAnalysis((prev) => ({
        ...prev,
        [index]: false,
      }))
    }
  >
    ⬅ Back to Email
  </button>
</div>

                <hr />

                <h5>📝 Summary</h5>

                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    fontFamily: "Arial",
                  }}
                >
                  {analysis[index].summary}
                </pre>

                <hr />

                <p>
                  <strong>🎯 Purpose:</strong>{" "}
                  {analysis[index].purpose}
                </p>

                <p>
                  <strong>📂 Category:</strong>{" "}
                  {analysis[index].category}
                </p>

                <p>
                  <strong>⭐ Priority:</strong>{" "}
                  <span className={getPriorityBadge(analysis[index].priority)}>
                    {analysis[index].priority}
                  </span>
                </p>

                <p>
                  <strong>💡 Recommendation:</strong>{" "}
                  {analysis[index].recommendation}
                </p>

                <hr />

                <hr />

<h5 className="mb-3">🛡️ Security Analysis</h5>

<table className="table table-bordered table-striped align-middle">
  <tbody>
    <tr>
      <th style={{ width: "30%" }}>🚫 Spam</th>
      <td>
        <span className={getSpamBadge(analysis[index].spam)}>
          {analysis[index].spam}
        </span>
      </td>
    </tr>

    <tr>
      <th>🎣 Phishing</th>
      <td>
        <span className={getPhishingBadge(analysis[index].phishing)}>
          {analysis[index].phishing}
        </span>
      </td>
    </tr>

    <tr>
      <th>📊 Confidence</th>
      <td>
        <span className="badge bg-info text-dark">
          {analysis[index].confidence}
        </span>
      </td>
    </tr>

    <tr>
      <th>🧠 AI Reason</th>
      <td>{analysis[index].reason}</td>
    </tr>
  </tbody>
</table>
{translations[index] && (
  <>
    <hr />

    <h5 className="mb-3">
      🌐 Translated Analysis ({language})
    </h5>

    <div
      className="p-3 rounded"
      style={{
        backgroundColor: "#eef7ff",
        borderLeft: "5px solid #0d6efd",
      }}
    >
      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "Arial",
          margin: 0,
        }}
      >
        {translations[index]}
      </pre>
    </div>
  </>
)}

              </div>
            )}

          </div>
        </div>
      ))}
      {/* ================= Wave Footer ================= */}

<footer className="mt-5">

  {/* Wave */}
  <div style={{ lineHeight: 0 }}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      style={{ display: "block" }}
    >
      <path
        fill="#0f172a"
        fillOpacity="1"
        d="M0,96L48,106.7C96,117,192,139,288,133.3C384,128,480,96,576,90.7C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
  </div>

  {/* Footer Content */}
  <div
    style={{
      background: "#0f172a",
      color: "#fff",
      padding: "40px 25px",
    }}
  >
    <div className="container">

      <div className="row text-center text-md-start">

        {/* Project */}
        <div className="col-md-4 mb-4">
          <h4 className="fw-bold">
            📧 SmartMail AI
          </h4>

          <p className="text-light mb-0">
            Intelligent Email Understanding
            <br />
            Security & Accessibility Platform
          </p>
        </div>

        {/* Developer */}
        <div className="col-md-4 mb-4">
          <h5 className="text-info">
            👩‍💻 Developed By
          </h5>

          <p className="mb-2">
            OTHURI SOWMYASREE
          </p>

          <p className="mb-0">
            🚀 Version 1.0
          </p>
        </div>

        {/* Technologies */}
        <div className="col-md-4 mb-4">
          <h5 className="text-info">
            ⚙ Built With
          </h5>

          <p className="mb-1">⚛ React</p>
          <p className="mb-1">⚡ FastAPI</p>
          <p className="mb-1">📧 Gmail API</p>
          <p className="mb-0">🤖 Gemini AI</p>
        </div>

      </div>

      <hr style={{ borderColor: "#334155" }} />

      <div className="text-center">
        <small className="text-secondary">
          © 2026 SmartMail AI | All Rights Reserved
        </small>
      </div>

    </div>
  </div>

</footer>
    </div>
  );
}

export default App;
