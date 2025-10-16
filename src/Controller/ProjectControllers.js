import { Client } from "../Model/Client.js"
import { Project } from "../Model/Project.js"


export const AddProject = async (req, res) =>{
    try {
        const { title, description, status, client, projectimage } = req.body

            if( !title || !description || !status){
                return res.status(400).json({ message : "title, description, and status are required"})
            }

            const ExistingClient = await Client.findById(client)

            if(!ExistingClient){
                return res.status(400).json({ message : "Client not found"})
            }

            const NewProject = new Project({ title, description, status, client, projectimage })
            const ProjectAdded = await NewProject.save()
            res.status(200).json({ message : "Project added successfully", Project : ProjectAdded})
    } catch (error) {
        console.error(error);  // logs in terminal
        res.status(500).json({ message: "There is an internal error", error: error.message });
    }

}

export const GetProject = async (req, res) =>{
    try {
        const AllProject = await Project.find().populate("client", "name email photo")

            if( !AllProject || AllProject.length === 0 ){
                return res.status(400).json({ message : "There is no Project "})
            }

        res.status(200).json({ message : "All Projects are fetched successfully", Projects : AllProject})
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}

export const GetProjectById = async (req, res) =>{
    try {
        const GetProject = await Project.findById(req.params.id).populate("client", "name email photo")

            if(!GetProject){
                return res.status(404).json({ message : "Project not found"})
            }

        res.status(200).json({ message : "Project fetched successfully", Project : GetProject })
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}

export const UpdateProject = async (req, res) =>{
    try {
        const { client, name, email, photo, ...projectFields } = req.body

        const UpdatedProject = await Project.findByIdAndUpdate(req.params.id, projectFields, { new : true, runValidators : true })

            if(!UpdatedProject){
                return res.status(400).json({ message : "Project is not found" })
            }

        let UpdatedClient = null

        if( client && (name || email || photo) ){
          UpdatedClient = await Client.findByIdAndUpdate( client, { name, email, photo}, { new : true, runValidators : true })
        }

        res.status(200).json({ message : "Project updated successfully", Project : UpdatedProject, Client : UpdatedClient })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message : "There is an internal error", error: error.message })
    }

}

export const DeleteProject = async (req, res) =>{
    try {
        const DeletedProject = await Project.findByIdAndDelete(req.params.id)

        if(!DeletedProject){
            return res.status(404).json({ message : "Project is not found" })
        }
            return res.status(200).json({ message : "Project is deleted successfully", Project : DeletedProject})
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
} 