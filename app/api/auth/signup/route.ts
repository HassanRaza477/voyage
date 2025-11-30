// app/api/auth/signup/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { fullName, email, password } = await request.json();

    // Basic validation
    if (!fullName || !email || !password) {
      return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
    }

    // In a real application, you would:
    // 1. Validate the data more thoroughly (e.g., password strength, email format)
    // 2. Hash the password securely using a library like bcrypt
    console.log('TODO: Hash password before saving.');
    // const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Save the new user to your database
    const newUser = {
      id: Date.now().toString(), // Simulate a new user ID
      fullName,
      email,
      // password: hashedPassword,
    };
    console.log('Simulating: a new user created and saved to database:', newUser);

    // 4. Create a session for the user (e.g., using JWT or another session strategy)
    console.log('TODO: Create a user session.');


    // For now, just return a success message
    return NextResponse.json({ message: 'User created successfully', user: { id: newUser.id, fullName: newUser.fullName, email: newUser.email } }, { status: 201 });

  } catch (error) {
    console.error('Signup API Error:', error);
    return NextResponse.json({ message: 'An unexpected error occurred' }, { status: 500 });
  }
}
