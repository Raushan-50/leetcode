const { getLanguageById, submitBatch, submitToken } = require('../utils/ProblemUtility');
const Problem = require('../models/problem');
const User = require('../models/user');
const Submission = require('../models/submission');
const solutionVideo = require("../models/solutionVideo");
const SolutionVideo = require('../models/solutionVideo');

const CreateProblem = async (req, res) => {

    const { title, description, difficulty, tags, visibleTestCases, hiddenTestCases, startCode, referenceSolution, problemCreator } = req.body;

    try {
        // referenceSolution is an array and we are iterating over it
        for (const { language, completeCode } of referenceSolution) {

            // we want: source code
            // Language Id
            // Input: stdin
            //expected output

            const languageId = getLanguageById(language);
            if (!languageId) {
                return res.status(400).send(`Unsupported language: ${language}`);
            }

            // i am creating batch submissions
            const submissions = visibleTestCases.map((testCases) => ({
                source_code: completeCode,
                language_id: languageId,
                stdin: testCases.input,
                expected_output: testCases.output
            }));

            const submitResult = await submitBatch(submissions);
            // console.log(submissions);
            // console.log(submitResult);  // it will return array of token

            // the judge0 will return array of tokens which we then extract by
            const resultToken = submitResult.map((value => value.token));
            const testResult = await submitToken(resultToken);

            console.log(testResult);

            for (const test of testResult) {
                if (test.status_id != 3) {
                    return res.status(400).send("Error Occurred")
                }
            }

        }

        // Now we can store this in our DB

        const userProblem = await Problem.create({
            ...req.body,
            problemCreator: req.result._id  // in adminMiddleware we have stores the data of the user in result using its _id (17) and in (32) then attach the result with request
        })

        res.status(201).send("Problem Saved Successfully");
    }
    catch (err) {
        res.status(400).send("Error: " + err);
    }
}

const UpdateProblem = async (req, res) => {
    const { id } = req.params;
    const { title, description, difficulty, tags, visibleTestCases, hiddenTestCases, startCode, referenceSolution, problemCreator } = req.body;

    try {

        // check if id is provided
        if (!id)
            return res.status(400).send("Missing ID Field")

        const DsaProblem = await Problem.findById(id);
        if (!DsaProblem)
            return res.status(404).send("ID is not present in server");

        // referenceSolution is an array and we are iterating over it
        for (const { language, completeCode } of referenceSolution) {

            // we want: source code
            // Language Id
            // Input: stdin
            //expected output

            const languageId = getLanguageById(language);

            if (!languageId) {
                return res.status(400).send(`Unsupported language: ${language}`);
            }

            // i am creating batch submissions
            const submissions = visibleTestCases.map((testCases) => ({
                source_code: completeCode,
                language_id: languageId,
                stdin: testCases.input,
                expected_output: testCases.output
            }));

            const submitResult = await submitBatch(submissions);


            // the judge0 will return array of tokens which we then extract by
            const resultToken = submitResult.map((value => value.token));
            const testResult = await submitToken(resultToken);



            for (const test of testResult) {
                if (test.status_id != 3) {
                    return res.status(400).send("Error Occurred")
                }
            }

        }

        // to store
        const newProblem = await Problem.findByIdAndUpdate(id, { ...req.body }, { runValidators: true, new: true }) // to run validator

        res.status(200).send(newProblem);
    }
    catch (err) {
        res.status(500).send("Error: " + err);
    }
}

const DeleteProblem = async (req, res) => {
    const { id } = req.params;

    try {
        if (!id)
            return res.status(400).send("ID is Missing");

        const deletedProblem = await Problem.findByIdAndDelete(id);

        if (!deletedProblem)
            return res.status(404).send("Problem is Missing")

        res.status(200).send("Successfully Deleted")
    }
    catch (err) {
        res.status(500).send("Error: " + err);
    }
}

const getProblemById = async (req, res) => {
    const { id } = req.params;
    try {
        if (!id)
            return res.status(404).send("Problem is Missing");

        const getProblem = await Problem.findById(id).select('_id title description difficulty tags visibleTestCases startCode referenceSolution'); // send only selected data can use -hiddenCases



        if (!getProblem)
            return res.status(404).send("Problem is Not Present");

        // Video ka URL send with this only why need other fetch req

        const videos = await SolutionVideo.findOne({ problemId: id });

        if(videos){
            const responseData = {
                ...getProblem.toObject(),
                secureUrl: videos.secureUrl,
                cloudinaryPublicId: videos.cloudinaryPublicId,
                thumbnailUrl: videos.thumbnailUrl,
                duration: videos.duration,
            };
            return res.status(200).send(responseData);
        }

        res.status(200).send(getProblem);
    }
    catch (err) {
        res.status(500).send("Error: " + err)
    }
}

const getAllProblem = async (req, res) => {
    try {

        const getProblem = await Problem.find({}).select('_id title difficulty tags');// return all problem
        // But we should not get all data at once so we should use pagination
        // const getProblem=await Problem.find({});

        if (getProblem.length == 0)
            return res.status(404).send("Problem is Not Present");

        res.status(200).send(getProblem);
    }
    catch (err) {
        res.status(500).send("Error: " + err)
    }
}

const solvedALLProblemByUser = async (req, res) => {

    try {
        // const count=req.result.problemSolved.length;
        // res.status(200).send(count);

        const userId = req.result._id;
        // const user=await User.findById(userId).populate("problemSolved"); // populate will give the information of the object problem solved which gives problem data
        // to get limited information
        const user = await User.findById(userId).populate({
            path: "problemSolved",
            select: "_id title difficulty tags"
        });
        res.status(200).send(user.problemSolved);
    }
    catch (err) {
        res.status(500).send("Server Error " + err)
    }
}

const submittedProblem = async (req, res) => {
    try {
        const userId = req.result._id;
        const problemId = req.params.pid;

        const ans = await Submission.find({ userId, problemId });
        if (ans.length == 0)
            return res.status(200).send("No Submission is present");

        res.status(200).send(ans);
    }
    catch (err) {
        res.status(500).send("Internal Server Error : " + err);
    }
}


module.exports = { CreateProblem, UpdateProblem, DeleteProblem, getProblemById, getAllProblem, solvedALLProblemByUser, submittedProblem };