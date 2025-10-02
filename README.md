# AI Chat Assistant

A full-stack AI chat application featuring multiple conversation support, real-time messaging, and a modern responsive interface. Built with Google Gemini AI integration for intelligent conversations.

## 🚀 Features

### Frontend

- 💬 **Real-time Messaging** - Instant chat with AI assistant powered by Google Gemini
- 🎨 **Modern UI/UX** - Clean, responsive design with dark/light theme toggle
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 💾 **Persistent Storage** - Chat history saved locally with session management
- ⚡ **Fast Performance** - Optimized React components with smooth animations
- 🔄 **Loading States** - Visual feedback during AI response generation
- 🗑️ **Chat Management** - Delete unwanted conversations
- 🌓 **Theme Toggle** - Switch between light and dark modes with sun/moon icons

### Backend

- 🧠 **Google Gemini Integration** - Powered by Google's advanced AI model (Gemini 2.5 Flash)
- 🔗 **RESTful API** - Clean API endpoints for chat functionality
- 💬 **Conversation Context** - Maintains chat history across messages
- 🛡️ **Input Validation** - Zod schema validation for request safety
- ⚡ **High Performance** - Built with Bun runtime for optimal speed

## 🛠️ Tech Stack

### Frontend

- **React 19** - Modern UI framework with latest features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible UI components
- **Lucide React** - Beautiful icon library
- **Class Variance Authority** - Type-safe component variants

### Backend

- **Bun** - Fast JavaScript runtime and package manager
- **Express.js** - Web application framework
- **Google Gemini AI** - Advanced language model integration
- **Zod** - TypeScript-first schema validation
- **dotenv** - Environment variable management

### Development Tools

- **ESLint** - Code linting and quality
- **Prettier** - Code formatting
- **Husky** - Git hooks for code quality
- **Concurrently** - Run multiple commands simultaneously

## 📁 Project Structure

```
project/
├── packages/
│   ├── client/
│   │   │   ├── components/     # React components
│   │   │   │   ├── ui/         # Reusable UI components
│   │   │   │   ├── Chat.tsx    # Main chat interface
│   │   │   │   ├── ChatSidebar.tsx # Session management sidebar
│   │   │   │   ├── ChatInput.tsx   # Message input component
│   │   │   │   ├── ChatMessage.tsx # Individual message display
│   │   │   │   ├── ChatInterface.tsx # Main chat container
│   │   │   │   └── ThemeToggle.tsx  # Dark/light mode toggle
│   │   │   ├── hooks/          # Custom React hooks
│   │   │   │   ├── useChat.ts  # Single chat logic
│   │   │   │   ├── useMultiChat.ts # Multi-chat management
│   │   │   │   ├── useChatSessions.ts # Session persistence
│   │   │   │   └── useTheme.ts # Theme management
│   │   │   ├── types/          # TypeScript type definitions
│   │   │   └── lib/            # Utility functions
│   │   └── package.json
│   └── server/                 # Backend Express application
│       ├── index.ts            # Main server file with API routes
│       └── package.json
├── package.json                # Root package.json with workspaces
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **Bun** (for server runtime)
- **Google AI API Key** (for Gemini integration)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd ai-chat-assistant
```

2. **Install dependencies**

```bash
# Install root dependencies
npm install

# Install client dependencies
cd packages/client
npm install

# Install server dependencies
cd ../server
bun install
```

3. **Environment Setup**
   Create a `.env` file in the `packages/server` directory:

```env
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
PORT=3000
```

### Development

1. **Start the backend server**

```bash
cd packages/server
bun run dev
```

Server will run on `http://localhost:3000`

2. **Start the frontend development server**

```bash
cd packages/client
npm run dev
```

Client will run on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

### Production Build

1. **Build the client**

```bash
cd packages/client
npm run build
```

2. **Start the server**

```bash
cd packages/server
bun run start
```

## 📡 API Endpoints

### Chat API

- **POST** `/api/chat`
   - Send a message and receive AI response
   - **Body**: `{ prompt: string, conversationId: string }`
   - **Response**: `{ message: string }`

- **GET** `/api/hello`
   - Health check endpoint
   - **Response**: `{ message: "hello world" }`

## 🎨 Features in Detail

### Multi-Chat Sessions

- Create unlimited chat conversations
- Each session maintains its own context and history
- Auto-generated titles from first message
- Persistent storage across browser sessions

### Theme System

- System preference detection
- Manual toggle with sun/moon icons
- Smooth transitions between themes
- Persistent theme selection

### Responsive Design

- Mobile-first approach
- Sidebar collapses on smaller screens
- Touch-friendly interface
- Optimized for all device sizes

### Message Management

- Real-time message display
- Proper text wrapping and overflow handling
- Timestamp display
- Loading indicators during AI responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
