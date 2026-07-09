const express=require('express');
const {CreateProblem,UpdateProblem,DeleteProblem,getProblemById,getAllProblem,solvedALLProblemByUser,submittedProblem}=require("../controllers/userProblem")

const problemRouter=express.Router();
const adminMiddleware=require('../middleware/adminMiddleware');
const userMiddleware=require('../middleware/userMiddelware');


// Create problem   update    delete   all three needs admin access
problemRouter.post("/create",adminMiddleware,CreateProblem);
problemRouter.put("/update/:id",adminMiddleware,UpdateProblem); // send all data
problemRouter.delete("/delete/:id",adminMiddleware,DeleteProblem);


// // In below three we don't need admin access if user is authenticated he can access
// // Fetch
problemRouter.get("/problemById/:id",userMiddleware,getProblemById);
problemRouter.get("/getAllProblem/",userMiddleware,getAllProblem);

// // Total problem solved
problemRouter.get("/ProblemSolvedByUser",userMiddleware,solvedALLProblemByUser);

problemRouter.get("/submittedProblem/:pid",userMiddleware,submittedProblem);

module.exports=problemRouter;