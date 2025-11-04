import { createRoot } from "react-dom/client";
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Heart, Music, BookOpen, Gamepad2, Camera, Coffee, Palette, Plane, Send, SkipForward, Video, VideoOff } from "lucide-react";
import heroImage from "@/assets/hero-connection.jpg";
import "./index.css";

const queryClient = new QueryClient();

type AppState = "hero" | "interests" | "chat";

interface Message {
  id: string;
  text: string;
  sender: "me" | "stranger";
  timestamp: Date;
}

const INTERESTS = [
  { id: "music", label: "Music", icon: Music },
  { id: "books", label: "Books", icon: BookOpen },
  { id: "gaming", label: "Gaming", icon: Gamepad2 },
  { id: "photography", label: "Photography", icon: Camera },
  { id: "coffee", label: "Coffee", icon: Coffee },
  { id: "art", label: "Art", icon: Palette },
  { id: "travel", label: "Travel", icon: Plane },
  { id: "life", label: "Life & More", icon: Heart },
];

const Index = () => {
  const [appState, setAppState] = useState<AppState>("hero");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  const handleGetStarted = () => {
    setAppState("interests");
  };

  const handleContinueToChat = (interests: string[]) => {
    setSelectedInterests(interests);
    setAppState("chat");
  };

  const handleNext = () => {
    setAppState("interests");
  };

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "me",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {appState === "hero" && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--gradient-subtle)] -z-10" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

          <div className="max-w-6xl mx-auto text-center space-y-8">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-card p-6 rounded-full shadow-[var(--shadow-card)]">
                  <Heart className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                One More
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {" "}Try
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Sometimes, all someone needs is one more chance to connect — freely, safely, and without judgment.
              </p>
            </div>

            <div className="relative max-w-3xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl" />
              <img 
                src={heroImage} 
                alt="Human connection through conversation" 
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
              <div className="bg-card p-6 rounded-xl shadow-[var(--shadow-card)] space-y-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-semibold text-lg">Anonymous & Safe</h3>
                <p className="text-sm text-muted-foreground">
                  No profiles, no names. Just honest conversations.
                </p>
              </div>
              
              <div className="bg-card p-6 rounded-xl shadow-[var(--shadow-card)] space-y-2">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="font-semibold text-lg">Text & Video</h3>
                <p className="text-sm text-muted-foreground">
                  Connect through chat or face-to-face conversations.
                </p>
              </div>
              
              <div className="bg-card p-6 rounded-xl shadow-[var(--shadow-card)] space-y-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="font-semibold text-lg">Second Chances</h3>
                <p className="text-sm text-muted-foreground">
                  Every conversation is a fresh start, a new opportunity.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <Button 
                variant="hero" 
                size="lg"
                onClick={handleGetStarted}
                className="text-lg px-12 py-6 h-auto"
              >
                Get Started — It's Free
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                No sign-up required. Start connecting in seconds.
              </p>
            </div>
          </div>
        </div>
      )}

      {appState === "interests" && (
        <div className="w-full max-w-2xl mx-auto p-6 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              What brings you here today?
            </h2>
            <p className="text-muted-foreground">
              Select topics you'd like to chat about (optional)
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {INTERESTS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => toggleInterest(id)}
                className={`
                  flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all
                  ${selectedInterests.includes(id) 
                    ? 'border-primary bg-primary/5 shadow-[var(--shadow-soft)]' 
                    : 'border-border hover:border-primary/50 hover:bg-card'
                  }
                `}
              >
                <Icon className={`w-6 h-6 ${selectedInterests.includes(id) ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className={`text-sm font-medium ${selectedInterests.includes(id) ? 'text-primary' : 'text-foreground'}`}>
                  {label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => handleContinueToChat(selectedInterests)}
              className="min-w-48"
            >
              Start Connecting
            </Button>
          </div>
        </div>
      )}

      {appState === "chat" && (
        <div className="flex flex-col h-screen max-w-5xl mx-auto">
          <div className="bg-card border-b border-border p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium">
                    {isConnected ? "Connected" : "Connecting..."}
                  </span>
                </div>
                {selectedInterests.length > 0 && (
                  <div className="flex gap-2">
                    {selectedInterests.slice(0, 3).map(interest => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setVideoEnabled(!videoEnabled)}
                >
                  {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  Video
                </Button>
                <Button variant="secondary" size="sm" onClick={handleNext}>
                  <SkipForward className="w-4 h-4" />
                  Next
                </Button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-background to-muted/20">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-2">
                  <p className="text-lg font-medium text-muted-foreground">
                    Say hello to start the conversation! 👋
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Remember: be kind, be respectful, be human.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                        message.sender === "me"
                          ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                          : "bg-card text-card-foreground shadow-[var(--shadow-card)]"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-card text-card-foreground rounded-2xl px-4 py-3 shadow-[var(--shadow-card)]">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="bg-card border-t border-border p-4 shadow-[var(--shadow-card)]">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 bg-background"
              />
              <Button onClick={sendMessage} variant="default" size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/80">
          Return to Home
        </a>
      </div>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
