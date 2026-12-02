import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Club from './models/Club.js';
import Event from './models/Event.js';
dotenv.config();
await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campusclubconnect');
await Club.deleteMany({});
await Event.deleteMany({});
await Club.insertMany([
 { name:'Tech Innovators', college:'Northview College', category:'Technology', description:'Build, learn and prototype together.' },
 { name:'Cultural Collective', college:'Northview College', category:'Cultural', description:'Celebrate art, music and culture.' },
 { name:'Green Campus Club', college:'Lakeside Institute', category:'Environment', description:'Create a cleaner, greener campus.' },
 { name:'Design Society', college:'Lakeside Institute', category:'Design', description:'Explore design, creativity and visual thinking.' }
]);
await Event.insertMany([
 { title:'Campus Hack Day', club:'Tech Innovators', college:'Northview College', date:'2027-01-15', location:'Innovation Lab', description:'A friendly day of building ideas.' },
 { title:'Intercollege Cultural Meet', club:'Cultural Collective', college:'Northview College', date:'2027-01-22', location:'Main Auditorium', description:'Performances and creative showcases.' }
]);
console.log('Sample clubs and events added.');
await mongoose.disconnect();
