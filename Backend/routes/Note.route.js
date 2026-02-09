const {createNote , getAllNotes, deleteNote , updateNote} = require('../controller/Note.controller');
const router = require('express').Router();


router.post('/note',createNote);
router.get('/note',getAllNotes);
router.put('/note/:id',updateNote);
router.delete('/note/:id',deleteNote);
module.exports = router;