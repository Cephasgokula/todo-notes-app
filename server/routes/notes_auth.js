const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Note = require('../models/Notes');

// @route   POST api/notes
// @desc    Create a new note
// @access  Private
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }

        const newNote = new Note({
            title,
            content,
            userId: req.user.id,
        });

        const note = await newNote.save();
        res.status(201).json({ message: "Note created successfully", note });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   GET api/notes
// @desc    Get all notes for a user
// @access  Private
router.get('/', authMiddleware, async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json({ notes });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   PUT api/notes/:id
// @desc    Update a note
// @access  Private
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { title, content } = req.body;
        const noteId = req.params.id;

        let note = await Note.findById(noteId);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // Ensure the user owns the note
        if (note.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'User not authorized to update this note' });
        }

        // Update fields
        if (title) note.title = title;
        if (content) note.content = content;

        const updatedNote = await note.save();

        res.status(200).json({ message: 'Note updated successfully', note: updatedNote });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   DELETE api/notes/:id
// @desc    Delete a note
// @access  Private
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const noteId = req.params.id;
        const note = await Note.findById(noteId);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // Ensure user owns the note
        if (note.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'User not authorized to delete this note' });
        }

        await Note.findByIdAndDelete(noteId);

        res.status(200).json({ message: 'Note successfully deleted' });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;