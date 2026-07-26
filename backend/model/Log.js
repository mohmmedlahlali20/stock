import mongoose from "mongoose";



const logSchema = new mongoose.Schema(

    {
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        action: {
            type: String,
            required: true,
        },
        resource: {
            type: String,
            required: true
        },
        details: {
            type: Object,
        },
        ipAdress: {
            type: String
        }
    },
    { timestamps: true }

)

const Log = mongoose.model("Log", logSchema);

export default Log;