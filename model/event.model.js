const mongoose = require("mongoose")

const eventSchema = new mongoose.Schema({
    eventName: {
        type: String,
        required: true
    },
    eventMode: [
        {
            type: String,
            enum: ['Online', 'Offline']
        }
    ],
    eventPosterUrl: {
        type: String,
        required: true
    },
    startDate: {
        type: String,
        required: true
    },
    endDate: {
        type: String,
        required: true
    },
    hostName: {
        type: String,
        required: true
    },
    details: {
        type: String,
        required: true
    },
    dressCode: String,
    ageLimit: String,
    eventTags: {
        type: String,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    address:{
        place: String,
        city: String,
        state: String,
        zipCode: Number
    },
    ticketPrice: Number,
    speaker: [
        {
            speakerName: {
                type: String,
                required: true
            },
            speakerDesignation: {
                type: String,
                required: true
            },
            speakerImage: {
                type: String,
                required: true
            }
        }
    ]

})
const Event = mongoose.model("Event", eventSchema)
module.exports = Event;