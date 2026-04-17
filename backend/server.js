const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://pranavamali05_db_user:pranav@cluster0.k4wle0w.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Note = mongoose.model("Note", { text: String });

app.post('/api/notes', async (req, res) => {
    const note = new Note({ text: req.body.text });
    await note.save();
    res.json(note);
});

app.get('/api/notes', async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

app.delete('/api/notes/:id', async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));
