const Question = require("../models/Question")

const createQuestion = async (req, res) => {
    try {
        const { title, difficulty, topics, link, company, description } = req.body;
        if (!title || !difficulty || !topics || !link || !description) {
            return res.status(404).json({ "message": "Please Provide the all details." })
        }
        const ques = new Question({
            title,
            difficulty,
            topics,
            link,
            company,
            description
        })
        const saveQues = await ques.save()
        return res.status(200).json({ "message": "Question created successfully." })
    } catch (e) {
        if (e.code == 11000) {
            return res.status(409).json({ "message": "Question Already Exists" })
        }
        return res.status(500).json({ "message": "Failed to create question", "error": e.message })
    }
}

const getQues = async (req, res) => {
    try {
        const getquestion = await Question.find()
        if (!getquestion) {
            return res.status(404).json({ "message": "No question exists." })
        }
        return res.status(200).json({ "count": getquestion.length, getquestion })
    } catch (e) {
        return res.status(500).json({ "message": "Cannot fetch the Server." })
    }
}

const deleteQues = async (req, res) => {
    try {
        const { id } = req.params
        const deleteQ = await Question.findByIdAndDelete(id)
        if (!deleteQ) {
            return res.status(404).json({ "message": "Question cannot be deleted." })
        }
        return res.status(200).json({ "message": "Question deleted successfully." })
    }
    catch (e) {
        return res.status(500).json({ "message": "Failed to delete question", "error": e.message })
    }
}

module.exports = { createQuestion, getQues, deleteQues }

