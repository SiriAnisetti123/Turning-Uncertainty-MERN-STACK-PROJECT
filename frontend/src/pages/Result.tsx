import React from "react";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./Result.css";

type Stream = "MPC" | "BiPC" | "CEC" | "HEC" | "Diploma";

function Result(){

const navigate = useNavigate();

const stream = (localStorage.getItem("recommendedStream") || "MPC") as Stream;
const scores = JSON.parse(localStorage.getItem("allScores") || "{}");

const total =
(scores.MPC || 0) +
(scores.BiPC || 0) +
(scores.CEC || 0) +
(scores.HEC || 0) +
(scores.Diploma || 0);

const confidence = total
? Math.round(((scores[stream] || 0) / total) * 100)
: 0;

const data = [
{ name:"MPC", value:scores.MPC || 0 },
{ name:"BiPC", value:scores.BiPC || 0 },
{ name:"CEC", value:scores.CEC || 0 },
{ name:"HEC", value:scores.HEC || 0 },
{ name:"Diploma", value:scores.Diploma || 0 }
];

const COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#06b6d4"];

const explanation: Record<Stream,string[]> = {

MPC:[
"You enjoy solving mathematical problems",
"You like logical and analytical thinking",
"You are interested in engineering and technology"
],

BiPC:[
"You enjoy biology and life sciences",
"You are interested in healthcare fields",
"You like studying the human body and nature"
],

CEC:[
"You are interested in commerce and business",
"You enjoy marketing and financial topics",
"You may like entrepreneurship"
],

HEC:[
"You enjoy economics and social sciences",
"You like learning about history and governance",
"You may be interested in civil services or law"
],

Diploma:[
"You enjoy practical technical work",
"You prefer skill-based learning",
"You may enjoy engineering technologies"
]

};

const subjects: Record<Stream,string[]> = {

MPC:["Mathematics","Physics","Chemistry"],
BiPC:["Biology","Physics","Chemistry"],
CEC:["Commerce","Economics","Civics"],
HEC:["History","Economics","Civics"],
Diploma:["Technical Skills","Engineering Basics","Industrial Training"]

};

return(

<div className="result-page">

<div className="result-card">

<h2>Your Recommended Stream</h2>

<p className="result-desc">
Based on your answers in the career quiz, this stream matches your interests and strengths.
</p>

<h1 className="stream-title">{stream}</h1>

<p className="confidence">
Confidence Level: {confidence}%
</p>

<div className="chart-area">

<PieChart width={350} height={300}>

<Pie
data={data}
cx="50%"
cy="50%"
outerRadius={110}
dataKey="value"
label
>

{data.map((entry,index)=>(
<Cell key={index} fill={COLORS[index % COLORS.length]} />
))}

</Pie>

<Tooltip/>
<Legend/>

</PieChart>

</div>

<div className="info-grid">

<div>

<h3>Why this stream suits you</h3>

<ul>
{explanation[stream].map((e,i)=>(
<li key={i}>{e}</li>
))}
</ul>

</div>

<div>

<h3>Subjects in this stream</h3>

<ul>
{subjects[stream].map((s,i)=>(
<li key={i}>{s}</li>
))}
</ul>

</div>

</div>

{/* NEW BUTTON */}

<button
className="details-btn"
onClick={()=>navigate(`/stream/${stream.toLowerCase()}`)}
>

View Stream Details

</button>

{/* DASHBOARD BUTTON */}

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

export default Result;