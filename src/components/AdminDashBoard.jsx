import { useState, useEffect } from "react";
import AddJob from "./AddJob";
import ApiJobs from "./ApiJobs";

function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];

    setJobs(storedJobs);
    setApplications(storedApplications);
  }, []);

  const updateJobs = (updatedJobs) => {
    setJobs(updatedJobs);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
  };


  const toggleApproval = (index) => {
    const updatedJobs = [...jobs];
    updatedJobs[index].approved = !updatedJobs[index].approved;
    updateJobs(updatedJobs);
  };

  const deleteJob = (index) => {
    const updatedJobs = jobs.filter((_, i) => i !== index);
    updateJobs(updatedJobs);
  };


  const updateApplicationStatus = (index, status) => {
    const updatedApplications = [...applications];
    updatedApplications[index].status = status;

    setApplications(updatedApplications);
    localStorage.setItem(
      "applications",
      JSON.stringify(updatedApplications)
    );
  };
return (
  <div className="admin-container">

    <h2 className="admin-heading">Admin Dashboard</h2>

    <div className="admin-layout">

      {/* LEFT SIDE */}
      <div className="admin-left">
        <AddJob updateJobs={updateJobs} jobs={jobs} />

       
<ApiJobs />
        {jobs.length === 0 ? (
          <p>No jobs added yet.</p>
        ) : (
          jobs.map((job, index) => (
            <div key={index} className="job-card">
              <strong>{job.title}</strong>
              <p>Company: {job.company}</p>
              <p>
                Status: {job.approved ? "Approved" : "Not Approved"}
              </p>

              <button onClick={() => toggleApproval(index)}>
                {job.approved ? "Remove Access" : "Give Access"}
              </button>

              <button onClick={() => deleteJob(index)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="admin-right">
        <h3>User Applications</h3>

        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          applications.map((app, index) => (
            <div key={index} className="job-card">
              <strong>{app.jobTitle}</strong>
              <p>Company: {app.company}</p>
              <p>Name: {app.name}</p>
              <p>Email: {app.email}</p>
              <p>Phone: {app.phone}</p>
              <p>Status: {app.status ? app.status : "Pending"}</p>

              <button onClick={() => updateApplicationStatus(index, "Accepted")}>
                Accept
              </button>

              <button onClick={() => updateApplicationStatus(index, "Rejected")}>
                Reject
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  </div>
);
}

export default AdminDashboard;