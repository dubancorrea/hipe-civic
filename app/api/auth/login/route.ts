import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // IMPORTANT: Send back the role and status!
    return NextResponse.json({ 
      message: "Login successful",
      user: {
        email: user.email,
        role: user.role,
        status: user.status
      }
    }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}