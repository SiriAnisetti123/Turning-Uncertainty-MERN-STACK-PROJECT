import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Quiz12.css";

function Quiz12(){

const navigate = useNavigate();

const stream = sessionStorage.getItem("selectedStream12");
const email = sessionStorage.getItem("email");

const questions:any = {

MPC:[
"Do you enjoy solving mathematical problems?",
"Do you like learning programming or coding?",
"Do you enjoy understanding how machines work?",
"Are you interested in physics experiments?",
"Do you enjoy analysing data and statistics?",
"Do you like building apps or digital products?",
"Do you enjoy solving real-world problems using technology?",
"Are you interested in scientific research?",
"Do you enjoy logical reasoning puzzles?",
"Would you like to work in a technology related career?"
],

BiPC:[
"Do you enjoy studying human biology?",
"Are you interested in healthcare careers?",
"Do you enjoy laboratory experiments?",
"Would you like to help people through medicine?",
"Do you enjoy studying plants and animals?",
"Are you interested in medical research?",
"Would you like to work in hospitals?",
"Are you interested in biotechnology?",
"Do you enjoy studying medicines and treatments?",
"Would you like to build a career in healthcare?"
],

CEC:[
"Are you interested in business ideas?",
"Do you enjoy learning about finance?",
"Are you interested in entrepreneurship?",
"Do you enjoy analysing business strategies?",
"Would you like to manage companies?",
"Do you enjoy marketing and sales concepts?",
"Are you interested in accounting?",
"Do you enjoy leadership roles?",
"Would you like to start your own company?",
"Do you enjoy working with financial data?"
],

HEC:[
"Are you interested in history and culture?",
"Do you enjoy learning about politics and governance?",
"Are you interested in civil services?",
"Do you enjoy discussing social issues?",
"Are you interested in law and justice?",
"Do you enjoy teaching others?",
"Are you interested in public administration?",
"Do you enjoy analysing social systems?",
"Would you like to work in government services?",
"Do you enjoy studying human society?"
],

Diploma:[
"Do you enjoy working with machines?",
"Do you like practical technical work?",
"Are you interested in mechanical systems?",
"Do you enjoy repairing electronic devices?",
"Do you like learning industrial skills?",
"Would you like working in manufacturing industries?",
"Do you enjoy operating machines?",
"Are you interested in technical engineering fields?",
"Do you enjoy hands-on training?",
"Would you prefer skill-based technical careers?"
]

};

const currentQuestions = questions[stream as keyof typeof questions] || [];

const [qIndex,setQIndex] = useState(0);

const [answers,setAnswers] = useState<number[]>(
Array(currentQuestions.length).fill(0)
);

const options = [
{label:"Very Interested",value:4},
{label:"Interested",value:3},
{label:"Sometimes",value:2},
{label:"Not Interested",value:1}
];

const selectAnswer = (value:number)=>{

const updated=[...answers];
updated[qIndex]=value;
setAnswers(updated);

};

const nextQuestion = async () => {

if(qIndex < currentQuestions.length-1){

setQIndex(qIndex+1);

}else{

const totalScore = answers.reduce((a,b)=>a+b,0);

sessionStorage.setItem("careerScore",String(totalScore));
sessionStorage.setItem("careerStream",String(stream));

try{

await fetch("http://localhost:5500/api/quiz/save",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

userEmail:email,
stream:stream,
score:totalScore,
category:"After12"

})

});

}catch(err){

console.log("Error saving quiz result",err);

}

navigate("/result12");

}

};

const prevQuestion = ()=>{
if(qIndex>0){
setQIndex(qIndex-1);
}
};

const progress = ((qIndex+1)/currentQuestions.length)*100;

if(!stream){
return <div className="quiz12-page"><h2>No Stream Selected</h2></div>;
}

return(

<div className="quiz12-page">

<div className="quiz12-card">

<h2 className="quiz12-title">{stream} Career Quiz</h2>

<div className="quiz12-progress">

Question {qIndex+1} of {currentQuestions.length}

<div className="progress-bar">

<div className="progress-fill" style={{width:`${progress}%`}}></div>

</div>

</div>

<div className="quiz12-question">

{currentQuestions[qIndex]}

</div>

<div className="quiz12-options">

{options.map((o,i)=>{

const selected = answers[qIndex] === o.value;

return(
<button
key={i}
onClick={()=>selectAnswer(o.value)}
className={selected ? "selected" : ""}
>
{o.label}
</button>
);

})}

</div>

<div className="quiz12-buttons">

<button onClick={prevQuestion}>Previous</button>

<button onClick={nextQuestion}>Next</button>

</div>

</div>

</div>

);

}

export default Quiz12;