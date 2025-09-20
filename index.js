const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()
app.use(cors())
app.use(express.json())

const { initializeDatabase } = require("./db/db.connect")
const Events = require("./model/event.model")
initializeDatabase();

async function createEvent(newEventData){
    try{
      const event = new Events(newEventData)
      const saveEvent = await event.save()
      return saveEvent
    }
    catch(error){
      throw error
    }
  }
  
  app.post("/events", async (req, res) => {
    try{
      const savedEvent = await createEvent(req.body)
      res.status(201).json({message: "Event added successfully.", Events: savedEvent})
    }
    catch (error) {
      res.status(500).json({error: "Failed to add event"})
    }
  })



  async function readAllEvents() {
    try {
      const allEvents = await Events.find();
      return allEvents;
    } catch (error) {
      console.log("Error reading all events.", error);
    }
  }
  
  
  app.get("/events", async (req, res) => {
    try{
      const events = await readAllEvents()
      if(events.length != 0){
        res.json(events)
      } else {
        res.status(404).json({error: "No events found."})
      }
    }
    catch (error) {
      res.status(500).json({error: "Failed to fetch event."})
    }
  })

  app.get("/events/:id", async (req, res) => {
    try {
      const event = await Events.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found." });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch the event." });
    }
  });
  


const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
