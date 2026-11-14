import mongoose from "mongoose";

const citySchema = new mongoose.Schema({
    ID: {type: Number, required: true},
    City: {type: String, required: true},
    Lon: {type: Number, required: true},
    Lat: {type: Number, required: true}
});

const City = mongoose.model("City", citySchema);

export default City;