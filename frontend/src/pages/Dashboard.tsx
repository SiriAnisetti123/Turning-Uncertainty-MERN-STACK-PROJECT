import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

const navigate = useNavigate();
const username = sessionStorage.getItem("username");

return (

<div className="dashboard-page">

<div className="dashboard-container">

<h1 className="dashboard-title">
Welcome {username ? username : "Student"} 👋
</h1>

<p className="dashboard-subtitle">
Your personalized career control panel
</p>

<div className="dashboard-grid">

<div
className="dashboard-card"
onClick={() => navigate("/college")}
>
<div className="card-icon">🎓</div>
<h2 className="card-title">Colleges</h2>
<p className="card-desc">
Explore colleges based on your performance
</p>
</div>

<div
className="dashboard-card"
onClick={() => navigate("/scholarship")}
>
<div className="card-icon">💰</div>
<h2 className="card-title">Scholarships</h2>
<p className="card-desc">
Find financial support opportunities
</p>
</div>

<div
className="dashboard-card"
onClick={() => navigate("/roadmap")}
>
<div className="card-icon">🛤</div>
<h2 className="card-title">Career Paths</h2>
<p className="card-desc">
Discover future career possibilities
</p>
</div>

<div
className="dashboard-card"
onClick={() => navigate("/quiz-history")}
>
<div className="card-icon">📊</div>
<h2 className="card-title">Quiz History</h2>
<p className="card-desc">
View all your quiz attempts
</p>
</div>

<div
className="dashboard-card"
onClick={() => navigate("/finalreport")}
>
<div className="card-icon">📄</div>
<h2 className="card-title">Download Report</h2>
<p className="card-desc">
Get your full career summary
</p>
</div>

</div>

</div>

</div>

);

}

export default Dashboard;