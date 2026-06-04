# Prompt Tái Tạo Trang Web: FIND Real Estate

Bạn có thể sử dụng Prompt dưới đây để yêu cầu bất kỳ AI nào tạo lại chính xác trang web này trong tương lai:

***

**Role**: Act as an expert Frontend Developer and UI/UX Designer. 
**Goal**: Build a premium, high-end 3D scroll-driven real estate landing page called "FIND". 

**Tech Stack**: 
- React (Vite template)
- Tailwind CSS v3 (Dark luxury theme)
- Framer Motion (for all scroll-driven and hover animations)

**Design System & Aesthetics**:
- **Background**: `#1a1a1a` (Brand Dark)
- **Accent Color**: `#deff9a` (Neon Lime)
- **Typography**: `Inter` (Google Fonts), focusing on elegant, ultra-modern layouts.
- **Glassmorphism**: Extensive use of `backdrop-blur`, semi-transparent black/white overlays, and soft glowing shadows.

**Core Architecture & Scroll Logic**:
- The application must use a `600vh` scroll container to drive animations via Framer Motion's `useScroll` and `useTransform`.
- There are 6 fixed, absolutely positioned full-screen sections stacked on top of each other.
- As the user scrolls, sections transition seamlessly using crossfade opacities mapped to the `scrollYProgress` (e.g., Scene 1 fades out as Scene 2 fades in).
- **CRITICAL**: Use dynamic `pointerEvents` (mapped to scroll progress) to ensure that only the currently visible scene has `pointer-events: auto`, preventing invisible layers from stealing mouse interactions.

**Section Requirements**:

1. **Scene 1 (Hero / Exterior)**:
   - Full-screen background image.
   - Large Title: "FIND Real Estate", Subtitle: "Virtual Home Tour".
   - **Animation**: As the user scrolls, the background image scales up heavily (Zoom in: `scale` from 1 to 1.8) and pans to the top-right corner (`x` to -25%, `y` to 25%) to reveal the roof of the house before crossfading.

2. **Scene 2 to 5 (Living Room, Kitchen, Master Bedroom, Bathroom)**:
   - Full-screen background images (no padding, `object-cover`).
   - Each scene has a Title and Subtitle.
   - **Interactive Floating Labels**: Positioned via specific X/Y coordinates on top of real objects in the images.

3. **Floating Label Interaction (Hover to Reveal)**:
   - By default, only a glowing neon lime dot (Anchor) is visible.
   - When the user **HOVERS** over the dot (`onHoverStart` in Framer Motion), a connecting line (directional) elegantly draws outwards.
   - A Glassmorphism card fades and scales in, displaying: 
     - Object Name (e.g., Sofa)
     - Material (e.g., Natural Cowhide)
     - Color (e.g., Nero Black)
     - Brand (e.g., Minotti)
   - The label card floats gently up and down infinitely on a loop.

4. **Section 6 (Infinite Marquee Gallery)**:
   - A final ending section replacing traditional contact forms.
   - Title: "Discover Our Portfolio".
   - Contains a seamless, infinite horizontal scrolling marquee (CSS/Framer Motion infinite loop).
   - Displays all 5 previous images in rectangular frames with rounded corners and glowing borders, moving smoothly across the screen from right to left.

**Additional Rules**:
- Ensure all images have `pointer-events-none` overlays where necessary so they don't block the floating labels.
- The UI must be fully responsive (Mobile, Tablet, Desktop).
- All labels and text must be in professional Real Estate English.
