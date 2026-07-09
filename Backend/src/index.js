const express = require('express');
const app = express();
require('dotenv').config();
const main = require('./config/db');
const cookieParcer = require('cookie-parser');
const authRouter = require('./routes/userAuth');
const redisClient=require('./config/redis');
const problemRouter=require("./routes/problemCreator");
const submitRouter=require('./routes/submit');
const cors=require('cors');
const aiRouter=require('./routes/aiChatting');
const videoRouter=require('./routes/videoCreator');

app.use(cors({
    origin:'http://localhost:5173', // if use * then it is used by everyone
    credentials:true
}))


app.use(express.json());
app.use(cookieParcer());

app.use('/user', authRouter);
app.use('/problem', problemRouter);
app.use('/submission',submitRouter);
app.use('/ai',aiRouter);
app.use("/video",videoRouter);

const InitializeConnection = async () => {
    try {
        await Promise.all([main(), redisClient.connect()])
        console.log("DB connected");

        app.listen(process.env.PORT, () => {
            console.log("Server Listening at port number : " + process.env.PORT);
        })
    }
    catch (err) {
        console.log("Error : "+err);
    }
}


InitializeConnection();