import { adminAuth } from './src/lib/firebase-admin.ts';

async function createUser() {
  try {
    const user = await adminAuth.createUser({
      email: 'a.s.elhussieny@gmail.com',
      password: 'Aa123456789',
    });
    console.log('Successfully created new user:', user.uid);
  } catch (error) {
    console.error('Error creating new user:', error);
  }
}

createUser();
