import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { email, password, role, organization } = await req.json();
    await connectDB();

    // Backend Enforcement for CUNY Email
    if ((role === 'student' || role === 'staff') && !email.toLowerCase().endsWith('cuny.edu')) {
      return NextResponse.json(
        { error: "Access Denied: Please use your official @cuny.edu email." }, 
        { status: 403 }
      );
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return NextResponse.json({ error: "Email already in use" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      email,
      password: hashedPassword,
      role,
      organization: role === 'external' ? organization : null,
      status: 'pending' // Default status for background check
    });

    return NextResponse.json({ message: "Registration successful" }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}