const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/analyze", (req, res) => {

    const code = req.body.code;

    let message = "";

    if(code.includes("error")){
        message = "Error detected in code!";
    } else {
        message = "Code looks clean!";
    }

    res.json({ result: message });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});