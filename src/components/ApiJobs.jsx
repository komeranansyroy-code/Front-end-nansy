import { useState, useEffect } from "react";
import AddJob from "./AddJob";

function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [apiJobs, setApiJobs] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];

    setJobs(storedJobs);
    setApplications(storedApplications);

    // 🔥 API JOBS (20+)
    const apiJobList = [
      { id: 101, title: "Frontend Developer", company: "Google", image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", access: false },
      { id: 102, title: "Backend Developer", company: "Amazon", image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg", access: false },
      { id: 103, title: "Full Stack Developer", company: "Microsoft", image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", access: false },
      { id: 104, title: "React Developer", company: "Infosys", image: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg", access: false },
      { id: 105, title: "Software Engineer", company: "TCS", image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Tata_Consultancy_Services_Logo.svg", access: false },
      { id: 106, title: "UI Designer", company: "Adobe", image: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png", access: false },
      { id: 107, title: "Data Analyst", company: "IBM", image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", access: false },
      { id: 108, title: "DevOps Engineer", company: "Oracle", image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg", access: false },
      { id: 109, title: "Java Developer", company: "Wipro", image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Wipro_Primary_Logo_Color_RGB.svg", access: false },
      { id: 110, title: "Python Developer", company: "Accenture", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg", access: false },
      { id: 111, title: "Cloud Engineer", company: "Capgemini", image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Capgemini_201x_logo.svg", access: false },
      { id: 112, title: "QA Tester", company: "HCL", image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/HCL_Technologies_logo.svg", access: false },
      { id: 113, title: "Angular Developer", company: "Cognizant", image: "https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg", access: false },
      { id: 114, title: "ML Engineer", company: "Meta", image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png", access: false },
      { id: 115, title: "AI Engineer", company: "OpenAI", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg", access: false },
      { id: 116, title: "Cyber Security", company: "Cisco", image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg", access: false },
      { id: 117, title: "iOS Developer", company: "Apple", image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg", access: false },
      { id: 118, title: "Android Developer", company: "Samsung", image: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg", access: false },
      { id: 119, title: "Game Developer", company: "Ubisoft", image: "https://upload.wikimedia.org/wikipedia/commons/7/78/Ubisoft_logo.svg", access: false },
      { id: 120, title: "Blockchain Dev", company: "Binance", image: "https://upload.wikimedia.org/wikipedia/commons/1/12/Binance_logo.svg", access: false }
    ];

    setApiJobs(apiJobList);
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

  // 🔥 API FUNCTIONS
  const toggleApiAccess = (id) => {
    const updated = apiJobs.map(job =>
      job.id === id ? { ...job, access: !job.access } : job
    );

    setApiJobs(updated);

    const approved = updated.filter(job => job.access);
    localStorage.setItem("apiApprovedJobs", JSON.stringify(approved));
  };

  const deleteApiJob = (id) => {
    const updated = apiJobs.filter(job => job.id !== id);
    setApiJobs(updated);

    const approved = updated.filter(job => job.access);
    localStorage.setItem("apiApprovedJobs", JSON.stringify(approved));
  };

  const viewApiJob = (job) => {
    alert(`Job: ${job.title}\nCompany: ${job.company}`);
  };

  const updateApplicationStatus = (index, status) => {
    const updatedApplications = [...applications];
    updatedApplications[index].status = status;

    setApplications(updatedApplications);
    localStorage.setItem("applications", JSON.stringify(updatedApplications));
  };

  return (
    <div className="admin-container">
      

      <div className="admin-layout">

        {/* LEFT */}
        <div className="admin-left">
          

          
          {jobs.map((job, index) => (
            <div key={index} className="job-card">
              <strong>{job.title}</strong>
              <p>Company: {job.company}</p>
              <p>Status: {job.approved ? "Approved" : "Not Approved"}</p>

              <button onClick={() => toggleApproval(index)}>
                {job.approved ? "Remove Access" : "Give Access"}
              </button>

              <button onClick={() => deleteJob(index)}>Delete</button>
            </div>
          ))}
        </div>

        {/* RIGHT */}
       <div className="admin-right">

  <h2 className="jobs-heading">All Jobs</h2>

  {/* 🔥 GRID CONTAINER */}
  <div className="jobs-grid">
    {apiJobs.map((job) => (
      <div key={job.id} className="job-card">
        <img src={job.image} alt="" />
        <strong>{job.title}</strong>
        <p>Company: {job.company}</p>
        <p>Status: {job.access ? "Approved" : "Not Approved"}</p>

        <button onClick={() => toggleApiAccess(job.id)}>
          {job.access ? "Remove Access" : "Give Access"}
        </button>

        <button onClick={() => deleteApiJob(job.id)}>Delete</button>

        <button onClick={() => viewApiJob(job)}>View</button>
      </div>
    ))}
  </div>

</div>
      </div>
    </div>
  );
}

export default AdminDashboard;