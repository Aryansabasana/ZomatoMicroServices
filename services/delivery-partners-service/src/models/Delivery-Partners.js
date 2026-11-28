const mongoose = require("mongoose");

const partnersSchema = new mongoose.Schema(
    {
        partner_id: {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Restaurant",
            required : true
        },

        name : {
            type : String,
            required : true,
            trim : true
        },

        phone : {
            type : Number,
            required : true,
        },

        availabilityStatus : {
            type : String,
            default : "INACTIVE"

        }
    }
)