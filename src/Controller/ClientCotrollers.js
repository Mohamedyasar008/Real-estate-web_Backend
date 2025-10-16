import { Client } from "../Model/Client.js"

export const AddClient = async (req, res) =>{
    try {
        const { name, profession, number, email, budget, location, purpose, need, status, photo, propertyImage, expectation } = req.body

        if( !name || !number || !email || !budget || !location || !purpose || !expectation){
            return res.status(400).json({ message : "Missing fields must be Filled"})
        }

        const ExistingEmail = await Client.findOne({ email })
        if(ExistingEmail){
            return res.status(400).json({ message : "Client with this email already exists"})
        }

        const NewClient = new Client ({ name, profession, number, email, budget, location, purpose, need, status, photo, propertyImage, expectation })
        const ClientAdded = await NewClient.save()
        res.status(201).json({ message : "New Client Added", ClientAdded})
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}

export const GetClient = async (req, res) =>{
    try {
        const AllClients = await Client.find()

            if(!AllClients || AllClients.length === 0){
                return res.status(404).json({ message : "There is no Client registered"})
            }

        res.status(200).json({ message : "All Clients fetched successfully", AllClients})
    } catch (error) {
        res.status(500).json({ message : "There is an Internal error"})
    }
}

export const GetClientById = async (req, res) =>{
    try {
        const GetClient = await Client.findById(req.params.id)

            if(!GetClient){
                return res.status(404).json({ message : "Client not Found"})
            }

        res.status(200).json({ message : "Client fetched successfully", Client : GetClient })
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}

export const UpdateClient = async (req, res) =>{
    try {
        const { id } = req.params
        const UpdatedClient = await Client.findByIdAndUpdate( id, req.body, { new : true, runValidators : true})

        if(!UpdatedClient){
            return res.status(404).json({ message : "Client is not found"})
        }
            res.status(200).json({ message : "Client updated successfully", Client : UpdatedClient})
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}

export const DeleteClient = async (req, res) =>{
    try {
        const { id } = req.params
        const deletedClient = await Client.findByIdAndDelete( id )
            if(!deletedClient){
                return res.status(404).json({ message : "CLient not found"})
            }
                res.status(200).json({ message : "Client successfully deleted", client : deletedClient})
    } catch (error) {
        res.status(500).json({ message : "There is an internal error"})
    }
}
