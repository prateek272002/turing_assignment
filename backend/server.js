const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const milestones = [];

app.get('/milestones', (req, res) => {
    res.status(200).json(milestones);
});

app.post('/milestones', (req, res) => {
    const { title, category } = req.body;
    console.log('Received milestone:', req.body);
    if (!title || title.length < 3) {
        return res.status(400).json({ error: 'Title must be at least 3 characters long.' });
    }

    if (!category || !['Work', 'Personal', 'Health'].includes(category)) {
        return res.status(400).json({ error: 'Category must be one of Work, Personal, or Health.' });
    }

    const newMilestone = { id: milestones.length + 1, title, category };
    milestones.push(newMilestone);
    res.status(201).json(newMilestone);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
