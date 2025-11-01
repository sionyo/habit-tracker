const Habit = require('../models/Habit');

const getHabits = async (req, res) => {
    try {
        const habits = await Habit.find().sort({ createdAt:-1 });
        res.status(200).json({
            success:true,
            count: habits.length,
            data: habits
        });
    } catch(error) {
        res.status(500).json({
            sucess: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const getHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);
        if(!habit) {
            return res.status(404).json({
                success: false,
                message: 'Habit not found'
            });
        }

        res.status(200).json({
            success: true,
            data: habit
        });
    } catch (error) {
        res.status(500).json({
            successs:false,
            message: 'Server ERror',
            error: error.message
        })
    }
}

const createHabit = async (req, res) => {
    try {
        const {name, description} = req.body;

        if(!name || !description) {
            return res.status(400).json({
                success:false,
                message:'habit name and description required'
            });
        } 

        const habit = await Habit.create ({
            name,
            description
        });

        res.status(201).json({
            success: true,
            data: habit
        })
    } catch(error) {
        res.status(400).json({
            sucess:false,
            message: 'Error creating habit',
            error: error.message
        });
    }
};

const updateHabit = async (req,res) => {
    try {
        const {name, description, completed, streak} = req.body;

        const habit = await Habit.findByIdAndUpdate(req.params.id,
            {name, description, completed, streak},
            {new: true, runValidators: true}
        );

        if(!habit) {
            return res.status(404).json({
                success: false,
                message: 'Habit not found'
            });
        }

        res.status(200).json({
            success: true,
            data: habit
        });
    } catch(error) {
        res.status(400).json({
            success: false,
            message: 'Error updating habit',
            error: error.message
        })
    }
}

const deleteHabit = async (req,res) => {
    try {
        const habit = await Habit.findByIdAndDelete(req.params.id)

        if(!habit) {
            return res.status(404).json({
                success: false,
                message: 'Habit not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Habit deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {
    getHabits,
    getHabit,
    createHabit,
    updateHabit,
    deleteHabit
};