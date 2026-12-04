const mongoose = require("mongoose")

const questionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true
    },
    topics: {
        type: String,
        required: true
    },
    link: [{
        platform: {
            type: String,
            enum: ["Leetcode", "HackerRank", "GeeksForGreeks", "CodeChef", "Codeforces"],
            default: "Leetcode",
            required: true
        },
        externalUrl: {
            type: String,
            required: true,
            trim: true
        }
    }],
    company: {
        type: [String],
    },
    description: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model("Question", questionSchema)