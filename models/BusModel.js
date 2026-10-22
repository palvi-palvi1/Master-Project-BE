import mongoose from 'mongoose';


const busSchema = new mongoose.Schema({
    origin: {type: String, required: true},
    destination: {type: String, required: true},
    operator_name: {type: String, required: true},
    operator_type: {type: String, enum: ['HRTC', 'Private'], required: true},
    departureTime: {type: String, required: true},
    arrivalTime: {type: String, required: true},
    fare: {type: Number, required: true},
    distanceKM: {type: Number, required: true},
    travelTime: {type: String, required: true},
    road: {type: String, required: true},
}, {
    timestamps: true,
});
const Bus = model('Bus', busSchema);
export default Bus;