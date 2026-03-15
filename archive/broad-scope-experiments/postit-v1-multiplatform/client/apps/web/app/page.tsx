"use client"
import {HomeScreen} from "@client/web/ui"
import { TagProvider } from "@client/web/context"
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from 'firebase/auth';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  projectId: 'sample-project-id',
  projectNumber: '000000000000',
  appId: '1:000000000000:android:sampleappid000000',
  packageName: 'com.example.mobile',
  apiKey: 'REPLACE_WITH_YOUR_FIREBASE_API_KEY',
};

const firebase = initializeApp(firebaseConfig);


export default function Home() {

  const auth = getAuth(firebase);

  onAuthStateChanged(auth, (user) => {
    console.log('User state changed', user);
  });

  const handleCreateUser = async (email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      console.log('Sign Up', user);
      return user;
    } catch (error) {
      const errorCode = (error as { code: string }).code;
      const errorMessage = (error as { message: string }).message;
      throw new Error(`Error creating user: ${errorMessage}`);
    }
  };
  const handleSignIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      console.log('Sign In', user);
      return user;
    } catch (error) {
      const errorCode = (error as { code: string }).code;
      const errorMessage = (error as { message: string }).message;
      throw new Error(`Error signing in: ${errorMessage}`);
    }
  };


  return (
    <div className=" flex-1 w-full">
      <button className="p-3 border-2 rounded-md bg-slate-900 text-slate-100 m-5" onClick={()=>handleCreateUser("test2@example.com", "123abc")}>Sign Up</button>
      <button className="p-3 border-2 rounded-md bg-slate-900 text-slate-100 m-5" onClick={()=>handleSignIn("test@example.com", "123abc")}>Sign In</button>

      <TagProvider>
        <HomeScreen />
      </TagProvider>

    </div>
  
  );
}
