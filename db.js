const  mongoose  = require("mongoose");
const course = require("./routes/course");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;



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
    title: String,
    description: String,
    price: Number,
    imageUrl: String,
    creatorId: ObjectId
});
  

const purchaseSchema = new Schema({
userId : ObjectId,
 courseId : ObjectId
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


