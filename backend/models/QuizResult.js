const mongoose = require("mongoose");

const QuizResultSchema = new mongoose.Schema({

userEmail:{
type:String,
required:true
},

stream:{
type:String,
required:true
},

score:{
type:Number,
required:true
},

category:{
type:String,
default:"After12"
},

createdAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("QuizResult", QuizResultSchema);