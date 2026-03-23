import React, { useEffect, useState } from "react";

function QuizHistory(){

const [history,setHistory] = useState<any[]>([]);

const email = sessionStorage.getItem("email");

useEffect(()=>{

fetch(`http://localhost:5500/api/quiz/history/${email}`)
.then(res=>res.json())
.then(data=>{
setHistory(data);
});

},[email]);

return(

<div style={styles.page}>

<h1 style={styles.title}>📊 Quiz History</h1>

<p style={styles.subtitle}>
Track all your quiz attempts and performance
</p>

<div style={styles.tableContainer}>

<table style={styles.table}>

<thead style={styles.thead}>

<tr>
<th style={styles.th}>Attempt</th>
<th style={styles.th}>Category</th>
<th style={styles.th}>Stream</th>
<th style={styles.th}>Score</th>
<th style={styles.th}>Date</th>
</tr>

</thead>

<tbody>

{history.length === 0 ? (

<tr>
<td colSpan={5} style={styles.noData}>
No quiz attempts yet
</td>
</tr>

) : (

history.map((item,index)=>(

<tr key={index} style={styles.row}>

<td style={styles.td}>{index+1}</td>

<td style={styles.td}>{item.category}</td>

<td style={styles.td}>{item.stream}</td>

<td style={styles.td}>{item.score}</td>

<td style={styles.td}>
{new Date(item.createdAt).toLocaleDateString()}
</td>

</tr>

))

)}

</tbody>

</table>

</div>

</div>

);

}

const styles:any = {

page:{
minHeight:"100vh",
background:"linear-gradient(135deg,#011855,#011855,#011855)",
padding:"60px 20px",
textAlign:"center",
color:"white",
fontFamily:"Poppins"
},

title:{
fontSize:"38px",
fontWeight:"700"
},

subtitle:{
opacity:0.9,
marginTop:"10px",
marginBottom:"40px"
},

tableContainer:{
display:"flex",
justifyContent:"center"
},

table:{
width:"900px",
background:"rgba(176, 216, 226, 0.12)",
backdropFilter:"blur(20px)",
borderRadius:"15px",
overflow:"hidden",
borderCollapse:"collapse",
boxShadow:"0 20px 50px rgba(0,0,0,0.3)"
},

thead:{
background:"rgba(70, 98, 129, 0.3)"
},

th:{
padding:"15px",
fontWeight:"600",
border:"#ffffff",
letterSpacing:"0.5px"
},

td:{
padding:"14px"
},

row:{
borderTop:"#ffffff"
},

noData:{
padding:"20px",
fontSize:"16px",
opacity:0.8
}

};

export default QuizHistory;