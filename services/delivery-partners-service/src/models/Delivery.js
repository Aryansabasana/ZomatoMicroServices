const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema(
    {
        delivery_id : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Restaurant",
            required : true,
            
        },
        
        order_id : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Restaurant",
            required : true
        },

        partner_id : {
            
        }
    }
)