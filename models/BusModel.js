import mongoose from 'mongoose';


const busSchema = new mongoose.Schema({
    origin: {type: String, required: true},
    destination: {type: String, required: true},
    operatorName: {type: String, required: true},
    operatorType: {type: String, enum: ['HRTC', 'Private'], required: true},
    departureTime: {type: String, required: true},
    arrivalTime: {type: String, required: true},
    fare: {type: Number, required: true},
    distanceKm: {type: Number, required: true},
    travelTime: {type: String, required: true},
    road: {type: String, required: true},
    busType: {type: String, required: true},
}, {
    timestamps: true,
});
const Bus = mongoose.model('Bus', busSchema);
export default Bus;