# ARH Verify Demo - AI Chat Interface Prototype

A functional prototype of the Red Hat Customer Portal AI chat interface, showcasing innovative UX patterns for AI confidence indicators, in-conversation citations, and expandable verification panels.

## 🎯 Purpose

This prototype demonstrates:
- **In-conversation citations** with confidence scoring
- **Dynamic confidence indicators** with color-coded visual feedback  
- **Expandable verification panel** for source transparency
- **Red Hat design system** implementation
- **Realistic AI chat interactions** for OpenShift/Red Hat scenarios

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in a modern web browser
3. **Start chatting** - try asking about OpenShift, RHEL migration, or troubleshooting

### Sample Questions to Try:
- "How do I get started with OpenShift?"
- "Help me migrate from Ubuntu to RHEL"
- "My OpenShift deployment is failing"
- "What's included in my Red Hat subscription?"
- "How do I set up an OpenShift cluster?"

## 🎨 Features

### Core Chat Interface
- ✅ **Dark theme** matching Red Hat branding
- ✅ **Realistic message bubbles** with proper styling
- ✅ **Smooth animations** and typing indicators
- ✅ **Responsive layout** (optimized for desktop)

### AI Confidence System
- ✅ **Dynamic confidence scores** (60-95% range with randomization)
- ✅ **Color-coded indicators** (green/yellow/red based on confidence)
- ✅ **Resource suggestion cards** with hover effects
- ✅ **"Verify sources" functionality**

### Verification Panel
- ✅ **Slide-out sidebar** with source details
- ✅ **Individual source confidence** breakdowns
- ✅ **Realistic source metadata** (titles, platforms, descriptions)
- ✅ **Smooth panel transitions**

### Content & Responses
- ✅ **6 realistic OpenShift/Red Hat scenarios** with keyword matching
- ✅ **Contextual resource suggestions** (2-3 per response)  
- ✅ **Randomized confidence scoring** for demonstration
- ✅ **Fallback responses** for unmatched queries

## 📁 File Structure

```
ARH-verify-demo/
├── index.html          # Main chat interface
├── styles.css          # Red Hat design system styles
├── script.js           # Chat functionality & interactions  
├── responses.js        # Pre-built response database
└── README.md          # This file
```

## 🔧 Technical Details

- **Frontend**: Vanilla HTML/CSS/JavaScript (no frameworks)
- **Deployment**: Static files - ready for GitHub Pages
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **No Backend Required**: All responses are pre-built for demo purposes

## 🎭 How It Works

### Response Matching
The prototype uses keyword matching to simulate AI responses:
- User input is analyzed for keywords
- Best matching response is selected from the database
- Confidence scores are randomized (±5%) for demonstration
- Fallback response used if no keywords match

### Confidence Visualization  
- **Green (85%+)**: High confidence responses
- **Yellow (75-84%)**: Medium confidence responses  
- **Red (60-74%)**: Lower confidence responses
- **Real-time color updates** in avatars and badges

### Verification Panel
- **Click "Verify sources"** to open detailed source information
- **Individual confidence scores** for each source
- **Realistic metadata** including platform and update dates
- **Smooth slide-out animation** with overlay

## 🚢 Deployment

### GitHub Pages
1. Push files to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Access via `https://username.github.io/repository-name`

### Local Development
Simply open `index.html` in your browser - no server required!

## 🎨 Customization

### Adding New Responses
Edit `responses.js` to add new scenarios:

```javascript
{
    id: 'your-scenario-id',
    keywords: ['keyword1', 'keyword2'],
    response: "Your AI response text here...",
    confidence: 85,
    resources: [
        {
            title: "Resource Title",
            platform: "Resource Platform", 
            confidence: 90,
            description: "Resource description..."
        }
    ]
}
```

### Styling Changes
Modify CSS variables in `styles.css`:

```css
:root {
    --red-hat-red: #cc0000;
    --dark-bg: #1a1a1a;
    --text-primary: #ffffff;
    /* ... */
}
```

## 🧪 Demo Features

- **Typing delays** (1.5-2.5 seconds) for realism
- **Random confidence variations** to show dynamic scoring
- **Hover effects** on interactive elements
- **Smooth transitions** throughout the interface
- **Sample questions** available in console (`window.sampleQuestions`)

## 📱 Browser Compatibility

- ✅ **Chrome** 80+
- ✅ **Firefox** 75+  
- ✅ **Safari** 13+
- ✅ **Edge** 80+

## 📋 Future Enhancements

- Mobile-responsive design
- Additional conversation scenarios
- Integration with actual AI services
- User authentication simulation
- Advanced animation library integration

---

**Built for UX demonstration purposes** - Perfect for stakeholder presentations and design validation sessions.
