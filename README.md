# StoryScape 📚🌈

An interactive story-based learning platform designed to help children with Autism Spectrum Disorder (ASD) learn daily tasks through visual stories and structured routines.

## Features

- ✨ **10 Daily Tasks** with step-by-step visual guidance
- 🎬 **Video Support** for each task to enhance understanding
- 🎯 **Progress Tracking** to celebrate achievements
- 🎨 **Colorful & Engaging UI** designed for children
- ♿ **Accessibility Features** optimized for ASD learners

## Tasks Included

1. 🪥 Brush Your Teeth
2. 👕 Get Dressed
3. 🍳 Make Breakfast
4. 🎒 Pack Your Backpack
5. 🧼 Wash Your Hands
6. 🛏️ Make Your Bed
7. 🧸 Clean Up Toys
8. 🚿 Take a Shower
9. 📱 Screen Time Routine
10. 😴 Bedtime Routine

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

## Project Structure

```
storyscape/
├── public/
│   └── index. html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── TaskList.js
│   │   ├── TaskList.css
│   │   ├── TaskCard.js
│   │   ├── TaskCard.css
│   │   ├── TaskDetail.js
│   │   ├── TaskDetail.css
│   │   ├── ProgressTracker.js
│   │   └── ProgressTracker.css
│   ├── data/
│   │   └── tasks. js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

### Adding New Tasks

Edit `src/data/tasks.js` and add a new task object: 

```javascript
{
  id: 11,
  icon: "🎨",
  title: "Your Task Name",
  shortDescription: "Short description",
  fullDescription: "Detailed description",
  videoUrl: "https://youtube.com/embed/VIDEO_ID",
  steps: [
    {
      icon: "📝",
      title: "Step 1",
      description: "Step description"
    }
    // Add more steps... 
  ]
}
```

### Replacing Video URLs

Replace the placeholder YouTube URLs in `src/data/tasks.js` with actual educational videos:

```javascript
videoUrl: "https://www.youtube.com/embed/YOUR_ACTUAL_VIDEO_ID"
```

### Customizing Colors

Edit the color schemes in CSS files:
- Primary gradient: `#667eea` to `#764ba2`
- Success color: `#10b981`
- Background colors in individual component CSS files

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Deployment

You can deploy this app to: 
- **Netlify**:  Drag and drop the `build` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use `gh-pages` package

## Technologies Used

- **React 18.2** - UI Framework
- **React Router** - Navigation
- **CSS3** - Styling with animations
- **HTML5** - Markup

## Design Principles for ASD

- 🎨 **High Contrast Colors** for better visibility
- 📏 **Structured Layout** to reduce cognitive load
- 🔄 **Predictable Navigation** for comfort
- 👁️ **Visual Cues** (emojis & icons) for better understanding
- ✅ **Progress Indicators** for motivation
- 🎯 **Step-by-step Instructions** to avoid overwhelm

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project for educational purposes! 

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on GitHub. 

---

Made with ❤️ for children with autism to learn daily tasks through interactive stories. 