"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  MessageCircle,
  Send,
  Bot,
  User,
  Minimize2,
  Maximize2,
  X,
  RotateCcw,
  Trash2,
  Loader2,
  Sparkles,
  Volume2,
  VolumeX,
  Copy,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { sendChatMessage, type ChatMessage } from "@/services/chat-service"
import { getTranslations } from "@/lib/translations"
import { useParams } from "next/navigation"
import { cn } from "@/lib/utils"
import type { Locale } from "@/types/locale"

interface ChatbotProps {
  className?: string
}

export function Chatbot({ className }: ChatbotProps) {
  const { user } = useAuth()
  const params = useParams()
  const locale = ((params?.locale as string) || "en") as Locale
  const t = getTranslations(locale)

  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isTyping, setIsTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])


  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
      setUnreadCount(0)
    }
  }, [isOpen, isMinimized])


  useEffect(() => {
    if (user && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: "welcome",
        message: t.chat.welcome,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }, [user, t.chat.welcome, messages.length])


  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    if (!user) {
      setError(t.chat.authRequired)
      return
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: inputMessage.trim(),
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)
    setIsTyping(true)
    setError(null)

    try {
      const response = await sendChatMessage(userMessage.message)

      // Simulate typing delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: response,
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])

      if (!isOpen) {
        setUnreadCount((prev) => prev + 1)
      }
    } catch (err: any) {
      setError(err.message || t.chat.error)

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: err.message || t.chat.error,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const clearChat = () => {
    setMessages([])
    setError(null)
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      message: t.chat.welcome,
      isUser: false,
      timestamp: new Date(),
    }
    setMessages([welcomeMessage])
  }

  const retryLastMessage = () => {
    const lastUserMessage = [...messages].reverse().find((msg) => msg.isUser)
    if (lastUserMessage) {
      setInputMessage(lastUserMessage.message)
      setError(null)
    }
  }

  const copyMessage = (message: string) => {
    navigator.clipboard.writeText(message)
  }

  if (!user) {
    return null
  }

  return (
    <TooltipProvider>
      <div className={cn("fixed bottom-6 right-6 z-[9999]", className)}>
        {/* Chat Toggle Button */}
        {!isOpen && (
          <div className="relative">
            <Button
              onClick={() => {
                console.log("Chatbot button clicked!") // Debug log
                setIsOpen(true)
              }}
              size="lg"
              className="rounded-full h-16 w-16 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-2 border-white/20 cursor-pointer relative z-10"
              style={{ pointerEvents: "auto" }}
            >
              <div className="relative pointer-events-none">
                <MessageCircle className="h-7 w-7" />
                <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300 animate-pulse" />
              </div>
            </Button>

            {/* Unread Badge */}
            {unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center animate-bounce pointer-events-none z-20"
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </Badge>
            )}

            {/* Pulse Animation */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20 pointer-events-none" />
          </div>
        )}

        {/* Chat Window */}
        {isOpen && (
          <Card
            className={cn(
              "w-96 shadow-2xl transition-all duration-300 border-0 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 backdrop-blur-sm relative z-10",
              isMinimized ? "h-16" : "h-[600px]",
            )}
          >
            {/* Chat Header */}
            <CardHeader className="pb-3 bg-gradient-to-r from-blue-300 to-purple-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10 border-2 border-white/30">
                      <AvatarFallback className="bg-white/20 text-white">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{t.chat.title}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/30">
                        {isTyping ? t.chat.typing : t.chat.online}
                      </Badge>
                      {isTyping && <Loader2 className="h-3 w-3 animate-spin" />}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-1">


                    
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearChat}
                        className="h-8 w-8 p-0 text-white hover:bg-white/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{t.chat.clear}</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsMinimized(!isMinimized)}
                        className="h-8 w-8 p-0 text-white hover:bg-white/20"
                      >
                        {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{isMinimized ? t.chat.maximize : t.chat.minimize}</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsOpen(false)}
                        className="h-8 w-8 p-0 text-white hover:bg-white/20"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{t.chat.close}</TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </CardHeader>

            {/* Chat Content */}
            {!isMinimized && (
              <CardContent className="p-0 flex flex-col h-[calc(600px-100px)]">
                {/* Messages Area */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex items-start space-x-3 group animate-in slide-in-from-bottom-2 duration-300",
                          message.isUser && "flex-row-reverse space-x-reverse",
                        )}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <Avatar className="h-8 w-8 shadow-md">
                          <AvatarFallback
                            className={cn(
                              "transition-colors",
                              message.isUser
                                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                                : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 dark:from-gray-700 dark:to-gray-600 dark:text-gray-200",
                            )}
                          >
                            {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                          </AvatarFallback>
                        </Avatar>

                        <div className={cn("max-w-[75%] group relative")}>
                          <div
                            className={cn(
                              "rounded-2xl p-4 text-sm shadow-md transition-all duration-200 hover:shadow-lg",
                              message.isUser
                                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-md"
                                : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-bl-md",
                            )}
                          >
                            <p className="whitespace-pre-wrap leading-relaxed">{message.message}</p>
                            <div className="flex items-center justify-between mt-2">
                              <p
                                className={cn("text-xs opacity-70", message.isUser ? "text-white/70" : "text-gray-500")}
                              >
                                {message.timestamp.toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>

                              {!message.isUser && (
                                <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => copyMessage(message.message)}
                                    className="h-6 w-6 p-0"
                                  >
                                    <Copy className="h-3 w-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <ThumbsUp className="h-3 w-3" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <ThumbsDown className="h-3 w-3" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Typing indicator */}
                    {isTyping && (
                      <div className="flex items-start space-x-3 animate-in slide-in-from-bottom-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-md p-4 shadow-md">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div
                                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0ms" }}
                              />
                              <div
                                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "150ms" }}
                              />
                              <div
                                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "300ms" }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{t.chat.thinking}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <Separator />

                {/* Error Display */}
                {error && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border-t border-red-200 dark:border-red-800">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={retryLastMessage}
                        className="h-6 text-xs text-red-600 hover:text-red-700 hover:bg-red-100"
                      >
                        <RotateCcw className="h-3 w-3 mr-1" />
                        {t.chat.retry}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50">
                  <div className="flex space-x-3">
                    <div className="flex-1 relative">
                      <Input
                        ref={inputRef}
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={t.chat.placeholder}
                        disabled={isLoading}
                        className="pr-12 rounded-full border-2 focus:border-blue-500 transition-colors"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
                        {inputMessage.length}/500
                      </div>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isLoading}
                      className="rounded-full h-10 w-10 p-0 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center justify-center mt-3 space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setInputMessage("How can I register for a webinar?")}
                      className="text-xs rounded-full"
                    >
                      Register for webinar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setInputMessage("What webinars are available?")}
                      className="text-xs rounded-full"
                    >
                      Browse webinars
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        )}
      </div>
    </TooltipProvider>
  )
}
