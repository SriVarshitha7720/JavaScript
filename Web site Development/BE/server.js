const express = require('express');
const path = require('path');
const cors = require('cors');
const cron = require('node-cron')
const app = express();
const firstRoute = require("./Routes/firstRoute");

app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/", firstRoute);
//we can use the corn anywhere like server.js,Route.js,Controller.js
// cron.schedule("* * * * * *",()=>{
//     console.log('DIVAR');
//     console.log('VARMA');
// });
app.listen(9000, () => {
    console.log("Server started at port 9000");
});
