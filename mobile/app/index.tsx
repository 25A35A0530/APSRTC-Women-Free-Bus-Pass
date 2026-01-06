// // app/index.tsx
// import { useEffect } from 'react';
// import { useRouter } from 'expo-router';

// export default function Index() {
//   const router = useRouter();

//   useEffect(() => {
//     router.replace('/register/Step1');
//   }, []);

//   return null; // or a loading spinner if you want
// }

// app/index.tsx
// import { useEffect } from 'react';
// import { useRouter } from 'expo-router';

// export default function Index() {
//   const router = useRouter();

//   useEffect(() => {
//     // Redirect directly to the conductor assign bus route page
//     router.replace('/conductor/assign-bus-route');
//     router.replace('/register/Step1');
//     router.replace('/conductor/generate-journey');
//     router.replace('/conductor/TempRegister');
//     router.replace('/conductor/sosscreen');
//     router.replace('/conductor/complaint');
//   }, []);

//   return null;
// }

import { useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to welcome page on app start
    router.replace('/welcome');
  }, []);

  return null;
}
