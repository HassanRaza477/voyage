import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { generateToken } from '@/lib/jwt';
import { UserService } from '@/models/UserService';

export async function POST(request: NextRequest) {
  try {
    console.log('🔧 Login API called');
    
    const { email, password } = await request.json();

    // Validation
    if (!email?.trim() || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    console.log('📡 Connecting to database...');
    const { db } = await connectToDatabase();
    console.log('✅ Database connected');

    // Find user
    console.log('🔍 Finding user:', email.toLowerCase());
    const user = await db.collection('users').findOne({ 
      email: email.toLowerCase().trim() 
    });
    
    if (!user) {
      console.log('❌ User not found:', email);
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Check password
    console.log('🔐 Checking password...');
    const isPasswordValid = await UserService.comparePassword(password, user.password);
    if (!isPasswordValid) {
      console.log('❌ Invalid password for:', email);
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Generate token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    });

    // User response without password
    const userResponse = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt
    };

    console.log('🎉 Login successful for:', user.email);

    return NextResponse.json({
      message: 'Login successful',
      user: userResponse,
      token
    }, {
      headers: {
        'Content-Type': 'application/json',
      }
    });

  } catch (error: any) {
    console.error('💥 Login error:', error);

    return NextResponse.json(
      { error: 'Login failed. Please try again.' },
      { status: 500 }
    );
  }
}