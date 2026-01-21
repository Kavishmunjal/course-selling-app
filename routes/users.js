const {Router} = require("express");
const { default: mongoose } = require("mongoose");
const userRouter = Router();
const {userModal}= require("../db")
const jwt = require("jsonwebtoken")
const jwt_secret = "123456"
const bcrypt = require("bcrypt");
const {z} = require("zod")

userRouter.post("/signup" , async function(req,res){
    const requireBody = z.object({
        email : z.string().min(3).max(100).email(),
        password : z.string().min(3).max(100),
        firstname : z.string().min(3).max(100),
        lastname : z.string(),
    })
    const parsedata = requirebody.safeParse(req.body);
    if(!parsedata.success){
      res.json({
        message : "incorrect format",
        error : parsedata.error
      })
    }
const password = req.body.password;
const email = req.body.email;
const firstname = req.body.firstname;
const lastname = req.body.lastname;

const hashedpassword = await bcrypt.hash(password,5)

userModal.create({
    email : email,
    password : hashedpassword,  
    firstname : firstname,
    lastname : lastname
})

res.json({
    message : "you have sucessfully signed in"
})



});

userRouter.post("/login" , function(req,res){
const email = req.body.email;
const password = req.body.password;



const userinfo = userModal.findOne({
    email : email,
})

const passwordMatch = bcrypt.compare(password , userinfo.password)

if(passwordMatch){
    const token = jwt.sign({
        email
    }, jwt_secret)

    res.json({
        token : token
    })
   
}
else{
    res.json({
        message : "incorrect cridentaials"
    })
}

});

function auth(req,res,next){
const token = req.headers.token;

const userDecorded = jwt.verify(token, jwt_secret);


if(userDecorded){
    req.userId = userDecorded._id
    next();
}
else{
    res.status(403).json({
        message : "incorrect cridentials"
})
}
}



userRouter.get("/purchases" ,auth , function(req,res){


})

module.exports = {
    userRouter : userRouter,
}
