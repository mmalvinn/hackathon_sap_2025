require("dotenv").config();
const axios = require("axios");
const OpenAI = require("openai");
const express = require("express");
const {spawn} = require("child_process");

const port = 3000;

const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.use(express.json());

//LOCAL PYTHON API => EXTRACT DATA FROM PYTHON
app.get("/python_data", async(req,res) => {
    const python = spawn("python3", ["script.py"]);

    let result;

    python.stdout.on("data", (data) => {
        let stringed_data = data.toString();
        result = stringed_data;
    });

    python.stderr.on("data", (data) => {
        console.error(`stderr: ${data}`);
    });

    python.on("close", (code) => {
        console.log(`Python process exited with code ${code}`);
        res.json({ output: result.trim() });
    });
});

//HOST SERVER ON LOCALHOST
app.get("/", async(req, res) => {
    res.sendFile("/public/index.html");
})

app.listen(port, (err) => {
    if (err) throw err;
    console.log(`Server is listening on port ${port}`)
})


