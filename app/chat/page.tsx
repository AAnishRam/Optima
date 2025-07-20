"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"
import {
  Send,
  Plus,
  MessageSquare,
  MoreHorizontal,
  Trash2,
  Edit3,
  Share,
  Download,
  Settings,
  User,
  Sparkles,
  TrendingDown,
  DollarSign,
  BarChart3,
  Zap,
  PaperclipIcon,
  Mic,
  Square,
  LogOut,
  UserCircle,
} from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface Chat {
  id: string
  title: string
  messages: Message[]
  lastUpdated: Date
}

const sampleChats: Chat[] = [
  {
    id: "1",
    title: "Cloud Infrastructure Analysis",
    messages: [
      {
        id: "1",
        content: "Can you analyze our AWS spending patterns?",
        isUser: true,
        timestamp: new Date(Date.now() - 3600000),
      },
    ],
    lastUpdated: new Date(Date.now() - 3600000),
  },
  {
    id: "2",
    title: "Software License Optimization",
    messages: [
      {
        id: "1",
        content: "Help me optimize our Microsoft 365 licenses",
        isUser: true,
        timestamp: new Date(Date.now() - 7200000),
      },
    ],
    lastUpdated: new Date(Date.now() - 7200000),
  },
  {
    id: "3",
    title: "Operational Cost Review",
    messages: [
      {
        id: "1",
        content: "What are the biggest cost drivers in our organization?",
        isUser: true,
        timestamp: new Date(Date.now() - 86400000),
      },
    ],
    lastUpdated: new Date(Date.now() - 86400000),
  },
]

const quickPrompts = [
  {
    icon: TrendingDown,
    title: "Analyze Cloud Costs",
    prompt: "Analyze my cloud infrastructure costs and identify optimization opportunities",
  },
  {
    icon: DollarSign,
    title: "License Audit",
    prompt: "Perform a comprehensive audit of our software licenses and suggest optimizations",
  },
  {
    icon: BarChart3,
    title: "Cost Forecasting",
    prompt: "Create a 12-month cost forecast based on current spending patterns",
  },
  {
    icon: Zap,
    title: "Quick Savings",
    prompt: "Show me immediate cost-saving opportunities I can implement today",
  },
]

export default function ChatPage() {
  const { user, logout } = useAuth()
  const [chats, setChats] = useState<Chat[]>(sampleChats)
  const [activeChat, setActiveChat] = useState<Chat | null>(chats[0])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [activeChat?.messages])

  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: "New Conversation",
      messages: [
        {
          id: "1",
          content:
            "Hello! I'm Optima, your AI Cost Optimization Advisor. I'm here to help you reduce costs and improve efficiency across your organization. What would you like to optimize today?",
          isUser: false,
          timestamp: new Date(),
        },
      ],
      lastUpdated: new Date(),
    }
    setChats([newChat, ...chats])
    setActiveChat(newChat)
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !activeChat) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    }

    const updatedChat = {
      ...activeChat,
      messages: [...activeChat.messages, userMessage],
      lastUpdated: new Date(),
      title: activeChat.messages.length === 1 ? inputValue.slice(0, 50) + "..." : activeChat.title,
    }

    setActiveChat(updatedChat)
    setChats(chats.map((chat) => (chat.id === activeChat.id ? updatedChat : chat)))
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "I'll analyze your cost optimization request. Based on industry best practices, I can identify several areas for improvement. Let me break down the key opportunities I see...",
        "Excellent question! Cost optimization in this area typically yields 20-40% savings. Here's my detailed analysis and recommendations...",
        "I've reviewed similar scenarios and found that organizations like yours can achieve significant savings. Let me provide you with a comprehensive strategy...",
        "This is a common challenge I help enterprises solve. Based on your requirements, I recommend a phased approach to optimization...",
      ]

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        isUser: false,
        timestamp: new Date(),
      }

      const finalUpdatedChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, aiMessage],
        lastUpdated: new Date(),
      }

      setActiveChat(finalUpdatedChat)
      setChats(chats.map((chat) => (chat.id === activeChat.id ? finalUpdatedChat : chat)))
      setIsTyping(false)
    }, 2000)
  }

  const handleQuickPrompt = (prompt: string) => {
    if (!activeChat) createNewChat()
    setInputValue(prompt)
  }

  const deleteChat = (chatId: string) => {
    const updatedChats = chats.filter((chat) => chat.id !== chatId)
    setChats(updatedChats)
    if (activeChat?.id === chatId) {
      setActiveChat(updatedChats[0] || null)
    }
  }

  return (
    <div className="h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark flex relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-optima-sage/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-optima-cream/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-optima-sage/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-80" : "w-0"
        } transition-all duration-300 bg-optima-dark/95 border-r border-optima-sage/20 flex flex-col overflow-hidden backdrop-blur-xl relative z-10`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-optima-sage/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-optima-sage to-optima-cream rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-optima-dark" />
              </div>
              <span className="font-semibold text-optima-cream">Optima</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-optima-cream hover:bg-optima-sage/20"
            >
              ×
            </Button>
          </div>
          <Button
            onClick={createNewChat}
            className="w-full bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark shadow-lg font-medium"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>

        {/* Chat History */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-2">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`group p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  activeChat?.id === chat.id
                    ? "bg-optima-sage/20 border border-optima-sage/40 backdrop-blur-sm"
                    : "hover:bg-optima-sage/10 border border-transparent backdrop-blur-sm"
                }`}
                onClick={() => setActiveChat(chat)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <MessageSquare className="w-4 h-4 text-optima-cream/60 flex-shrink-0" />
                      <span className="text-sm font-medium text-optima-cream truncate">{chat.title}</span>
                    </div>
                    <p className="text-xs text-optima-cream/60">
                      {chat.lastUpdated.toLocaleDateString()} • {chat.messages.length} messages
                    </p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-optima-cream hover:bg-optima-sage/20"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="bg-optima-dark/95 border-optima-sage/20 backdrop-blur-sm"
                    >
                      <DropdownMenuItem className="text-optima-cream hover:bg-optima-sage/20">
                        <Edit3 className="w-4 h-4 mr-2" />
                        Rename
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-optima-cream hover:bg-optima-sage/20">
                        <Share className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-optima-cream hover:bg-optima-sage/20">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </DropdownMenuItem>
                      <Separator className="bg-optima-sage/20" />
                      <DropdownMenuItem
                        className="text-red-400 hover:bg-red-500/20"
                        onClick={() => deleteChat(chat.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-optima-sage/20">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-optima-sage/30 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="w-4 h-4 text-optima-cream" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-optima-cream">Enterprise User</p>
              <p className="text-xs text-optima-cream/60">Premium Plan</p>
            </div>
            <Button variant="ghost" size="sm" className="text-optima-cream hover:bg-optima-sage/20">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Chat Header */}
        <div className="h-16 border-b border-optima-sage/20 bg-optima-dark/95 flex items-center justify-between px-6 backdrop-blur-xl">
          <div className="flex items-center space-x-4">
            {!sidebarOpen && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="text-optima-cream hover:bg-optima-sage/20"
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            )}
            <div>
              <h1 className="font-semibold text-optima-cream">{activeChat?.title || "Select a conversation"}</h1>
              {activeChat && (
                <p className="text-sm text-optima-cream/60">AI Cost Optimization Advisor • Always learning</p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge
              variant="secondary"
              className="bg-optima-sage/20 text-optima-cream border-optima-sage/30 backdrop-blur-sm"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              Online
            </Badge>
            
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-optima-cream hover:bg-optima-sage/20 flex items-center space-x-2"
                  >
                    <UserCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">{user.displayName || user.email}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-56 bg-optima-dark border-optima-sage/20 backdrop-blur-xl"
                >
                  <div className="px-2 py-1.5 text-sm text-optima-cream/60">
                    Signed in as
                  </div>
                  <div className="px-2 py-1.5 text-sm font-medium text-optima-cream truncate">
                    {user.email}
                  </div>
                  <DropdownMenuSeparator className="bg-optima-sage/20" />
                  <DropdownMenuItem 
                    className="text-optima-cream hover:bg-optima-sage/20 focus:bg-optima-sage/20"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-optima-sage/20" />
                  <DropdownMenuItem 
                    onClick={logout}
                    className="text-red-400 hover:bg-red-500/20 focus:bg-red-500/20"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-hidden">
          {activeChat ? (
            <ScrollArea className="h-full">
              <div className="max-w-4xl mx-auto p-6 space-y-6">
                {activeChat.messages.map((message, index) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-500`}
                  >
                    <div className={`flex max-w-[80%] ${message.isUser ? "flex-row-reverse" : "flex-row"} space-x-3`}>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                          message.isUser
                            ? "bg-optima-sage/30 ml-3 backdrop-blur-sm"
                            : "bg-gradient-to-r from-optima-sage to-optima-cream mr-3"
                        }`}
                      >
                        {message.isUser ? (
                          <User className="w-4 h-4 text-optima-cream" />
                        ) : (
                          <Sparkles className="w-4 h-4 text-optima-dark" />
                        )}
                      </div>
                      <div
                        className={`p-4 rounded-2xl ${
                          message.isUser
                            ? "bg-optima-sage/20 text-optima-cream backdrop-blur-sm border border-optima-sage/30"
                            : "bg-optima-gray/90 border border-optima-sage/30 text-optima-cream shadow-lg backdrop-blur-sm"
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                        <p className="text-xs text-optima-cream/60 mt-2">
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="flex space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-optima-sage to-optima-cream rounded-full flex items-center justify-center shadow-lg">
                        <Sparkles className="w-4 h-4 text-optima-dark" />
                      </div>
                      <div className="bg-optima-gray/90 border border-optima-sage/30 p-4 rounded-2xl shadow-lg backdrop-blur-sm">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          ) : (
            // Empty State
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-2xl mx-auto p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-optima-sage/30 to-optima-cream/30 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Sparkles className="w-8 h-8 text-optima-cream" />
                </div>
                <h2 className="text-2xl font-bold text-optima-cream mb-4">Welcome to Optima AI</h2>
                <p className="text-optima-cream/80 mb-8 leading-relaxed">
                  Your AI-powered cost optimization advisor is ready to help you reduce expenses and maximize
                  efficiency. Start a new conversation or try one of these quick prompts.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {quickPrompts.map((prompt, index) => (
                    <Card
                      key={index}
                      className="p-4 cursor-pointer border-optima-sage/30 bg-optima-gray/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group hover:bg-optima-gray/90 hover:border-optima-cream/30 backdrop-blur-sm"
                      onClick={() => handleQuickPrompt(prompt.prompt)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-optima-sage/30 to-optima-cream/30 rounded-lg flex items-center justify-center group-hover:from-optima-sage/50 group-hover:to-optima-cream/50 transition-colors shadow-lg">
                          <prompt.icon className="w-5 h-5 text-optima-cream" />
                        </div>
                        <div className="flex-1 text-left">
                          <h4 className="font-medium text-optima-cream mb-1">{prompt.title}</h4>
                          <p className="text-sm text-optima-cream/70 line-clamp-2">{prompt.prompt}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <Button
                  onClick={createNewChat}
                  className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark shadow-lg font-medium"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Start New Conversation
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        {activeChat && (
          <div className="border-t border-optima-sage/20 bg-optima-dark/95 p-6 backdrop-blur-xl">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-end space-x-4">
                <div className="flex-1 relative">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about cost optimization, cloud spending, license management..."
                    className="min-h-[52px] pr-24 border-optima-sage/30 focus:border-optima-cream/50 focus:ring-optima-sage/30 resize-none bg-optima-gray/80 text-optima-cream placeholder:text-optima-cream/50 backdrop-blur-sm"
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-optima-cream/60 hover:text-optima-cream hover:bg-optima-sage/20"
                    >
                      <PaperclipIcon className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-optima-cream/60 hover:text-optima-cream hover:bg-optima-sage/20"
                    >
                      <Mic className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="h-[52px] px-6 bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark transition-all duration-200 shadow-lg font-medium"
                >
                  {isTyping ? <Square className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-xs text-optima-cream/60 mt-3 text-center">
                Optima AI can make mistakes. Consider checking important information and verify cost recommendations.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
