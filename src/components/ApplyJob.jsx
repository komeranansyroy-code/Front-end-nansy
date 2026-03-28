import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function ApplyJob() {
  const { index } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const approvedLocalJobs = storedJobs.filter(job => job.approved);

    const apiJobs = JSON.parse(localStorage.getItem("apiApprovedJobs")) || [];

    const allJobs = [...approvedLocalJobs, ...apiJobs];

    setJob(allJobs[index]);
  }, [index]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const applications =
      JSON.parse(localStorage.getItem("applications")) || [];

    const newApplication = {
      jobTitle: job.title,
      company: job.company,
      name,
      email,
      phone,
      status: "Pending"
    };

    localStorage.setItem(
      "applications",
      JSON.stringify([...applications, newApplication])
    );

    alert("Application Submitted Successfully!");

    navigate("/jobs");
  };

  if (!job) return <p>Job not found</p>;

  return (
    <div className="form-container">
      <h2>Apply for {job.title}</h2>
      <p>Company: {job.company}</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <br />

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default ApplyJob;