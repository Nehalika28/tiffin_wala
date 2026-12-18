
import express, { Request, Response } from "express";
import cors from "cors";
import "dotenv/config"
import bcrypt from "bcrypt"
import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg"
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!
});
const prisma = new PrismaClient({ adapter });


const app = express();

app.use(cors());
app.use(express.json());

interface SignupConsumerBody {
    name: string;
    email: string;
    number: string;
    password: string;
    confirm_password: string;
}

app.post(
    "/signup_consumer",
    async (
        req: Request<{}, {}, SignupConsumerBody>,
        res: Response
    ) => {
        const {
            name,
            email,
            number,
            password,
            confirm_password
        } = req.body;

        try {
            if (
                !name ||
                !email ||
                !number ||
                !password ||
                !confirm_password
            ) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }

            if (password !== confirm_password) {
                return res.status(400).json({
                    message: "Password and confirm password must be same"
                });
            }
            const user = await prisma.consumer.findFirst({
                where: {
                    OR: [
                        { email: email },
                        { number: number }
                    ]
                }
            });

            if (user) {
                return res.status(409).json({
                    message: "Email or mobile number already registered"
                });
            }
            const hashedpassword=await bcrypt.hash(password,10)
            const consumer=await prisma.consumer.create({
                data:{
                    name,
                    email,
                    number,
                    password:hashedpassword
                }
            })
             console.log(consumer)
            return res.status(200).json({
                message: "Consumer created suffessfully"
            });

        } catch (error) {
            console.log(error);

            return res.status(500).json({
                message: "Something went wrong"
            });
        }
    }
);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
