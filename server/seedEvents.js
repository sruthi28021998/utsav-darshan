import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Event from "./models/Event.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const admin = await User.findOne({ role: "admin" });
if (!admin) {
  console.log("Run npm run seed first to create the admin");
  process.exit();
}

const events = [
  { name: "Hornbill Festival", city: "Kohima", state: "Nagaland", location: "Naga Heritage Village, Kisama", lat: 25.6317, lng: 94.1245, category: "Festival", startDate: "2026-12-01", endDate: "2026-12-10", description: "Festival of festivals showcasing the traditions, dances and food of the Naga tribes.", significance: "Brings together all Naga tribes to preserve and celebrate their cultural heritage." },
  { name: "Konark Dance Festival", city: "Konark", state: "Odisha", location: "Sun Temple Open Air Auditorium", lat: 19.8876, lng: 86.0945, category: "Cultural Program", startDate: "2026-12-12", endDate: "2026-12-16", description: "Classical dance performances staged against the backdrop of the Sun Temple.", significance: "Celebrates Odissi and other classical Indian dance forms at a UNESCO World Heritage Site." },
  { name: "Margazhi Music Season", city: "Chennai", state: "Tamil Nadu", location: "The Music Academy, Mylapore", lat: 13.0418, lng: 80.2589, category: "Cultural Program", startDate: "2026-12-15", endDate: "2027-01-15", description: "A month of Carnatic music and Bharatanatyam concerts across the city's sabhas.", significance: "A centuries-old tradition tied to the Tamil month of Margazhi." },
  { name: "Kolkata Christmas Festival", city: "Kolkata", state: "West Bengal", location: "Park Street", lat: 22.553, lng: 88.352, category: "Fair", startDate: "2026-12-20", endDate: "2026-12-31", description: "Lights, carols, food stalls and street performances along Park Street.", significance: "Reflects the city's multicultural character and its Anglo-Indian heritage." },
  { name: "Pongal Celebrations", city: "Madurai", state: "Tamil Nadu", location: "Meenakshi Amman Temple", lat: 9.9195, lng: 78.1193, category: "Festival", startDate: "2027-01-14", endDate: "2027-01-17", description: "Harvest festival with kolams, traditional cooking, bull-taming events and temple rituals.", significance: "Thanksgiving to the Sun God and farmers for the harvest." },
  { name: "International Kite Festival", city: "Ahmedabad", state: "Gujarat", location: "Sabarmati Riverfront", lat: 23.036, lng: 72.571, category: "Festival", startDate: "2027-01-14", endDate: "2027-01-15", description: "Thousands of colourful kites fill the sky for Uttarayan.", significance: "Marks Makar Sankranti and the sun's northward journey." },
  { name: "Magh Mela", city: "Prayagraj", state: "Uttar Pradesh", location: "Triveni Sangam", lat: 25.4283, lng: 81.887, category: "Mela", startDate: "2027-01-03", endDate: "2027-02-12", description: "Pilgrims gather for holy dips, satsangs and cultural programs on the riverbank.", significance: "One of the oldest annual pilgrimages, held at the confluence of three rivers." },
  { name: "Jaipur Literature Festival", city: "Jaipur", state: "Rajasthan", location: "Diggi Palace", lat: 26.906, lng: 75.8029, category: "Cultural Program", startDate: "2027-01-21", endDate: "2027-01-25", description: "Authors, poets and thinkers from India and abroad in talks and discussions.", significance: "Promotes literature and cultural dialogue across languages." },
  { name: "Rann Utsav", city: "Kutch", state: "Gujarat", location: "Dhordo Tent City", lat: 23.8333, lng: 69.6833, category: "Festival", startDate: "2026-12-05", endDate: "2027-02-20", description: "Folk music, handicrafts and local cuisine at the white salt desert.", significance: "Showcases Kutchi art, craft and community traditions." },
];

for (const e of events) {
  const { name, startDate, endDate, ...rest } = e;
  await Event.updateOne(
    { name },
    {
      $setOnInsert: {
        ...rest,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status: "approved",
        contributor: admin._id,
        views: Math.floor(Math.random() * 40) + 5,
        saves: Math.floor(Math.random() * 10),
      },
    },
    { upsert: true }
  );
}
console.log("Sample events added");
process.exit();