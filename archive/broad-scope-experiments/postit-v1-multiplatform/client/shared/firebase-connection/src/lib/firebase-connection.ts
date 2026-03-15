import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  projectId: 'sample-project-id',
  projectNumber: '000000000000',
  appId: '1:000000000000:android:sampleappid000000',
  packageName: 'com.example.mobile',
  apiKey: 'REPLACE_WITH_YOUR_FIREBASE_API_KEY',
};

export const app = initializeApp(firebaseConfig);

