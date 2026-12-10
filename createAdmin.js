
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

dotenv.config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "admin@smartcity.com";
        const password = "Admin@123";

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin account already exists!");
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name: "Smart City Admin",
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully!");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
