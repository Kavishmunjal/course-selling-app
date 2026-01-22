const {Router} = require("express");
const adminRouter = Router();
const {adminModal, courseModal} = require("../db")
const jwt = require("jsonwebtoken")
const {z} = require("zod");
const bcrypt = require("bcrypt");


adminRouter.post("/signup" , async function(req,res){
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

await adminModal.create({
    email : email,
    password : hashedpassword,  
    firstname : firstname,
    lastname : lastname
})

res.json({
    message : "you have sucessfully signed in"
})



});

adminRouter.post("/login" , async function(req,res){
    const email = req.body.email;
    const password = req.body.password;
    
    
    
    const admininfo = await adminModal.findOne({
        email : email,
    
    })
    
    const passwordMatch = await bcrypt.compare(password , admininfo.password)
    
    if(passwordMatch){
        const token = jwt.sign({
            id : admininfo._id
        }, process.env.jwt_admin_secret)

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

const adminDecorded = jwt.verify(token, process.env.jwt_admin_secret);


if(adminDecorded){
    req.userId = adminDecorded.id
    next();
}
else{
    res.status(403).json({
        message : "incorrect cridentials"
})
}
}

adminRouter.post("/course" ,auth, async function(req,res){
const adminID= req.userId;

const {title,description,price, imageURL ,creatorId} = req.body;

 const course = await courseModal.create({
    title :title,
    description: description,
    price:price,
    imageURL : imageURL,
    creatorId : adminID
 })

res.json({
    message : "course created",
    creatorId: course._id
})


});  

adminRouter.put("/course" ,auth, async function(req,res){
  const adminID = req.userId;
  const {title , description,price,imageURL,courseId} = req.body;

  await  courseModal.updateOne({
     _id : courseId,
     creatorId : adminID,
  },{
    titel: title,
    price : price,
    description: description,
    imageURL: imageURL,

  })

  res.json({
    message :"updated sucessfully",
    courseId: courseId,
  })

});  

adminRouter.get("/course/bulk" ,auth,async function(req,res){
const adminID = req.userId;

const courses = await courseModal.find({  
    creatorId : adminID
 })
 

 res.json({
   message :"your all courses",
   courses
 })



});  

module.exports ={
    adminRouter: adminRouter
}