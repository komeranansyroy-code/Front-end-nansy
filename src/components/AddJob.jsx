import { useState } from "react";

function AddJob({ updateJobs, jobs }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newJob = {
      title,
      company,
      approved: false
    };

    const updatedJobs = [...jobs, newJob];
    updateJobs(updatedJobs);

    setTitle("");
    setCompany("");
  };

  return (
  <form onSubmit={handleSubmit} className="form-box">
    <h3>Add Job</h3>

    <input
      type="text"
      placeholder="Job Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />

    <input
      type="text"
      placeholder="Company"
      value={company}
      onChange={(e) => setCompany(e.target.value)}
      required
    />

    <button type="submit">Add Job</button>
  </form>
);
}

export default AddJob;