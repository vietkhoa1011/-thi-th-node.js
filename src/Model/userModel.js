import mogoose from "mongoose";

const courseSchema = new mogoose.Schema({
    email : {
        type : String,
        required: true,
        unique: true,
    },
    password : {
        type : String,
        required: true,
    },
    role : {
        type : String,
        enum: ["user", "admin"],
        default: "user",
    }
});
const User = mogoose.model("User", courseSchema);
export default User;