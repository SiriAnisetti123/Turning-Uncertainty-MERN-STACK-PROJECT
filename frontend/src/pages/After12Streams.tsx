import React from "react";
import { useNavigate } from "react-router-dom";
import "./After12Streams.css";

function After12Streams(){

const navigate = useNavigate();

const startQuiz = (s:string)=>{
sessionStorage.setItem("selectedStream12",s);
navigate("/quiz12");
};

return(

<div className="after12-container">

<h1>Choose Your Current Stream</h1>

<p className="after12-subtitle">
Select your stream and start the career quiz
</p>

{/* FIRST ROW */}

<div className="after12-row">

<div className="after12-card">

<h2>⚙ MPC</h2>

<p>• Engineering • Technology • Data Science</p>

<button
className="after12-start-btn"
onClick={()=>startQuiz("MPC")}
>
Start Quiz
</button>

</div>


<div className="after12-card">

<h2>🧬 BiPC</h2>

<p>• Medicine • Pharmacy • Life Sciences</p>

<button
className="after12-start-btn"
onClick={()=>startQuiz("BiPC")}
>
Start Quiz
</button>

</div>


<div className="after12-card">

<h2>💼 CEC</h2>

<p>• Commerce • Business • Accounting & Finance</p>

<button
className="after12-start-btn"
onClick={()=>startQuiz("CEC")}
>
Start Quiz
</button>

</div>

</div>

{/* SECOND ROW */}

<div className="after12-row">

<div className="after12-card">

<h2>📚 HEC</h2>

<p>• Civil Services • Law • Humanities • Social Stream</p>

<button
className="after12-start-btn"
onClick={()=>startQuiz("HEC")}
>
Start Quiz
</button>

</div>


<div className="after12-card">

<h2>🔧 Diploma</h2>

<p>• Technical Skills • Engineering Fields</p>

<button
className="after12-start-btn"
onClick={()=>startQuiz("Diploma")}
>
Start Quiz
</button>

</div>

</div>

</div>

);

}

export default After12Streams;