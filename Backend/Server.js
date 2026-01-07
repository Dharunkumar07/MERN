 const express = require("express");
require("dotenv").config();
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const taskRoutes = require('../Backend/routes/taskRoute');

// middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log("path:", req.path, "method:", req.method);
    next();
});

// route
//app.get("/", (req, res) => {
    //res.send("Hello to All world");
//});

mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        app.listen(process.env.PORT, () => {
            console.log("DB Connected and Listening to " + process.env.PORT);
        });
    })
    .catch((error) => console.log(error));
app.use("/api/tasks", taskRoutes);

//app.use([word1, word2, word3]);