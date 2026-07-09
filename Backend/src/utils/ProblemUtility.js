const axios = require('axios');

// const getLanguageById = (lang) => {
//     const language = {
//         "c++": 54,
//         "java": 62,
//         "javascript": 63,
//         "python": 71
//     }
//     return language[lang.toLowerCase()];
// }

const getLanguageById = (lang) => {
    if (!lang) return null;

    const languageMap = {
        "c++": 54,
        "cpp": 54,
        "c": 50,
        "java": 62,
        "javascript": 63,
        "js": 63,
        "python": 71,
        "py": 71
    };

    return languageMap[lang.trim().toLowerCase()] || null;
};



// const submitBatch = async (submissions) => {

//     // from judge0 using node.js and axiom in batch submissions

//     const options = {
//         method: 'POST',
//         url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
//         params: {
//             base64_encoded: 'false'
//         },
//         headers: {
//             'x-rapidapi-key': process.env.JUDGE0_KEY,
//             'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
//             'Content-Type': 'application/json'
//         },
//         data: {
//             submissions
//         }
//     };

//     async function fetchData() {
//         try {
//             const response = await axios.request(options);
//             return response.data;
//         } catch (error) {
//             console.error(`Judge0 batch submission failed: ${error.message}`);
//         }
//     }

//     return await fetchData();
// }

const submitBatch = async (submissions) => {

    // sanitize submissions (CRITICAL)
    const safeSubmissions = submissions.map(s => ({
        ...s,
        stdin: String(s.stdin ?? ""),
        expected_output: String(s.expected_output ?? ""),
        cpu_time_limit: 2,       // ✅ SAFE
        wall_time_limit: 10      // ✅ MUST be ≤ 150
    }));

    const options = {
        method: 'POST',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            base64_encoded: 'false'
        },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        data: {
            submissions: safeSubmissions
        }
    };

    try {
        const response = await axios.request(options);
        return response.data;
    } catch (error) {
        console.error("Judge0 batch submission failed:", error.response?.data || error.message);
        throw error; // ✅ DO NOT swallow
    }
};


const waiting = async (timer) => {
    setTimeout(() => {
        return 1;
    }, timer)
}



const submitToken = async (resultToken) => {

    // from judge0get batch submissions
    const options = {
        method: 'GET',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            tokens: resultToken.join(","),
            base64_encoded: 'false',
            fields: '*'
        },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
        }
    };

    while (true) {

        async function fetchData() {
            try {
                const response = await axios.request(options);
                return response.data
            } catch (error) {
                console.error(error);
            }
        }

        const result = await fetchData();

        const IsResultObtained = result.submissions.every((r) => r.status_id > 2);

        if (IsResultObtained)
            return result.submissions;

        waiting(1000);

    }

}



module.exports = { getLanguageById, submitBatch, submitToken };

