const {Router} = require("express");
const { default: mongoose } = require("mongoose");
const userRouter = Router();
const {userModal, purchaseModal}= require("../db")
const jwt = require("jsonwebtoken")

const bcrypt = require("bcrypt");
const {z} = require("zod")

userRouter.post("/signup" , async function(req,res){
    const requireBody = z.object({
        email : z.string().min(3).max(100).email(),
        password : z.string().min(3).max(100),
        firstname : z.string().min(3).max(100),
        lastname : z.string(),
    })
    const parsedata = requireBody.safeParse(req.body);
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

userRouter.post("/login" , async function(req,res){
const email = req.body.email;
const password = req.body.password;



const userinfo = await userModal.findOne({
    email : email,
    password: password
})

const passwordMatch = await bcrypt.compare(password , userinfo.password);

if(passwordMatch){
    const token = jwt.sign({
        id: userinfo._id
    }, process.env.jwt_secret)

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

const userDecorded = jwt.verify(token, process.env.jwt_secret);


if(userDecorded){
    req.userId = userDecorded.id
    next();
}
else{
    res.status(403).json({
        message : "incorrect cridentials"
})
}
}



userRouter.get("/purchases" ,auth , async function(req,res){
    const userId = req.userId;

    const purchases = await purchaseModel.find({
        userId,
    });

    let purchasedCourseIds = [];

    for (let i = 0; i<purchases.length;i++){ 
        purchasedCourseIds.push(purchases[i].courseId)
    }

    const coursesData = await courseModel.find({
        _id: { $in: purchasedCourseIds }
    })

    res.json({
        purchases,
        coursesData
    })

})

module.exports = {
    userRouter : userRouter,
    auth : auth
}
