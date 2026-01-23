const {Router} = require("express");
const courseRouter = Router();
const {courseModal, purchaseModal} = require("../db")
const {auth} = require("./users")

courseRouter.post("/purchase" , auth , async function(req,res){
const {userId , courseId} = req.body;

await purchaseModal.create({
    userId,
    courseId
})

res.json({
    message : "course has been purchases"
})

})

courseRouter.get("/preview" , async function(req,res){
const course = await courseModal.find({

})

res.json({
    course
})

})

module.exports = {
 courseRouter : courseRouter
}