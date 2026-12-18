const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
    orderCode :{type:String, required:true},
    customer:{type:String, required:true},
    item:{type:String, required:true},
    payment:{type:String, required:true},
    total:{type:Number, required:true},
    desc:{type:String},
    status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default:"accepted"
        }
    },
    {
        timestamps: true
    }
)

const orderModel = mongoose.model("orders", orderSchema);

module.exports = orderModel;