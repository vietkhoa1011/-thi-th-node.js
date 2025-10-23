    
import mogoose from "mongoose";

const courseSchema = new mogoose.Schema({
    courseName: {
        type: String,
        required: true,
    },
    views : {
        type: Number,
        default: 0,
    },
    thumbnail : {
        type: String,
        required: true,
    },
    note : {
        type : String,
        optional: true,
    },
    category : {
        type: String,
        required: true,
    },
    createdAt : {
        type: Date,
        default: Date.now,
    },
});
const Course = mogoose.model("Course", courseSchema);
export default Course;

