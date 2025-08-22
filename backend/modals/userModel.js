const mongoose=require('mongoose')
const schema = new mongoose.Schema(
    {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["pending", "completed","due"], default: 'pending' },
    date: { type: Date, required: true, default: Date.now },
    endDate: { type: Date },
    }
)
const userModal = mongoose.model('Task', schema)
module.exports = userModal