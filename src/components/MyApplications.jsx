import { useEffect, useState } from "react";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const loadData = () => {
      const stored =
        JSON.parse(localStorage.getItem("applications")) || [];

      const username = localStorage.getItem("username");

      const userApps = stored.filter(
        (app) => app.name === username
      );

      setApplications(userApps);
    };

    loadData();

    // 🔥 auto update
    const interval = setInterval(loadData, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="form-container">
      <h2>My Applications</h2>

      {applications.map((app, i) => (
        <div key={i} className="job-card">
          <strong>{app.jobTitle}</strong>
          <p>{app.company}</p>

          <p>
            Status:{" "}
            <span
              style={{
                color:
                  app.status === "Accepted"
                    ? "green"
                    : app.status === "Rejected"
                    ? "red"
                    : "orange",
                fontWeight: "bold"
              }}
            >
              {app.status}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default MyApplications;