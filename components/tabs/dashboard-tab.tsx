"use client"

import { useState } from "react"
import TaskManager from "@/components/dashboard/task-manager"
import HabitTracker from "@/components/dashboard/habit-tracker"
import CognitiveLoad from "@/components/dashboard/cognitive-load"
import ReminderSettings from "@/components/dashboard/reminder-settings"

export default function DashboardTab() {
  const [activeSection, setActiveSection] = useState<"tasks" | "habits" | "load" | "reminders">("tasks")

  return (
    <div className="grid min-h-[calc(100vh-80px)] grid-cols-1 gap-6 p-6 lg:grid-cols-3">
      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-24 space-y-2">
          {["tasks", "habits", "load", "reminders"].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section as any)}
              className={`w-full rounded-lg px-4 py-3 text-left font-medium transition-colors ${
                activeSection === section
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              {section === "tasks" && "Tasks"}
              {section === "habits" && "Habits"}
              {section === "load" && "Cognitive Load"}
              {section === "reminders" && "Reminders"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-2">
        {activeSection === "tasks" && <TaskManager />}
        {activeSection === "habits" && <HabitTracker />}
        {activeSection === "load" && <CognitiveLoad />}
        {activeSection === "reminders" && <ReminderSettings />}
      </div>
    </div>
  )
}
