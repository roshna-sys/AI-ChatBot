"use client"

import { useState } from "react"
import ChatTab from "@/components/tabs/chat-tab"
import DashboardTab from "@/components/tabs/dashboard-tab"
import CalendarTab from "@/components/tabs/calendar-tab"
import SummaryTab from "@/components/tabs/summary-tab"
import { TaskProvider } from "@/contexts/task-context"
import NotificationCenter from "@/components/reminder/notification-center"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"chat" | "dashboard" | "calendar" | "summary">("chat")

  const tabs = [
    { id: "chat", label: "Chat", icon: "💬" },
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "calendar", label: "Calendar", icon: "📅" },
    { id: "summary", label: "Summary", icon: "📈" },
  ]

  return (
    <TaskProvider>
      <main className="min-h-screen bg-background text-foreground">
        <NotificationCenter />

        {/* Tab Navigation */}
        <nav className="sticky top-0 z-40 border-b border-border bg-card">
          <div className="flex items-center justify-center gap-8 px-6 py-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Tab Content */}
        <div className="min-h-[calc(100vh-80px)]">
          {activeTab === "chat" && <ChatTab />}
          {activeTab === "dashboard" && <DashboardTab />}
          {activeTab === "calendar" && <CalendarTab />}
          {activeTab === "summary" && <SummaryTab />}
        </div>
      </main>
    </TaskProvider>
  )
}
