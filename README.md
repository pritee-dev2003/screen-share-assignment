# screen-share-assignment
# Screen Share Test App

A production-ready React + TypeScript application that tests browser screen sharing capability using native Web APIs. This is a frontend shortlisting assignment implementation demonstrating modern React patterns, custom hooks, and real-time media stream handling.

## Features

- **Screen Share Testing**: Request and manage screen sharing permissions with real browser APIs
- **Live Preview**: Display shared screen content in real-time with aspect ratio preservation
- **Stream Metadata**: Extract and display resolution, frame rate, and display surface information
- **Stream Lifecycle Management**: Detect when users manually stop sharing and handle cleanup properly
- **Retry Flow**: Allow users to retry after cancellation or denial without reusing old streams
- **Responsive Design**: Modern glassmorphism UI that works on all device sizes
- **Error Handling**: Distinct messages for different error states (denied, cancelled, not supported)
- **No Leaks**: Proper cleanup of media tracks and event listeners on component unmount

## Tech Stack

- **React 19.2** with TypeScript
- **Next.js 16** App Router for routing and server-side rendering
- **Tailwind CSS 4.2** for styling (utility-first, no external UI libraries)
- **Native Browser Media APIs** (no third-party screen sharing libraries)

## Project Structure

```
src/
├── hooks/
│   └── useScreenShare.ts          # Custom hook for screen sharing logic
├── components/
│   ├── Button.tsx                  # Reusable button component
│   ├── StatusBadge.tsx            # Status indicator component
│   └── VideoPreview.tsx           # Video preview and metadata display
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page
│   ├── screen-test/
│   │   └── page.tsx               # Screen test page
│   └── globals.css                # Global styles
└── README.md                      # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ (or compatible)
- A modern browser that supports `navigator.mediaDevices.getDisplayMedia` (Chrome, Firefox, Edge, Safari 13+)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd screen-share-test-app
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How It Works

### Screen Sharing Flow

1. **Home Page (`/`)**: 
   - Displays app description and feature overview
   - Checks browser support for screen sharing
   - Shows warning if unsupported
   - Provides entry point to test page

2. **Screen Test Page (`/screen-test`)**:
   - Displays current status using StatusBadge
   - User clicks "Start Screen Share" button
   - Browser displays native picker to select screen/window/tab
   - Upon selection, video stream is attached to preview element
   - Real-time metadata (resolution, FPS, display surface) is extracted and displayed
   - User can stop sharing at any time
   - If user cancels picker or denies permission, appropriate message displays

### useScreenShare Hook

The `useScreenShare` hook encapsulates all screen sharing logic:

```typescript
const {
  state,           // 'idle' | 'requesting' | 'granted' | 'cancelled' | 'denied' | 'error' | 'stopped'
  error,           // Error message if applicable
  settings,        // Stream metadata (width, height, frameRate, displaySurface)
  videoRef,        // Ref for video element
  startScreenShare,// Function to initiate screen sharing
  stopScreenShare, // Function to stop screen sharing
  isSupported,     // Boolean indicating browser support
} = useScreenShare();
```

**Key Implementation Details:**
- Uses `navigator.mediaDevices.getDisplayMedia()` with ideal 30 fps
- Attaches `MediaStream` to video element for live preview
- Extracts track settings using `track.getSettings()`
- Listens to `track.onended` to detect manual stream termination
- Properly cleans up all tracks on component unmount
- Handles all error types (NotAllowedError, AbortError, etc.)

### Components

- **Button**: Primary and secondary variants with loading state and disabled handling
- **StatusBadge**: Visual indicator showing current state with animated pulsing dot
- **VideoPreview**: Video element with overlay and metadata grid display

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ | Full support since v72 |
| Firefox | ✅ | Full support since v66 |
| Safari | ✅ | Full support since v13 |
| Edge | ✅ | Full support since v79 |
| Mobile Safari | ❌ | Not supported on iOS |
| Chrome Android | ⚠️ | Limited support, varies by device |
| Opera | ✅ | Full support |

## Known Limitations

1. **Mobile Browsers**: iOS Safari does not support `getDisplayMedia`. Android Chrome has limited support.
2. **Firefox Audio**: Audio capturing with `getDisplayMedia` may have limited support.
3. **Permission Persistence**: Browsers may prompt for permission each time (depends on browser implementation).
4. **Preview Rendering**: Some older graphics drivers may have performance issues with live preview.

## Features Implemented

✅ Full browser permission request flow  
✅ Real-time video preview with proper cleanup  
✅ Stream metadata extraction (resolution, FPS, display surface)  
✅ Stream lifecycle detection (manual stop handling)  
✅ Retry flow with fresh stream requests  
✅ Distinct error messages (denied vs cancelled vs error)  
✅ Mobile responsive design  
✅ Glassmorphism UI with gradient backgrounds  
✅ Loading states and disabled button handling  
✅ Proper memory management (no track leaks)  
✅ Browser support detection  

## Code Quality

- TypeScript for type safety
- Clean component composition
- Custom hooks for reusable logic
- Proper error handling and cleanup
- Accessible HTML with semantic elements
- Mobile-first responsive design
- No third-party dependencies for core functionality

## Styling

The app uses Tailwind CSS utility classes for:
- Responsive grid layouts
- Glassmorphism effects (backdrop blur, transparency)
- Gradient backgrounds
- Smooth animations and transitions
- Semantic color system

All styling is done with utility classes—no custom CSS or external UI libraries.

## Future Enhancements

- Add audio capture option
- Implement screen recording functionality
- Add download/export options for recorded streams
- Support for multiple simultaneous shares
- Statistics dashboard (bitrate, latency, etc.)
- Dark mode support

## Troubleshooting

**"Your browser does not support screen sharing"**
- Update to a modern browser version (Chrome 72+, Firefox 66+, Safari 13+, Edge 79+)

**"Permission denied" error**
- Check browser permission settings
- Try again and explicitly allow screen sharing when prompted

**"Screen sharing was cancelled"**
- Click "Retry" to open the picker again
- Make sure you select a valid screen or window

**Video preview is black/not showing**
- Ensure your browser has permission to capture the screen
- Try closing and reopening the app
- Check if another application is already using screen capture

## License

This is a frontend assignment implementation. Use for educational and assessment purposes.

## Support

For issues or questions, please open an issue in the repository or contact the development team.
