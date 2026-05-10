import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import AvatarPortal from './AvatarPortal';

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      {/* Phase 2: AvatarPortal mounts Three.js canvas as a fixed overlay (z-index 9999) */}
      <AvatarPortal />
    </>
  );
}
