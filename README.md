# CatDASH 🐾

A modern, responsive web dashboard featuring 8 interactive API integrations with a fun cat theme. Built with HTML5, vanilla JavaScript, and locally-compiled Tailwind CSS - no CDNs required!
I had a great time building this! The original goal was to practice using APIs in JavaScript but I knew I wanted to do something new, and that was learning Tailwind alongside API calls!
Once I got the ball rolling, I kept coming up with new ideas(mostly about cats), and I was able to leverage what I've learned at Coding Temple, online docs and "Vibe Coding" parts I had trouble with, to make something I really like!

## 🚀 Live Features

### 🤖 **ChatBot with AI**
- Real-time chat interface with Google Gemini AI
- ChatGPT-style typing animation with bouncing dots
- Fixed-height scrollable message history
- Enter key support for quick messaging

### 🤡 **JokeDroid**
- Random joke generator using Official Joke API
- Timed punchline reveal (2-second delay)
- Clean, animated joke presentation

### 😾 **GitHub Profile Search**
- Instant GitHub user profile lookup
- Displays avatar, name, public repos, and profile link
- Real-time API integration with GitHub API
- Error handling for non-existent users

### 🎥 **Movie Favorites**
- Trending movies from TMDB API
- Displays top 3 daily trending films
- Movie posters with ratings and titles
- Updated daily with fresh content

### 🐶 **Dog Pic Generator**
- Random dog images from Dog.ceo API
- Uniform image sizing and styling
- Instant fetch and display

### 🐈‍⬛ **Cat Pic Generator**
- Random cat images from TheCatAPI
- Consistent styling with dog pics
- High-quality cat photos

### ⛅ **Weather Forecast**
- Real-time weather for Los Angeles
- Temperature and precipitation data
- Open-Meteo API integration

### ₿ **Crypto Converter**
- Real-time cryptocurrency conversion
- 10 popular cryptocurrencies supported
- Dropdown selection menus for ease of use
- Converts to 7 major fiat currencies + crypto-to-crypto
- Live exchange rates from CoinGecko API
- 24-hour price change indicators
- Smart decimal formatting based on value size
- Three-state button flow for optimal UX

## 🎨 Design Features

- **Heavy Shadow Effects**: Custom CSS with dramatic drop shadows
- **Gradient Text Animations**: Animated rainbow gradient H2 headers
- **Bright Yellow Text Shadow**: Eye-catching main title
- **Fully Responsive Grid**: 1-4 columns based on screen size
- **Custom Button Styling**: Violet theme with hover effects
- **Typing Indicator**: Three bouncing dots animation
- **Cat Theme**: Playful cat imagery throughout
- **Purple/Violet Color Scheme**: Consistent branding

## 📁 Project Structure

```
CatDASH/
├── dist/                   # Production-ready files
│   ├── index.html          # Main dashboard HTML
│   ├── script.js           # All JavaScript functionality
│   ├── styles.css          # Compiled Tailwind CSS
│   └── img/                # Cat-themed images and assets
├── src/                    # Source files
│   └── input.css           # Tailwind directives + custom CSS
├── package.json            # Dependencies and build scripts
├── tailwind.config.js      # Tailwind configuration
└── README.md               # This documentation
```

## 🛠️ Technology Stack

- **Frontend**: HTML5, Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS 3+ (locally compiled)
- **Build Tools**: Node.js, npm, live-server, concurrently
- **APIs**:
  - Google Gemini AI
  - Official Joke API
  - GitHub API
  - TMDB (The Movie Database)
  - Dog.ceo
  - TheCatAPI
  - Open-Meteo Weather
  - CoinGecko

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation & Launch

1. **Clone and install**:
   ```bash
   git clone <your-repo>
   cd CatDASH
   npm install
   ```

2. **Start the app**:
   ```bash
   npm run dev
   ```

   This launches:
   - Live server at http://localhost:3000
   - Auto CSS compilation on changes
   - Hot reload for instant updates

3. **Open browser**: Navigate to `http://localhost:3000`

## 📋 Available Scripts

- `npm run dev` - **Start development environment** (recommended)
- `npm run watch-css` - Watch and compile CSS changes only
- `npm run build-css` - Build CSS once
- `npm run serve` - Start live server only
- `npm run build` - Create optimized production build

## 🔧 API Configuration

All APIs are pre-configured and ready to use:

- **No API keys required** for: Dog.ceo, TheCatAPI, Official Joke API, Open-Meteo, CoinGecko
- **API keys included** for: GitHub, TMDB, Google Gemini AI
- **Rate limits**: All APIs respect standard rate limiting

## 🎯 Features Breakdown

### Responsive Design
- **Mobile**: Single column layout
- **Tablet**: 2-column grid
- **Desktop**: 3-column grid
- **Large screens**: 4-column grid
- **All interactions optimized** for touch and mouse

### Custom Animations
- **Gradient text effects** on all headers
- **Heavy shadow hovers** on cards
- **Button press animations** with depth
- **Typing indicators** for chat
- **Smooth transitions** throughout

### Error Handling
- **Network failure recovery** for all APIs
- **User-friendly error messages**
- **Graceful degradation** when APIs are unavailable
- **Input validation** for all forms

## 🔄 Development Workflow

1. **Make changes** to any file in `src/` or `dist/`
2. **CSS auto-rebuilds** when you modify `src/input.css`
3. **Browser auto-refreshes** on any file change
4. **Use browser dev tools** to test responsive breakpoints

## 🏗️ Customization

### Adding New APIs
1. Add HTML card structure to `index.html`
2. Implement JavaScript function in `script.js`
3. Style with Tailwind classes or custom CSS

### Modifying Styles
- **Tailwind utilities**: Edit classes directly in HTML
- **Custom styles**: Add to `src/input.css`
- **Colors/config**: Modify `tailwind.config.js`

### Adding Images
- Place in `dist/img/` folder
- Reference as `/img/filename.ext` in HTML

## 🎭 Cat Theme Elements

- **CatBoard** instead of Dashboard
- **Cat-themed placeholder images** for each API
- **Playful emoji combinations** in headers
- **Cat puns** in descriptions where appropriate

## 🐛 Troubleshooting

- **Styles not updating**: Ensure CSS watcher is running (`npm run dev`)
- **APIs not working**: Check browser console for CORS/network errors
- **Port conflicts**: Change port in `package.json` serve script
- **Images not loading**: Check file paths in `dist/img/` folder

## 📱 Browser Support

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Mobile browsers**: Optimized responsive design

---

**Built with ❤️ and lots of ☕ | No CDNs, just pure local development power!**
