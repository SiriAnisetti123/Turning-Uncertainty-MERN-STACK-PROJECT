import React, { useState } from "react";
import "./Roadmap.css";

function Roadmap(){

const [stream,setStream] = useState("");

const roadmapData:any = {

MPC:[
{title:"Foundation",desc:"Build strong fundamentals in Mathematics and Physics.",tag:"CURRENT"},
{title:"Entrance Exams",desc:"Prepare for exams like JEE, EAMCET, BITSAT.",tag:"NEXT STEP"},
{title:"Specialization",desc:"Choose branches like Computer Science, AI, Mechanical.",tag:"FUTURE"},
{title:"Professional Launch",desc:"Internships, projects and start career in engineering industry.",tag:"GOAL"}
],

BiPC:[
{title:"Foundation",desc:"Strengthen Biology and Chemistry fundamentals.",tag:"CURRENT"},
{title:"Entrance Exams",desc:"Prepare for NEET or medical entrance exams.",tag:"NEXT STEP"},
{title:"Specialization",desc:"Choose MBBS, Pharmacy, Biotechnology.",tag:"FUTURE"},
{title:"Professional Launch",desc:"Become doctor, pharmacist or medical researcher.",tag:"GOAL"}
],

CEC:[
{title:"Foundation",desc:"Learn accounting, business and economics basics.",tag:"CURRENT"},
{title:"Entrance Exams",desc:"Prepare for CA Foundation or BBA entrance exams.",tag:"NEXT STEP"},
{title:"Specialization",desc:"Choose CA, Business Management, Marketing.",tag:"FUTURE"},
{title:"Professional Launch",desc:"Start career in corporate sector or entrepreneurship.",tag:"GOAL"}
],

HEC:[
{title:"Foundation",desc:"Focus on humanities subjects like history and politics.",tag:"CURRENT"},
{title:"Entrance Exams",desc:"Prepare for law entrance or UPSC.",tag:"NEXT STEP"},
{title:"Specialization",desc:"Choose law, civil services or journalism.",tag:"FUTURE"},
{title:"Professional Launch",desc:"Become lawyer, civil servant or journalist.",tag:"GOAL"}
],

Diploma:[
{title:"Foundation",desc:"Develop practical engineering skills.",tag:"CURRENT"},
{title:"Technical Training",desc:"Complete diploma specialization.",tag:"NEXT STEP"},
{title:"Industry Experience",desc:"Gain industrial training and internships.",tag:"FUTURE"},
{title:"Professional Launch",desc:"Work as technician or engineer.",tag:"GOAL"}
]

};

return(

<div className="roadmap-page">

<div className="roadmap-container">

<h1 className="roadmap-title">Career Paths</h1>

{/* STREAM SELECTION */}

{stream === "" && (

<div className="stream-grid">

<div className="stream-card" onClick={()=>setStream("MPC")}>
<h2>⚙ MPC</h2>
<p>Engineering • Technology</p>
</div>

<div className="stream-card" onClick={()=>setStream("BiPC")}>
<h2>🧬 BiPC</h2>
<p>Medical • Life Sciences</p>
</div>

<div className="stream-card" onClick={()=>setStream("CEC")}>
<h2>💼 CEC</h2>
<p>Business • Commerce</p>
</div>

<div className="stream-card" onClick={()=>setStream("HEC")}>
<h2>📚 HEC</h2>
<p>Humanities • Civil Services</p>
</div>

<div className="stream-card" onClick={()=>setStream("Diploma")}>
<h2>🔧 Diploma</h2>
<p>Technical Skills</p>
</div>

</div>

)}

{/* ROADMAP */}

{stream !== "" && (

<>

<h2 className="stream-title">{stream} Career Strategy</h2>

<div className="timeline">

{roadmapData[stream].map((step:any,index:number)=>(

<div key={index} className="timeline-item">

<div className="timeline-dot"></div>

<div className="timeline-card">

<div className="timeline-header">

<h3>{step.title}</h3>

<span className="timeline-tag">{step.tag}</span>

</div>

<p>{step.desc}</p>

</div>

</div>

))}

</div>

<button
className="back-btn"
onClick={()=>setStream("")}
>
← Go Back
</button>

</>

)}

</div>

</div>

);

}

export default Roadmap;