"use client"

import { useEffect, useRef, useState } from "react"
import ChatMessage from "@/components/chat/chat-message"
import ChatInput from "@/components/chat/chat-input"
import { useTaskContext } from "@/contexts/task-context"

interface Message {
  role: "user" | "assistant"
  content: string
}

const QUICK_PROMPTS = [
  { text: "Show my upcoming schedule", icon: "📅" },
  { text: "Add a task for me", icon: "➕" },
  { text: "Motivate me", icon: "💪" },
  { text: "Productivity tips", icon: "⚡" },
  { text: "What should I prioritize?", icon: "🎯" },
  { text: "Show weekly overview", icon: "📊" },
]

export default function ChatTab() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [addingTask, setAddingTask] = useState(false)
  const [taskStep, setTaskStep] = useState<"name" | "time" | "category" | null>(null)
  const [tempTask, setTempTask] = useState({ name: "", time: "", category: "morning" })

  const { addTask } = useTaskContext()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [mood, setMood] = useState<string>("normal")

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleMoodCheck = (selectedMood: string) => {
    setMood(selectedMood)
    const moodMessages = {
      stressed: "I feel a bit overwhelmed. Can you help me with a lighter schedule today?",
      energetic: "I feel energetic today! I can take on more challenging tasks.",
      tired: "I feel tired today. Can you suggest a relaxed schedule?",
      focused: "I feel focused today. What should I prioritize?",
    }

    const message = moodMessages[selectedMood as keyof typeof moodMessages] || moodMessages["stressed"]
    sendMessage(message)
  }

  const handleTaskCreation = (userInput: string) => {
    if (!addingTask) {
      setAddingTask(true)
      setTaskStep("name")
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Great! What's the name of the task you'd like to add?" },
      ])
      return
    }

    if (taskStep === "name") {
      setTempTask((prev) => ({ ...prev, name: userInput }))
      setTaskStep("time")
      setMessages((prev) => [
        ...prev,
        { role: "user", content: userInput },
        {
          role: "assistant",
          content: "When would you like to schedule it? (morning/afternoon/evening)",
        },
      ])
      setInput("")
      return
    }

    if (taskStep === "time") {
      const validTime = ["morning", "afternoon", "evening"].includes(userInput.toLowerCase())
      if (!validTime) {
        setMessages((prev) => [
          ...prev,
          { role: "user", content: userInput },
          { role: "assistant", content: "Please choose: morning, afternoon, or evening" },
        ])
        setInput("")
        return
      }

      setTempTask((prev) => ({ ...prev, category: userInput.toLowerCase() as any }))
      setTaskStep("category")

      const newTask = {
        title: tempTask.name,
        description: "",
        timeBlock: userInput.toLowerCase(),
        priority: "medium" as const,
        category: userInput.toLowerCase() as "morning" | "afternoon" | "evening",
        completed: false,
        estimatedTime: 30,
        subtasks: [],
        cognitiveLoad: "medium" as const,
      }

      addTask(newTask)
      setAddingTask(false)
      setTaskStep(null)
      setTempTask({ name: "", time: "", category: "morning" })

      setMessages((prev) => [
        ...prev,
        { role: "user", content: userInput },
        {
          role: "assistant",
          content: `Task "${tempTask.name}" has been added to your ${userInput.toLowerCase()} schedule!`,
        },
      ])
      setInput("")
      return
    }
  }

  const sendMessage = async (messageContent: string) => {
    if (!messageContent.trim()) return

    if (addingTask) {
      handleTaskCreation(messageContent)
      return
    }

    if (messageContent.toLowerCase().includes("add a task")) {
      handleTaskCreation(messageContent)
      return
    }

    const userMessage: Message = { role: "user", content: messageContent }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split("\n")

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim()
              if (data === "[DONE]") continue

              try {
                const parsed = JSON.parse(data)
                const content = parsed.choices?.[0]?.delta?.content
                if (content) {
                  assistantMessage += content
                }
              } catch {
                // Ignore JSON parse errors
              }
            }
          }

          setMessages((prev) => {
            const updated = [...prev]
            if (updated[updated.length - 1]?.role === "assistant") {
              updated[updated.length - 1].content = assistantMessage
            } else {
              updated.push({ role: "assistant", content: assistantMessage })
            }
            return updated
          })
        }
      }
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickPrompt = (prompt: string) => {
    sendMessage(prompt)
  }

  return (
    <div className="flex h-[calc(100vh-80px)] flex-col">
      {/* Mood Check */}
      <div className="border-b border-border bg-card px-6 py-4">
        <p className="mb-3 text-sm font-medium text-foreground">How are you feeling today?</p>
        <div className="flex gap-2">
          {["stressed", "energetic", "tired", "focused"].map((m) => (
            <button
              key={m}
              onClick={() => handleMoodCheck(m)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                mood === m
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-muted"
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="text-center mb-8">
              <p className="text-2xl font-bold text-foreground mb-2">Welcome to Your Daily Planner</p>
              <p className="text-muted-foreground">Start by telling me about your day or ask for a plan</p>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              {QUICK_PROMPTS.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickPrompt(prompt.text)}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all hover:bg-muted hover:border-primary"
                >
                  <span>{prompt.icon}</span>
                  <span className="text-left">{prompt.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, index) => <ChatMessage key={index} message={message} />)
        )}
        {isLoading && (
          <div className="flex justify-center py-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput input={input} setInput={setInput} onSend={sendMessage} isLoading={isLoading} />
    </div>
  )
}
