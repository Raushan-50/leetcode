const Problem = require('../models/problem');
const submission = require("../models/submission");
const User = require("../models/user");
const { getLanguageById, submitBatch, submitToken } = require('../utils/ProblemUtility');

const submitCode = async (req, res) => {

    try {
        const userId = req.result._id;
        const problemId = req.params.id;

        let { code, language } = req.body;

        if (!userId || !code || !problemId || !language)
            return res.status(400).send("Some Field Missing");

        if (language === 'cpp')
            language = 'c++'

        console.log(language);

        // Fetch the problem from DB
        const problem = await Problem.findById(problemId);
        // testCases (hidden)
        // we will firstly store the submit code in DB as status pending then give it to the judge0 is is because if judge0 doesn't give any result we will have the code
        const submittedResult = await submission.create({
            userId,
            problemId,
            code,
            language,
            status: 'pending',
            testCasesTotal: problem.hiddenTestCases.length
        })
        // judge0 -> code submit
        const languageId = getLanguageById(language);

        const submissions = problem.hiddenTestCases.map((testCases) => ({
            source_code: code,
            language_id: languageId,
            stdin: testCases.input,
            expected_output: testCases.output
        }));

        const submitResult = await submitBatch(submissions);
        const resultToken = submitResult.map((value => value.token));
        const testResult = await submitToken(resultToken);

        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;
        let status = 'accepted';
        let errorMessage = null;

        for (const test of testResult) {
            if (test.status_id == 3) {
                testCasesPassed++;
                runtime = runtime + parseFloat(test.time);
                memory = Math.max(memory, test.memory);
            }
            else {
                if (test.status_id == 4) {
                    status = 'error';
                    errorMessage = test.stderr;
                }
                else {
                    status = 'wrong';
                    errorMessage = test.stderr;
                }
            }
        }

        // Store the result in DB
        submittedResult.status = status;
        submittedResult.testCasesPassed = testCasesPassed;
        submittedResult.errorMessage = errorMessage;
        submittedResult.runtime = runtime;
        submittedResult.memory = memory;

        await submittedResult.save();



        // ProblemId ko insert karenge user Schema ke problemSolved me if it is not present there
        if (!req.result.problemSolved.includes(problemId)) {
            req.result.problemSolved.push(problemId);
            await req.result.save();
        }

        const accepted = (status == 'accepted')
        res.status(201).json({
            accepted,
            totalTestCases: submittedResult.testCasesTotal,
            passedTestCases: testCasesPassed,
            runtime,
            memory
        });
    }
    catch (err) {
        res.status(500).send("Internal server Error" + err);
    }
}


const runCode = async (req, res) => {
    try {
        const userId = req.result._id;
        const problemId = req.params.id;

        let { code, language } = req.body;

        if (!userId || !code || !problemId || !language)
            return res.status(400).send("Some Field Missing");

        // Fetch the problem from DB
        const problem = await Problem.findById(problemId);
        // testCases (hidden)

        // judge0 -> code submit
        const languageId = getLanguageById(language);

        const submissions = problem.visibleTestCases.map((testCases) => ({
            source_code: code,
            language_id: languageId,
            stdin: testCases.input,
            expected_output: testCases.output
        }));

        const submitResult = await submitBatch(submissions);
        const resultToken = submitResult.map((value => value.token));
        const testResult = await submitToken(resultToken);

        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;
        let status = true;
        let errorMessage = null;

        for (const test of testResult) {
            if (test.status_id == 3) {
                testCasesPassed++;
                runtime = runtime + parseFloat(test.time)
                memory = Math.max(memory, test.memory);
            } else {
                if (test.status_id == 4) {
                    status = false
                    errorMessage = test.stderr
                }
                else {
                    status = false
                    errorMessage = test.stderr
                }
            }
        }



        res.status(201).json({
            success: status,
            testCases: testResult,
            runtime,
            memory
        });
    }
    catch (err) {
        res.status(500).send("Internal server Error" + err);
    }
}

module.exports = { submitCode, runCode };

