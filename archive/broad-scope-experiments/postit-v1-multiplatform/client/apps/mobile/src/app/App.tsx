/* eslint-disable jsx-a11y/accessible-emoji */

import { Button } from 'react-native';
import { BottomTabs } from '@client/mobile/ui';
import { NavigationContainer } from '@react-navigation/native';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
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

export const App = () => {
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
    <NavigationContainer>
      <Button title="Sign up" onPress={() => handleCreateUser} />
      <Button title="Sign in" onPress={() => handleSignIn} />
      <BottomTabs />
    </NavigationContainer>
  );
};

export default App;
