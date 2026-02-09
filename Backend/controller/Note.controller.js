const NoteModel = require('../model/note.model');

const createNote = async (req,res)=>{
          try {
                   const {title,description} = req.body;
                   
                   const newNote = await NoteModel.create({
                    title:title,
                    description:description
                   })

                   res.status(201).json({
                    success:true,
                    message:"Note created successfully",
                    newNote
                   })
                   
          } catch (error) {
                    
                    res.status(500).json({
                              success:false,
                              message:"Error creating note",
                              error:error.message
                    })

          }

}

const getAllNotes = async(req,res)=>{
          try {
                    const allNotes = await NoteModel.find({});
                    res.status(200).json({
                              success:true,
                              message:"All notes fetched successfully",
                              allNotes
                    })
          } catch (error) {
                    res.status(500).json({
                              success:false,
                              message:"Error fetching all notes",
                              error:error.message
                    })
          }
}

const deleteNote = async (req,res)=>{
          try {
                    const {id} = req.params;
                    const deletedNote = await NoteModel.findByIdAndDelete(id);
                    if(!deletedNote){
                              return res.status(404).json({
                                        success:false,
                                        message:"Note not found"
                              })
                    }
                    res.status(200).json({
                              success:true,
                              message:"Note deleted successfully",
                              deletedNote
                    })
          } catch (error) {
                   
                    res.status(500).json({
                              success:false,
                              message:"Error deleting note",
                              error:error.message
                    })
                    
          }
}

const updateNote = async (req,res)=>{
          try {
                    const {id} = req.params;
                    const {title,description} = req.body;
                    const updatedNote = await NoteModel.findByIdAndUpdate(id,{
                              title:title,
                              description:description
                    },{new:true})
                    res.status(200).json({
                              success:true,
                              message:"Note updated successfully",
                              updatedNote
                    })
                    
          } catch (error) {
                    res.status(500).json({
                              success:false,
                              message:"Error updating note",
                              error:error.message
                    })
          }
}


module.exports = {
          createNote,
          getAllNotes,
          deleteNote,
          updateNote
}