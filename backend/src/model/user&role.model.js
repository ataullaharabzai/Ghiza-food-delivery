const mongoose = require("mongoose");
const staffSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        address: { type: String, required: true },
        role: {
            type: String,
            enum: ["admin", "owner", "manager", "staff"],
            default: "staff",
        },
        scop: { type: String, required: true },
        lastActive: { type: String, default: Date.now() },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Staff", staffSchema);