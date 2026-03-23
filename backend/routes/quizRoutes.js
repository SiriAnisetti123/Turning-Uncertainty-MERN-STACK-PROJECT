const express = require("express");
const router = express.Router();
const QuizResult = require("../models/QuizResult");

/* SAVE QUIZ RESULT */

router.post("/save", async (req,res)=>{

try{

const { userEmail, stream, score, category } = req.body;

if(!userEmail || !stream || !score){
return res.status(400).json({error:"Missing required fields"});
}

const result = new QuizResult({
userEmail:userEmail,
stream:stream,
score:score,
category:category || "After12"
});

await result.save();

res.json({
message:"Quiz result saved successfully",
data:result
});

}catch(err){

console.error("Quiz Save Error:",err);

res.status(500).json({
error:"Failed to save quiz result"
});

}

});


/* GET QUIZ HISTORY */

router.get("/history/:email", async (req,res)=>{

try{

const email = req.params.email;

const results = await QuizResult
.find({userEmail:email})
.sort({createdAt:-1});

res.json(results);

}catch(err){

console.error("Quiz History Error:",err);

res.status(500).json({
error:"Failed to fetch quiz history"
});

}

});

module.exports = router;