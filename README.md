# IIIT Trichy Voice-Enabled Chatbot

A sophisticated, voice-enabled chatbot for Indian Institute of Information Technology, Tiruchirappalli (IIIT Trichy) built with React.js, featuring real-time voice interaction, beautiful animations, and comprehensive FAQ system.

## ✨ Features

### 🎯 Core Functionality
- **Voice Input & Output**: Full voice interaction using Web Speech API and Speech Synthesis
- **Comprehensive FAQ System**: Pre-loaded with detailed IIIT Trichy information
- **Real-time Chat Interface**: Smooth, responsive messaging experience
- **Smart Query Matching**: Intelligent keyword-based response system
- **Custom Queries**: Support for user-defined questions

### 🎨 Design & UX
- **Modern UI**: Clean, professional design with IIIT Trichy branding
- **Smooth Animations**: Typing indicators, message transitions, and hover effects
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Floating mascot, glow effects, and micro-interactions
- **Accessibility**: Voice controls and keyboard navigation support

### 🚀 Technical Features
- **React.js**: Modern functional components with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling with custom animations
- **Modular Architecture**: Clean separation of concerns
- **Voice APIs**: Web Speech Recognition and Speech Synthesis
- **Real-time Updates**: Instant message delivery and status indicators

## 🏛️ IIIT Trichy Information

The chatbot includes comprehensive information about:

### 🎓 Academics
- **Departments**: Computer Science & Engineering, Electronics & Communication Engineering
- **Programs**: Interdisciplinary Science & Humanities courses
- **Vision & Mission**: Institutional goals and values

### 🏠 Facilities
- **Abdul Kalam Hall (Boys Hostel)**: 185 rooms, 370 students
- **Infosys Foundation Hall (Girls Hostel)**: 125 rooms, 250 students
- **Premium Amenities**: 24/7 power, Wi-Fi, gym, table tennis, purified water
- **Savithribai Phule Dining Hall**: Serves ~300 students

### 🕐 Timings
- **Breakfast**: 7:00 AM - 9:00 AM
- **Lunch**: 12:30 PM - 2:00 PM  
- **Snacks**: 4:30 PM - 5:30 PM
- **Dinner**: 7:00 PM - 9:00 PM

### 🔬 Labs & Resources
- **Software Lab**: Latest development tools and environments
- **Hardware Lab**: Electronics and embedded systems
- **Library**: Digital resources and study spaces
- **Medical Room**: Health emergency support
- **Canteen**: Refreshments and snacks

## 🛠️ Technology Stack

- **Frontend**: React.js 18+ with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Voice**: Web Speech API & Speech Synthesis API
- **Build Tool**: Vite
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect, useRef)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd iiit-trichy-chatbot
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## 🎮 Usage

### Basic Chat
1. **Text Input**: Type questions in the input field
2. **Voice Input**: Enable voice mode and click the microphone icon
3. **FAQ Shortcuts**: Click on suggested popular questions
4. **Voice Output**: Toggle voice responses and click "Listen" on messages

### Voice Commands
- **Enable Voice**: Click the voice toggle in the header
- **Start Listening**: Click the microphone icon in input field
- **Hear Responses**: Click "Listen" button on bot messages

### Supported Queries
The chatbot responds to questions about:
- Hostel facilities and amenities
- Mess timings and dining information  
- Academic departments and programs
- Campus laboratories and resources
- Vision, mission, and institutional details

## 🔧 Customization

### Adding New FAQs
Edit `/src/data/faqData.json`:

```json
{
  "faqs": [
    {
      "id": 8,
      "question": "Your new question?",
      "answer": "Your detailed answer with formatting support",
      "category": "your-category"
    }
  ]
}
```

### Styling
- **Colors**: Modify Tailwind config for custom color scheme
- **Animations**: Add new keyframes in `/src/index.css`
- **Components**: Update individual component styles

### Voice Settings
Adjust voice parameters in `ChatContainer.tsx`:

```typescript
utterance.rate = 0.9;    // Speaking speed
utterance.pitch = 1.1;   // Voice pitch
utterance.volume = 0.8;  // Volume level
```

## 🔮 Future Enhancements

### Phase 2 Features
- **Expanded FAQ Database**: Student life, placements, clubs, events
- **AI Integration**: NLP-powered dynamic responses  
- **Backend API**: Database integration and analytics
- **User Profiles**: Personalized experiences and chat history

### Phase 3 Features
- **Mobile App**: React Native version
- **Multiple Languages**: Hindi and Tamil support
- **Advanced Voice**: Custom voice models and accents
- **Integration**: Campus systems and real-time data

### UI/UX Improvements
- **Themes**: Dark mode and custom color schemes
- **Accessibility**: Screen reader support and keyboard shortcuts
- **Progressive Web App**: Offline functionality and push notifications
- **Advanced Animations**: 3D effects and particle systems

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏫 About IIIT Trichy

Indian Institute of Information Technology, Tiruchirappalli is a premier technical institution focused on excellence in Information Technology education and research. Established with a vision to create world-class professionals and innovators who contribute meaningfully to society.

---

**Built with ❤️ for IIIT Trichy Community**

For questions, suggestions, or contributions, please open an issue or contact the development team.