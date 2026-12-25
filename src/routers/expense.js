const express = require('express');
const Expense = require('../models/expense');
const auth = require('../middleware/auth');

const router = new express.Router();

router.post('/expenses', auth, async (req, res) => {
    const expense = new Expense({
        ...req.body,
        owner: req.user._id
    });

    try {
        await expense.save();
        res.status(201).send(expense);
    } catch (e) {
        res.status(400).send(e.message);
    }
});

router.get('/expenses', auth, async (req, res) => {
    try {
        const expenses = await Expense.find({ owner: req.user._id });
        res.send(expenses);
    } catch (e) {
        res.status(500).send(e);
    }
});

router.get('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOne({ _id: req.params.id, owner: req.user._id });
        if (!expense) {
            return res.status(404).send({ error: 'Expense not found' });
        }
        res.send(expense);
    } catch (e) {
        res.status(500).send(e);
    }
});

router.patch('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).send({ error: 'Expense not found' });
        }

        res.send(expense);
    } catch (e) {
        res.status(400).send(e.message);
    }
});

router.delete('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
        if (!expense) {
            return res.status(404).send({ error: 'Expense not found' });
        }
        res.send(expense);
    } catch (e) {
        res.status(500).send(e);
    }
});

module.exports = router;