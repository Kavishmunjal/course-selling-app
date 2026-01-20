const  mongoose  = require("mongoose");
const course = require("./routes/course");
const Schema = mongoose.Schema;
const ObjectID = mongoose.Types.ObjectId


const usersSchema = Schema({
    email : {type:String,unique:true},
    password : String,
    firstname : String,
    lastname : String
});

const adminSchema = Schema({
    email : {type:String,unique:true},
    password : String,
    firstname : String,
    lastname : String,
});

const courseSchema = Schema({
 title : String,
discription : String , 
price : Number,
imageURL : String,
creatorId : ObjectID
});

const purchaseSchema = Schema({
userId : ObjectID,
 courseId : ObjectID
})

const userModal = mongoose.Model("user", usersSchema);
const adminModal = mongoose.Model("admin", adminSchema);
const purchaseModal = mongoose.Model("purchase", purchaseSchema);
const courseModal = mongoose.Model("course", courseSchema);

module.exports={
    userModal,
    adminModal,
    purchaseModal,
    courseModal
}


