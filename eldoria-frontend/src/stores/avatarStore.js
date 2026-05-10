import { create } from 'zustand';

// Phase 2 stub — DO NOT implement Phase 2 logic here yet
// Phase 2: This store will drive the 3D AI Avatar overlay (Three.js canvas)
// The AvatarPortal in App.jsx will listen to this store and mount the canvas

const useAvatarStore = create(() => ({
  isActive: false,        // Whether avatar is visible
  currentRoute: null,     // Current route, avatar listens to navigate
  avatarMessage: null,    // Message to display/speak
}));

export default useAvatarStore;
