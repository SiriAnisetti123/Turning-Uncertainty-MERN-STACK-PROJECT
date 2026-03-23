import React, { useEffect, useState } from "react";
import "./FinalReport.css";

function FinalReport(){

const username = sessionStorage.getItem("username") || "Student";
const email = sessionStorage.getItem("email");

const [history,setHistory] = useState<any[]>([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{

if(!email) return;

fetch(`http://localhost:5500/api/quiz/history/${email}`)
.then(res=>res.json())
.then(data=>{
setHistory(data);
setLoading(false);
});

},[email]);

if(loading){
return <div className="loading">Generating your report...</div>;
}

if(history.length===0){
return <div className="loading">No report data found</div>;
}

const latest = history[0];

const stream = latest.stream;
const category = latest.category;
const score = latest.score;

const today = new Date().toLocaleDateString();

const totalAttempts = history.length;
const highestScore = Math.max(...history.map((h:any)=>h.score));

let career="";
let skills:any=[];
let roadmap:any=[];
let outlook="";

if(stream==="MPC"){

career="Engineering / Technology";

skills=[
"Mathematics",
"Logical Thinking",
"Programming",
"Problem Solving"
];

roadmap=[
"Intermediate MPC",
"B.Tech / Engineering Degree",
"Internship in Tech Company",
"Software / Engineering Career"
];

outlook="Engineering and technology careers are rapidly growing with strong demand in AI, software development and data science.";

}

else if(stream==="BiPC"){

career="Medicine / Healthcare";

skills=[
"Biology Knowledge",
"Observation",
"Research Skills",
"Medical Ethics"
];

roadmap=[
"Intermediate BiPC",
"Prepare for NEET",
"Join MBBS / Pharmacy",
"Medical Specialization"
];

outlook="Healthcare careers offer stable and respected professions with global demand for doctors and medical researchers.";

}

else if(stream==="CEC"){

career="Business / Finance";

skills=[
"Communication",
"Business Thinking",
"Finance Knowledge",
"Marketing"
];

roadmap=[
"Intermediate CEC",
"BBA / BCom Degree",
"Corporate Internship",
"Business Career"
];

outlook="Business and finance sectors provide opportunities in banking, entrepreneurship, corporate management and marketing.";

}

else if(stream==="HEC"){

career="Civil Services / Law";

skills=[
"Communication",
"Political Awareness",
"Critical Thinking",
"Writing Skills"
];

roadmap=[
"Intermediate HEC",
"BA Degree",
"Civil Services Preparation",
"Government Administration Career"
];

outlook="Civil services and law careers provide leadership opportunities in governance and administration.";

}

else if(stream==="Diploma"){

career="Technical Engineering";

skills=[
"Technical Skills",
"Machine Handling",
"Practical Engineering Knowledge",
"Problem Solving"
];

roadmap=[
"Diploma Technical Course",
"Industrial Training",
"Engineering Industry Job",
"Skill Upgradation"
];

outlook="Diploma technical careers offer strong opportunities in manufacturing, industrial engineering and skilled technical professions.";

}

return(

<div className="report-page">

<div className="report-container">

<div className="report-header">

<h2>🎓 Turning Uncertainty</h2>
<h1>Final Career Guidance Report</h1>
<p>Generated on {today}</p>

</div>

{/* Student Profile */}

<div className="profile-card">

<h3>👤 Student Profile</h3>

<div className="profile-grid">

<div className="profile-item">
<span>Name</span>
<p>{username}</p>
</div>

<div className="profile-item">
<span>Category</span>
<p>{category}</p>
</div>

<div className="profile-item">
<span>Stream</span>
<p>{stream}</p>
</div>

<div className="profile-item">
<span>Suggested Career</span>
<p>{career}</p>
</div>

<div className="profile-item">
<span>Status</span>
<p className="verified">Verified</p>
</div>

</div>

</div>

{/* Skills + Roadmap */}

<div className="report-grid">

<div className="report-card">

<h3>🧠 Key Skills To Develop</h3>

<ul>
{skills.map((s:any,i:number)=>(
<li key={i}>{s}</li>
))}
</ul>

</div>

<div className="report-card">

<h3>🗺 Career Roadmap</h3>

<ul>
{roadmap.map((r:any,i:number)=>(
<li key={i}>{r}</li>
))}
</ul>

</div>

</div>

{/* Career Outlook */}

<div className="report-card">

<h3>📊 Career Outlook</h3>

<p>{outlook}</p>

</div>

{/* Quiz Performance */}

<div className="report-card">

<h3>📈 Quiz Performance</h3>

<p>Total Attempts: {totalAttempts}</p>
<p>Highest Score: {highestScore}</p>
<p>Latest Score: {score}</p>

</div>

{/* Download */}

<div className="download-section">

<button
className="download-btn"
onClick={()=>window.print()}
>

⬇ Download PDF Report

</button>

</div>

</div>

</div>

);

}

export default FinalReport;