import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import UserLogin from "./components/UserLogin";
import UserSignup from "./components/UserSignup";
import AdminLogin from "./components/AdminLogin";
import Jobs from "./components/Jobs";
import AdminDashboard from "./components/AdminDashBoard";
import ApplyJob from "./components/ApplyJob";
import MyApplications from "./components/MyApplications";
import ApiJobs from "./components/ApiJobs";
function App() {
  return (
    <>
      <Header />
 <div className="main-content"></div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/apply/:index" element={<ApplyJob />} />
        <Route path="/profile" element={
  <div style={{marginTop:"120px", textAlign:"center"}}>
    <h2>Profile Page</h2>
  </div>
} />

<Route path="/settings" element={
  <div style={{marginTop:"120px", textAlign:"center"}}>
    <h2>Settings Page</h2>
  </div>
} />

<Route path="/my-applications" element={<MyApplications />} />
<Route path="/api-jobs" element={<ApiJobs />} />
      </Routes>
    </>
  );
}

export default App;