import React from "react";
import { useNavigate } from "react-router-dom";
import "./Streams.css";

function After10Streams(){

const navigate = useNavigate();

return(

<div className="after10-container">

<h1>Explore Streams After 10th</h1>

<p className="after10-subtitle">
Learn about streams before taking the career quiz
</p>

{/* FIRST ROW */}

<div className="after10-row">

<div
className="after10-card"
onClick={()=>navigate("/stream/mpc")}
>

<h2>⚙ MPC</h2>

<p>• Mathematics • Physics • Chemistry</p>

<p>
Best for students interested in engineering and technology.
</p>

</div>


<div
className="after10-card"
onClick={()=>navigate("/stream/bipc")}
>

<h2>🧬 BiPC</h2>

<p>• Biology • Physics • Chemistry</p>

<p>
Best for students interested in medicine and healthcare.
</p>

</div>


<div
className="after10-card"
onClick={()=>navigate("/stream/cec")}
>

<h2>💼 CEC</h2>

<p>• Commerce • Economics • Civics</p>

<p>
Best for students interested in business and management.
</p>

</div>

</div>

{/* SECOND ROW */}

<div className="after10-row-bottom">

<div
className="after10-card"
onClick={()=>navigate("/stream/hec")}
>

<h2>📚 HEC</h2>

<p>• History • Economics • Civics</p>

<p>
Best for students interested in civil services and law.
</p>

</div>


<div
className="after10-card"
onClick={()=>navigate("/stream/diploma")}
>

<h2>🔧 Diploma</h2>

<p>• Technical Education</p>

<p>
Best for students who prefer practical technical learning.
</p>

</div>

</div>

{/* QUIZ BUTTON */}

<div className="after10-quiz-section">

<button
className="after10-start-btn"
onClick={()=>navigate("/quiz10")}
>

Start Quiz

</button>

</div>

</div>

);

}

export default After10Streams;