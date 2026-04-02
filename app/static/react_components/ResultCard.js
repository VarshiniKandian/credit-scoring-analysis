function ShimmerTable() {
  return (
    <div className="card shadow-lg border-0 mt-4 fade-in result-shell">
      <div className="card-header result-header text-white text-center fs-5 fw-bold rounded-top">
        <i className="fa-solid fa-magnifying-glass-chart"></i> Preparing Credit Assessment...
      </div>
      <div className="card-body p-4">
        <div className="row g-3 mb-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="result-stat shimmer-block"></div>
            </div>
          ))}
        </div>
        <div className="shimmer-table"></div>
      </div>
    </div>
  );
}

function ErrorCard({ message }) {
  return (
    <div className="alert alert-danger mt-4 shadow-sm fade-in" role="alert">
      <strong>Prediction failed:</strong> {message}
    </div>
  );
}

function SummaryCards({ results }) {
  const total = results.length;
  const approved = results.filter((r) => r.application_status === "Approved").length;
  const rejected = total - approved;
  const avgScore = total
    ? Math.round(results.reduce((acc, r) => acc + Number(r.credit_score || 0), 0) / total)
    : 0;

  return (
    <div className="row g-3 mt-2">
      <div className="col-md-3">
        <div className="card shadow-sm border-0 stat-card">
          <div className="card-body py-3">
            <div className="text-muted small">Applicants</div>
            <div className="fs-4 fw-bold">{total}</div>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card shadow-sm border-0 stat-card">
          <div className="card-body py-3">
            <div className="text-muted small">Approved</div>
            <div className="fs-4 fw-bold text-success">{approved}</div>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card shadow-sm border-0 stat-card">
          <div className="card-body py-3">
            <div className="text-muted small">Rejected</div>
            <div className="fs-4 fw-bold text-danger">{rejected}</div>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card shadow-sm border-0 stat-card">
          <div className="card-body py-3">
            <div className="text-muted small">Average Score</div>
            <div className="fs-4 fw-bold">{avgScore}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function toCsvValue(v) {
  const s = String(v ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

function downloadResultsCsv(results) {
  const headers = [
    "index",
    "applicant_id",
    "age",
    "limit_balance",
    "recent_repayment_status",
    "credit_score",
    "credit_category",
    "application_status",
    "reason",
  ];

  const rows = results.map((r) => [
    r.index,
    r.applicant_id,
    r.age,
    r.limit_balance,
    r.recent_repayment_status,
    r.credit_score,
    r.credit_category,
    r.application_status,
    r.reason,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map(toCsvValue).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "credit_prediction_report.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function ResultDetailCard({ result }) {
  const details = [
    ["Applicant ID", result.applicant_id ?? result.index],
    ["Age", result.age ?? "-"],
    ["Limit Balance", result.limit_balance ?? "-"],
    ["Recent Repayment Status", result.recent_repayment_status || "-"],
    ["Credit Score", result.credit_score ?? "-"],
    ["Credit Category", result.credit_category || "-"],
    ["Status", result.application_status || "-"],
    ["Reason", result.reason || "No reason available"],
  ];

  return (
    <div className="card shadow-lg border-0 mt-4 fade-in result-shell">
      <div className="card-header result-header text-white d-flex justify-content-between align-items-center rounded-top">
        <span className="fw-bold"><i className="fa-solid fa-id-card"></i> Applicant Credit Score</span>
        <button className="btn btn-sm btn-light" onClick={() => downloadResultsCsv([result])}>
          <i className="fa-solid fa-download"></i> Download
        </button>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "35%" }}>Field</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {details.map(([label, value]) => (
                <tr key={label}>
                  <td className="fw-semibold">{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ResultTable({ results, page, pageSize, setPage }) {
  const totalPages = Math.ceil(results.length / pageSize);
  const start = (page - 1) * pageSize;
  const pageRows = results.slice(start, start + pageSize);
  const animateRows = results.length <= 300;

  return (
    <div className="card shadow-lg border-0 mt-4 fade-in result-shell">
      <div className="card-header result-header text-white d-flex justify-content-between align-items-center fs-6 fw-bold rounded-top">
        <span><i className="fa-solid fa-table-list"></i> Applicant Credit Score Summary</span>
        <button className="btn btn-sm btn-light" onClick={() => downloadResultsCsv(results)}>
          <i className="fa-solid fa-download"></i> Download CSV
        </button>
      </div>

      <div className="d-flex justify-content-between align-items-center px-3 py-2 bg-light border-bottom small flex-wrap gap-2">
        <span>Showing {start + 1} - {Math.min(start + pageSize, results.length)} of {results.length}</span>
        <div>
          <button
            className="btn btn-sm btn-outline-secondary me-2"
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="me-2">Page {page} / {totalPages}</span>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle mb-0">
            <thead className="table-dark text-center">
              <tr>
                <th style={{ width: "6%" }}>S.No</th>
                <th style={{ width: "10%" }}>Applicant ID</th>
                <th style={{ width: "8%" }}>Age</th>
                <th style={{ width: "12%" }}>Limit Balance</th>
                <th style={{ width: "16%" }}>Recent Repayment Status</th>
                <th style={{ width: "10%" }}>Credit Score</th>
                <th style={{ width: "12%" }}>Credit Category</th>
                <th style={{ width: "10%" }}>Status</th>
                <th style={{ width: "16%" }}>Reason</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((res, index) => (
                <tr
                  key={`${res.index}-${index}`}
                  className={animateRows ? "slide-in-row" : ""}
                  style={animateRows ? { animationDelay: `${index * 0.04}s` } : {}}
                >
                  <td className="text-center fw-bold">{res.index}</td>
                  <td className="text-center fw-semibold">{res.applicant_id ?? res.index}</td>
                  <td className="text-center">{res.age ?? "-"}</td>
                  <td className="text-center fw-semibold">{res.limit_balance ?? "-"}</td>
                  <td className="text-center">{res.recent_repayment_status || "-"}</td>
                  <td className="text-center fw-bold">{res.credit_score ?? "-"}</td>
                  <td className="text-center">
                    <span className="badge rounded-pill category-pill">{res.credit_category || "-"}</span>
                  </td>
                  <td className={`text-center fw-bold ${res.application_status === "Approved" ? "text-success" : "text-danger"}`}>
                    {res.application_status || "-"}
                  </td>
                  <td>
                    <div style={{ maxHeight: "88px", overflowY: "auto", fontSize: "0.86rem" }}>
                      {res.reason || "No reason available"}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card-footer text-muted small">
        Category and approval status are derived from the predicted score and model decision.
      </div>
    </div>
  );
}

function Results() {
  const [results, setResults] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [showTable, setShowTable] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [page, setPage] = React.useState(1);
  const pageSize = 100;

  React.useEffect(() => {
    const form = document.getElementById("uploadForm");

    const handleSubmit = async (e) => {
      e.preventDefault();
      const fileInput = document.getElementById("testFile");
      const file = fileInput.files[0];

      if (!file) {
        alert("Please select a file first.");
        return;
      }

      const formData = new FormData();
      formData.append("test_file", file);

      setLoading(true);
      setShowTable(true);
      setErrorMessage("");
      setResults([]);
      setPage(1);

      try {
        const res = await fetch("/user/predict", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (!res.ok || data.error) {
          setErrorMessage(data.error || "Unknown error while predicting.");
          setShowTable(false);
        } else {
          setResults(data.predictions || []);
        }
      } catch (err) {
        console.error("Error:", err);
        setErrorMessage("Request failed. Please try again.");
        setShowTable(false);
      }

      setLoading(false);
    };

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  return (
    <div className="fade-in">
      {loading && <ShimmerTable />}
      {!loading && errorMessage && <ErrorCard message={errorMessage} />}
      {!loading && showTable && results.length > 0 && (
        <>
          <SummaryCards results={results} />
          {results.length === 1 ? (
            <ResultDetailCard result={results[0]} />
          ) : (
            <ResultTable results={results} page={page} pageSize={pageSize} setPage={setPage} />
          )}
        </>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("results-root"));
root.render(<Results />);

const style = document.createElement("style");
style.innerHTML = `
  .fade-in {
    animation: fadeIn 0.6s ease-in-out;
  }
  .result-shell {
    overflow: hidden;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.95);
  }
  .result-header {
    background: linear-gradient(100deg, #0e7490, #1d4ed8, #0f172a);
    padding: 14px 18px;
    text-shadow: 1px 1px 6px rgba(0,0,0,0.35);
  }
  .stat-card {
    background: linear-gradient(180deg, rgba(255,255,255,0.95), rgba(241,245,249,0.92));
    border-radius: 18px;
  }
  .category-pill {
    background: #e0f2fe;
    color: #075985;
    padding: 8px 12px;
  }
  .shimmer {
    background: linear-gradient(100deg, #f6f7f8 20%, #edeef1 50%, #f6f7f8 80%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 5px;
  }
  .shimmer-block {
    height: 88px;
    border-radius: 18px;
    background: linear-gradient(100deg, #f6f7f8 20%, #edeef1 50%, #f6f7f8 80%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  .shimmer-table {
    height: 240px;
    border-radius: 18px;
    background: linear-gradient(100deg, #f6f7f8 20%, #edeef1 50%, #f6f7f8 80%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  .slide-in-row {
    opacity: 0;
    transform: translateY(12px);
    animation: slideInRow 0.35s ease-out forwards;
  }
  @keyframes slideInRow {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
