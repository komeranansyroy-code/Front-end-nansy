import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const approvedLocalJobs = storedJobs.filter(job => job.approved);

    const apiJobs = JSON.parse(localStorage.getItem("apiApprovedJobs")) || [];

    setJobs([...approvedLocalJobs, ...apiJobs]);
  }, []);

  const handleApply = (index) => {
    navigate(`/apply/${index}`);
  };

  return (
   <div className="jobs-container">
      <h2>Available Jobs</h2>

      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        jobs.map((job, index) => (
          <div key={index} className="job-card">
            <strong>{job.title}</strong>
            <p>Company: {job.company}</p>

            {job.image && <img src={job.image} alt="" width="80" />}

            {/* 🔥 APPLY BUTTON */}
            <button onClick={() => handleApply(index)}>
              Apply
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;