import { connect } from "@/dbConfig/dbConfig"
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

connect();

export async function POST(request: NextRequest) {
    try{
        const reqBody = await request.json();
        const { email, password } = reqBody;

        console.log("Request Body:", reqBody);
        // Check if the user exists
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return NextResponse.json({ message: "User does not exist" }, { status: 404 });
        }

        // Check if the password is correct
        const isMatch = await bcryptjs.compare(password, existingUser.password);
        if (!isMatch) {
            return NextResponse.json({ message: "Invalid password" }, { status: 401 });
        }

        const tokenData = {
            id: existingUser._id,
            email: existingUser.email,
            username: existingUser.username
        };

        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: "1d" });

        const response = NextResponse.json({ message: "Login successful" ,success:true});

        response.cookies.set("token", token, {
            httpOnly: true,
        });

        // If everything is correct, return a success response
        return response;
    }catch(error: any) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
}