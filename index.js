const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const jwt_secret = "123456"
const { userRouter } = require("./routes/users");
const {courseRouter} = require("./routes/course");
const {adminRouter} = require("./routes/admin")
const app = express();

app.use(express.json());

app.use("/user" ,userRouter );
app.use("/course" ,courseRouter );
app.use("admin", adminRouter);

async function main(){
    await mongoose.connect("mongodb+srv://admin:2cLY6Ay7nNDHw4Qd@cluster0.zz2sm.mongodb.net/coursera-app")
    app.listen(3000);
    console.log("listening on 3000 port")
}

main()



