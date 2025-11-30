import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { generateToken } from '@/lib/jwt';
import { UserService } from '@/models/UserService';

export async function POST(request: NextRequest) {
  try {
    console.log('🔧 Register API called');
    
    const { name, email, password } = await request.json();

    // Basic validation
    if (!name?.trim() || !email?.trim() || !password) {
      console.log('❌ Validation failed: Missing fields');
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    console.log('📡 Connecting to database...');
    const { db } = await connectToDatabase();
    console.log('✅ Database connected');

    // Check if user already exists
    const existingUser = await db.collection('users').findOne({ 
      email: email.toLowerCase().trim() 
    });
    
    if (existingUser) {
      console.log('❌ User already exists:', email);
      return NextResponse.json(
        { error: 'User already exists with this email address' },
        { status: 409 }
      );
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const hashedPassword = await UserService.hashPassword(password);

    // Create user
    const userData = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'user',
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    console.log('👤 Creating user in database...');
    const result = await db.collection('users').insertOne(userData);
    console.log('✅ User created with ID:', result.insertedId);

    // Generate token
    const token = generateToken({
      userId: result.insertedId.toString(),
      email: userData.email,
      role: userData.role
    });

    // User response without password
    const userResponse = {
      id: result.insertedId.toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      isVerified: userData.isVerified,
      createdAt: userData.createdAt
    };

    console.log('🎉 Registration successful for:', userData.email);

    return NextResponse.json({
      message: 'User registered successfully',
      user: userResponse,
      token
    }, { 
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      }
    });

  } catch (error: any) {
    console.error('💥 Registration error:', error);

    // Database connection error
    if (error.message.includes('Database connection failed')) {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again later.' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: 'Registration failed. Please try again.' },
      { status: 500 }
    );
  }
}