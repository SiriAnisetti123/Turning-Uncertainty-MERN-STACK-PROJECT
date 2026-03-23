import React from "react";
import { useNavigate } from "react-router-dom";
import "./Result12.css";

function Result12(){

const navigate = useNavigate();

const stream = sessionStorage.getItem("careerStream");
const score = Number(sessionStorage.getItem("careerScore"));

let available:any = [];
let suggestion = "";
let reason = "";
let roadmap:any = [];

if(stream === "MPC"){

available = [
"Engineering (B.Tech)",
"BSc Degree",
"BCA",
"Data Science",
"Artificial Intelligence",
"Architecture",
"Commercial Pilot",
"Defence Services",
"Research",
"Entrepreneurship"
];

if(score >= 35){
suggestion = "Engineering (B.Tech)";
reason = "Your answers show strong interest in mathematics, technology and problem solving.";
roadmap = [
"Prepare for Engineering Entrance Exams (JEE / EAMCET)",
"Join B.Tech program",
"Choose specialization like CSE, AI, Mechanical",
"Do internships and technical projects",
"Start career as Engineer or pursue M.Tech"
];
}

else if(score >= 25){
suggestion = "Data Science / BSc Degree";
reason = "You show interest in mathematics, analysis and research based careers.";
roadmap = [
"Join BSc Mathematics / Statistics / Data Science",
"Learn programming languages like Python",
"Develop data analysis skills",
"Do internships in analytics companies",
"Become Data Analyst or Data Scientist"
];
}

else{
suggestion = "BCA / Technology Fields";
reason = "You show moderate interest in technology and computer related careers.";
roadmap = [
"Join BCA program",
"Learn programming and software development",
"Build real world projects",
"Do internships in IT companies",
"Start career as Software Developer"
];
}

}

if(stream === "BiPC"){

available = [
"Medicine (MBBS)",
"Pharmacy",
"Biotechnology",
"Nursing",
"BSc Life Sciences",
"Medical Lab Technology",
"Research",
"Healthcare Management"
];

if(score >= 35){
suggestion = "Medicine (MBBS)";
reason = "Your answers show strong interest in healthcare and medical science.";
roadmap = [
"Prepare for NEET entrance exam",
"Join MBBS program",
"Complete medical internship",
"Choose specialization",
"Become Doctor"
];
}

else if(score >= 25){
suggestion = "Pharmacy / Biotechnology";
reason = "You show interest in medicines and biological sciences.";
roadmap = [
"Join B.Pharmacy or Biotechnology degree",
"Develop laboratory research skills",
"Work in pharmaceutical companies",
"Specialize in medical research"
];
}

else{
suggestion = "BSc Life Sciences";
reason = "Your answers suggest interest in biology and scientific research.";
roadmap = [
"Join BSc Life Sciences",
"Choose specialization",
"Pursue MSc",
"Work in research or teaching fields"
];
}

}

if(stream === "CEC"){

available = [
"BBA",
"B.Com",
"Chartered Accountant (CA)",
"Company Secretary (CS)",
"Entrepreneurship",
"Marketing",
"Finance",
"Business Management"
];

suggestion = "BBA / Business Management";

reason = "Your answers show interest in business, management and finance.";

roadmap = [
"Join BBA or B.Com degree",
"Develop business and management skills",
"Learn finance and marketing",
"Do internships in companies",
"Start career in management or entrepreneurship"
];

}

if(stream === "HEC"){

available = [
"Civil Services",
"Law",
"Public Administration",
"Teaching",
"Journalism",
"Social Work",
"Political Science",
"Government Jobs"
];

suggestion = "Civil Services / Law";

reason = "Your answers show interest in governance, law and social systems.";

roadmap = [
"Complete BA degree",
"Prepare for UPSC / civil service exams",
"Develop knowledge in politics and governance",
"Join government services or law profession"
];

}

if(stream === "Diploma"){

available = [
"Mechanical Engineering",
"Electrical Engineering",
"Industrial Technician",
"Manufacturing Industries",
"Technical Supervisor",
"Engineering Jobs"
];

suggestion = "Technical Engineering Career";

reason = "Your answers show strong interest in practical technical work.";

roadmap = [
"Complete diploma specialization",
"Gain technical industrial training",
"Work in manufacturing or engineering industries",
"Upgrade to B.Tech if interested"
];

}

return(

<div className="result-page">

<div className="result-card">

<h2 className="result-title">Career Guidance Result</h2>

<div className="section">
<h3>Available Career Paths</h3>

<div className="paths">
{available.map((a:any,i:number)=>(
<div key={i} className="path-item">
{a}
</div>
))}
</div>

</div>

<div className="section">

<h3>Suggested Career Path</h3>

<div className="suggested">
{suggestion}
</div>

</div>

<div className="section">

<h3>Why This Path Is Suggested</h3>

<p>{reason}</p>

</div>

<div className="section">

<h3>Career Roadmap</h3>

<ul className="roadmap">

{roadmap.map((r:any,i:number)=>(
<li key={i}>{r}</li>
))}

</ul>

</div>

<button
className="dashboard-btn"
onClick={()=>navigate("/dashboard")}
>

Go To Dashboard

</button>

</div>

</div>

);

}

export default Result12;