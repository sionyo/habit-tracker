const mongoose = require('mongoose')

const habitSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "habit name is required"],
        trim: true,
        maxlength: [100, "habit name can not exceed 100"]
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'description can not exceed 500']
    },
    completed: {
        type: Boolean,
        default: false
    },
    streak: {
        type: Number,
        default:0
    }
},{
    timestamps: true
})

module.exports = mongoose.model('Habit', habitSchema);