import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    diagonsedwith:{
        type: String,
        required: true,
    },
    address:{
        type: String,
        required: true,
    },
    age:{
        type: Number,
        required: true,
    },
    bloodGroup:{
        type: String,
        required: true,
        enum:['A+','A-','B+','B-','AB+','AB-','O+','O-'],
    },
    gender:{
        type: String,
        required: true,
        enum:['Male','Female','Other'],
    },
    mobileNumber:{
        type: String,
        required: true,
        match: /^[0-9]{10}$/,
    },
    dob:{
        type: Date,
        required: true,
    },
    admittedIn:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
    },
},{timestamps: true});

export const Patient = mongoose.model("Patient",patientSchema);