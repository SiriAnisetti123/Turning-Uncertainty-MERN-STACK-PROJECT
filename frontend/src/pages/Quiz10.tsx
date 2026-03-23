import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Quiz.css";

type Stream = "MPC" | "BiPC" | "HEC" | "CEC" | "Diploma";

const questions = [
{ text:"I enjoy solving mathematical problems.", stream:"MPC", opposite:"CEC" },
{ text:"Physics concepts interest me.", stream:"MPC", opposite:"CEC" },
{ text:"Biology and life sciences interest me.", stream:"BiPC", opposite:"MPC" },
{ text:"Helping people in healthcare excites me.", stream:"BiPC", opposite:"CEC" },
{ text:"Business ideas interest me.", stream:"CEC", opposite:"MPC" },
{ text:"Commerce and trade attract me.", stream:"CEC", opposite:"MPC" },
{ text:"Economics and finance interest me.", stream:"HEC", opposite:"Diploma" },
{ text:"I like understanding how money systems work.", stream:"HEC", opposite:"Diploma" },
{ text:"I enjoy practical hands-on work.", stream:"Diploma", opposite:"HEC" },
{ text:"Fixing machines or gadgets interests me.", stream:"Diploma", opposite:"HEC" },
{ text:"Logical reasoning excites me.", stream:"MPC", opposite:"CEC" },
{ text:"Human body topics interest me.", stream:"BiPC", opposite:"MPC" },
{ text:"Marketing strategies excite me.", stream:"CEC", opposite:"MPC" },
{ text:"Economic trends interest me.", stream:"HEC", opposite:"Diploma" },
{ text:"Technical skill learning attracts me.", stream:"Diploma", opposite:"HEC" }
];

function Quiz10(){

const navigate = useNavigate();
const email = sessionStorage.getItem("email");

const [current,setCurrent] = useState(0);

const [answers,setAnswers] = useState<number[]>(
Array(questions.length).fill(null)
);

const options = [
{ label:"Strongly Agree", value:2 },
{ label:"Agree", value:1 },
{ label:"Neutral", value:0 },
{ label:"Disagree", value:-1 },
{ label:"Strongly Disagree", value:-2 }
];

const handleSelect = (value:number)=>{

const updated = [...answers];
updated[current] = value;
setAnswers(updated);

};

const calculateScores = ()=>{

const scores: Record<Stream,number> = {
MPC:0,
BiPC:0,
HEC:0,
CEC:0,
Diploma:0
};

questions.forEach((q,index)=>{

const val = answers[index];

if(val > 0){
scores[q.stream as Stream] += val;
}

if(val < 0){
scores[q.opposite as Stream] += Math.abs(val);
}

});

return scores;

};

const handleNext = async ()=>{

if(answers[current] === null) return;

if(current + 1 < questions.length){

setCurrent(current + 1);

}else{

const finalScores = calculateScores();

const highest = Object.keys(finalScores).reduce((a,b)=>
finalScores[a as Stream] > finalScores[b as Stream] ? a : b
) as Stream;

localStorage.setItem("recommendedStream",highest);
localStorage.setItem("allScores",JSON.stringify(finalScores));

const totalScore = Object.values(finalScores).reduce((a,b)=>a+b,0);

try{

await fetch("http://localhost:5500/api/quiz/save",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

userEmail: email,
stream: highest,
score: totalScore,
category: "After10"

})

});

}catch(err){

console.log("Error saving quiz result");

}

navigate("/result");

}

};

const handlePrev = ()=>{
if(current > 0){
setCurrent(current - 1);
}
};

const progress = Math.round(((current+1)/questions.length)*100);

return(

<div className="quiz-page">

<div className="quiz-card">

<div className="quiz-title">
Stream Discovery Quiz
</div>

<div className="quiz-sub">
Answer honestly to get accurate recommendation
</div>

<p>
Question {current+1} of {questions.length}
</p>

<div className="progress-bar">
<div
className="progress"
style={{width:`${progress}%`}}
></div>
</div>

<div className="question">
{questions[current].text}
</div>

<div className="options">

{options.map((o,i)=>(
<button
key={i}
className={
answers[current] === o.value
? "option-btn option-selected"
: "option-btn"
}
onClick={()=>handleSelect(o.value)}
>
{o.label}
</button>
))}

</div>

<div className="quiz-nav">

<button
className="nav-btn"
onClick={handlePrev}
>
Previous
</button>

<button
className="nav-btn"
onClick={handleNext}
>
Next
</button>

</div>

</div>

</div>

);

}

export default Quiz10;