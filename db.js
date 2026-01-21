const  mongoose  = require("mongoose");
const course = require("./routes/course");
const Schema = mongoose.Schema;
const ObjectID = mongoose.Types.ObjectId



const usersSchema = new Schema({
    email : {type:String,unique:true},
    password : String,
    firstname : String,
    lastname : String
});

const adminSchema = new Schema({
    email : {type:String,unique:true},
    password : String,
    firstname : String,
    lastname : String,
});

const courseSchema = new Schema({
 title : String,
discription : String , 
price : Number,
imageURL : String,
creatorId : ObjectID
});

const purchaseSchema = new Schema({
userId : ObjectID,
 courseId : ObjectID
})

const userModal = mongoose.model("user", usersSchema);
const adminModal = mongoose.model("admin", adminSchema);
const purchaseModal = mongoose.model("purchase", purchaseSchema);
const courseModal = mongoose.model("course", courseSchema);

module.exports={
    userModal,
    adminModal,
    purchaseModal,
    courseModal
}


