// import { Stack } from 'expo-router'

// export default function ConductorLayout() {
//   return (
//     <Stack>
//       <Stack.Screen
//         name="assign-bus-route"
//         options={{ title: 'Assign Bus Route' }}
//       />
//     </Stack>
//   )
// }

import { Stack } from 'expo-router';

export default function ConductorLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="assign-bus-route"
        options={{ title: 'Assign Bus Route' }}
      />
      <Stack.Screen
        name="generate-journey"
        options={{ title: 'Generate Journey' }}
      />
    </Stack>
  );
}

