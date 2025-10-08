import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        trim:true,
        required:true,
        minlength: 3,
    },
    email:{
        type: String,
        required:true,
        unique:true,
    },
    password:{
        type: String,
        required:true,
        minlength: 3,
    },
    username:{
        type: String,
        minlength: 3,
    },
    profilePic: {
        type: String,
        required:true
    },
    dob: {
        type: Date
    },
    address: {
        type: String
    },
    phone: {
        type: Number,
        min:1000000000,
        max:9999999999
    }
},{timestamps: true});



userSchema.pre('save', async function (next) {
    if(!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

const User = mongoose.model( 'User' ,userSchema)

export default User;


