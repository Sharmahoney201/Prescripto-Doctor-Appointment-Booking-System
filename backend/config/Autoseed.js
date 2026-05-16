/**
 * Autoseed.js
 *
 * Auto-seeds 15 doctors with real images into MongoDB on server start.
 * Only runs if the doctors collection is empty — safe to restart anytime.
 *
 * Images live in: backend/assets/doc1.png … doc15.png
 */

import { v2 as cloudinary } from "cloudinary";
import { createReadStream } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import doctorModel from "../models/doctorModel.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Images are now in backend/assets/ — same repo, no cross-folder dependency
const IMAGES_DIR = resolve(__dirname, "../assets");

const DOCTORS_DATA = [
  {
    name: "Dr. Richard James",
    image: "doc1.png",
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "17th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Emily Larson",
    image: "doc2.png",
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 60,
    address: { line1: "27th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Sarah Patel",
    image: "doc3.png",
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 30,
    address: { line1: "37th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Christopher Lee",
    image: "doc4.png",
    speciality: "Pediatricians",
    degree: "MBBS",
    experience: "2 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 40,
    address: { line1: "47th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Jennifer Garcia",
    image: "doc5.png",
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "57th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Andrew Williams",
    image: "doc6.png",
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "57th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Christopher Davis",
    image: "doc7.png",
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "17th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Timothy White",
    image: "doc8.png",
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 60,
    address: { line1: "27th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Ava Mitchell",
    image: "doc9.png",
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 30,
    address: { line1: "37th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Jeffrey King",
    image: "doc10.png",
    speciality: "Pediatricians",
    degree: "MBBS",
    experience: "2 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 40,
    address: { line1: "47th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Zoe Kelly",
    image: "doc11.png",
    speciality: "Gastroenterologist",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "57th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Patrick Harris",
    image: "doc12.png",
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "57th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Chloe Evans",
    image: "doc13.png",
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "17th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Ryan Martinez",
    image: "doc14.png",
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 60,
    address: { line1: "27th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
  {
    name: "Dr. Amelia Hill",
    image: "doc15.png",
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 30,
    address: { line1: "37th Cross, Richmond", line2: "Circle, Ring Road, London" },
  },
];

const uploadToCloudinary = (imagePath) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "image", folder: "prescripto/doctors" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    createReadStream(imagePath).pipe(stream);
  });

const autoSeedDoctors = async () => {
  try {
    // Configure Cloudinary here so this function is self-contained
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    const count = await doctorModel.countDocuments();
    if (count > 0) {
      console.log(`🌱 Seed skipped — ${count} doctor(s) already in database.`);
      return;
    }

    console.log("🌱 No doctors found — starting auto-seed...");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      process.env.SEED_DOCTOR_PASSWORD || "Doctor@12345",
      salt
    );

    let seeded = 0;

    for (const doc of DOCTORS_DATA) {
      try {
        const imagePath = resolve(IMAGES_DIR, doc.image);
        const imageUrl = await uploadToCloudinary(imagePath);

        await doctorModel.create({
          name: doc.name,
          email: `${doc.name.toLowerCase().replace(/\s+/g, ".").replace("dr.", "dr")}.${seeded + 1}@prescripto.com`,
          password: hashedPassword,
          image: imageUrl,
          speciality: doc.speciality,
          degree: doc.degree,
          experience: doc.experience,
          about: doc.about,
          fees: doc.fees,
          address: doc.address,
          available: true,
          date: Date.now(),
          slots_booked: {},
        });

        console.log(`  ✅ Seeded: ${doc.name}`);
        seeded++;
      } catch (err) {
        console.error(`  ❌ Failed to seed ${doc.name}:`, err.message);
      }
    }

    console.log(`🎉 Auto-seed complete — ${seeded}/${DOCTORS_DATA.length} doctors added.`);
  } catch (err) {
    console.error("⚠️  Auto-seed error (server still running):", err.message);
  }
};

export default autoSeedDoctors;