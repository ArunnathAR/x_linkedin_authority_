# The Authority Blueprint — Next.js Edition

A beautiful, interactive Next.js website showcasing the Authority Blueprint system for building an AI writing voice skill.

## Features

✨ **Platform-Aware Design** — Switch between X.com and LinkedIn content with localStorage persistence

📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop experiences

🎨 **Modern UI Components** — Built with React and Tailwind CSS

📋 **Interactive Elements**:
- Copy-to-clipboard functionality for code blocks and examples
- Smooth animations and transitions
- Platform-specific content rendering
- Sticky navigation header

## Project Structure

```
authority_x_linkedin/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main homepage (all content + components)
│   ├── globals.css             # Tailwind and global styles
│
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Design tokens and colors
├── tsconfig.json               # TypeScript configuration
├── postcss.config.js           # CSS processing pipeline
├── package.json                # Dependencies and scripts
└── .gitignore                  # Git ignore rules
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Navigate to project directory (if not already there)
cd c:\Users\Admin\Documents\authority_x_linkedin

# Install dependencies (if not done already)
npm install

# Start the development server
npm run dev
```

The site will be available at `http://localhost:3000`

## Development

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm build

# Start production server
npm run start

# Run ESLint
npm run lint
```

## Design System

### Colors
- **Background**: `#0a0a0b` (dark)
- **Surface**: `#131315` (darker card backgrounds)
- **Accent**: `#ffb300` (golden yellow)
- **Text**: `#f3f2ee` (light cream)
- **Muted**: `#9a988f` (secondary text)

### Typography
- **Sans-serif**: System fonts (SF Pro Display, Segoe UI, etc.)
- **Monospace**: SF Mono, Cascadia Code, Courier New
- **Sizes**: Responsive with `clamp()` for fluid typography

### Components

#### Step Section
Shows a step number, title, description, and content. Used for Steps 1-5.

#### Card
Bordered container with padding, used for grouping related content.

#### CodeBlock
Syntax-highlighted code block with copy-to-clipboard button.

#### PosCard
Positioning card with question and quoted answer.

#### ChecklistItem
Interactive checklist item with checkbox styling.

## Content Sections

1. **Hero** — Main headline and value proposition
2. **Step 1** — Collect your best content
3. **Step 2** — Find the voice patterns (with tables)
4. **Step 3** — Nail your positioning (with positioning cards)
5. **Step 4** — Turn patterns into rules (with comparison table)
6. **Step 5** — Run the quality checklist
7. **Template** — Copy-paste skill file (platform-specific)
8. **Example Output** — Worked example (X thread or LinkedIn post)

## Platform Switching

The site intelligently switches between X.com and LinkedIn versions:
- **X.com**: Focus on thread hooks, character limits, emoji usage
- **LinkedIn**: Focus on post approval, dwell time, longer-form content

Selected platform is saved to localStorage as `authority-blueprint-platform`

## Customization

### Modifying Colors
Edit `tailwind.config.js` in the `extend.colors` section.

### Changing Content
Update the template strings (`xTemplate`, `linkedinTemplate`, etc.) at the bottom of `app/page.tsx`.

### Adding Sections
Create new component functions and add them to the page render.

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
```bash
npm run build
# The `out` folder is ready to deploy
```

## Technologies Used

- **Next.js 15** — React framework with server-side rendering
- **React 18** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS 3** — Utility-first CSS
- **Lucide React** — Icon library

## License

ISC

---

Built with ❤️ from the Authority Blueprint system — collect, decode, position, codify, ship.
# x_linkedin_authority_
