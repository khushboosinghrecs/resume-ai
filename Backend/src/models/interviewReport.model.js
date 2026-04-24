const mongoose = require("mongoose");

/**
 * job description : string,
 * resume text : string,
 * self description : string,
 * 
 * matchScore : string
 * Techenical questions : [{
 * question : "",
 * answer : "",
 * intentions: ""
 * },{
 * }],
 * 
 * behavioral questions: [{
 *      question : "",
 *      answer : "",
 *      intentions: ""
 * },{
 * }],
 * 
 * skill gap analysis : [{
 *      skill : "",
 *      severity : {
 *      type: string,
 *      enume : ["low", "medium", "high"]},}],
 * 
 * preparation plan : [{
 *      day : number,
 *      focus : string,
 *      tasks : [string]}],
 */

const technicalQuestionsSchema = new mongoose.Schema({
    question: { type: String, required: [true, "Question is required"] },
    intentions: { type: String, required: [true, "Intentions are required"] },
    answer: { type: String, required: [true, "Answer is required"] }
}, { _id: false });



const behavioralQuestionsSchema = new mongoose.Schema({
    question: { type: String, required: [true, "Question is required"] },
      intentions: { type: String, required: [true, "Intentions are required"] },    
    answer: { type: String, required: [true, "Answer is required"] }
  }
, { _id: false });

const skillGapSchema = new mongoose.Schema({
    skill: { type: String, required: [true, "Skill is required"] },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [ true, "Severity is required" ]
    }
}, { _id: false });

const preparationPlanSchema = new mongoose.Schema({
    day: { type: Number, required: [true, "Day number is required for preparation plan"] },
    focus: { type: String, required: [true, "Focus area is required for preparation plan"] },
    tasks: [{ type: String, required: [true, "At least one task is required for preparation plan"] }]
}, { _id: false });

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, "Job description is required to generate the report"],
    },
    resumeText: {
        type: String
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [technicalQuestionsSchema],
    behavioralQuestions: [behavioralQuestionsSchema],
    skillGapAnalysis: [ skillGapSchema],
    preparationPlan: [ preparationPlanSchema],
    user :{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "Associated user is required for the interview report"]
    },
    title: {
        type: String,
        required: [true, "Job title is required to generate the report"]
    }
   
}, { timestamps: true });   

const interviewReportModel = mongoose.model("interviewReports", interviewReportSchema);
module.exports = interviewReportModel