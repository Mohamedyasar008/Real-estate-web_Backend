import { Appointment } from "../Model/Appointment.js";
import { Client } from "../Model/Client.js";
import { Project } from "../Model/Project.js";

// Create Appointment
export const CreateAppointment = async (req, res) => {
  try {
    const { clientId, name, email, phone, projectId, preferredDate, preferredTime, message } = req.body;

    let client = null;

    // Handles existing client
    if (clientId) {
      client = await Client.findById(clientId);
      if (!client) {
        return res.status(400).json({ message: "Client not found" });
      }
    } 
    // Handles new client
    else if (name && email) {
      client = new Client({ name, email, phone });
      await client.save();
    } 
    else {
      return res.status(400).json({ message: "Client information is required" });
    }

    // Checks if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(400).json({ message: "Project not found" });
    }

    // Create appointment
    const appointment = new Appointment({
      client: client._id,
      project: project._id,
      preferredDate,
      preferredTime,
      message,
    });

    await appointment.save(); // will throw error if slot is already booked

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {

    // Handle unique index violation (duplicate slot)
    if (error.code === 11000) {
      return res.status(409).json({ message: "This time slot is already booked" });
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
