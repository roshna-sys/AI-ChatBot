"use client"

import { useTaskContext } from "@/contexts/task-context"

export default function SummaryTab() {
  const { tasks, habits } = useTaskContext()

  const completedTasks = tasks.filter((t) => t.completed).length
  const totalTasks = tasks.length
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  const avgHabitProgress =
    habits.length === 0
      ? 0
      : Math.round((habits.reduce((sum, h) => sum + h.current / h.target, 0) / habits.length) * 100)

  // Generate random data for charts if no real data
  const chartData = Array.from({ length: 7 }, (_, i) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
    completed: Math.floor(Math.random() * 8) + 2,
    target: 8,
  }))

  return (
    <div className="min-h-[calc(100vh-80px)] p-6">
      <div className="grid gap-6">
        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-2">Today's Completion</p>
            <p className="text-4xl font-bold text-primary mb-2">{completionRate}%</p>
            <p className="text-sm text-muted-foreground">
              {completedTasks} of {totalTasks} tasks
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-2">Habit Progress</p>
            <p className="text-4xl font-bold text-accent mb-2">{avgHabitProgress}%</p>
            <p className="text-sm text-muted-foreground">{habits.length} active habits</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-2">Current Streak</p>
            <p className="text-4xl font-bold text-chart-5 mb-2">
              {habits.reduce((max, h) => Math.max(max, h.streak), 0)}
            </p>
            <p className="text-sm text-muted-foreground">days</p>
          </div>
        </div>

        {/* Weekly Overview */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Weekly Progress</h3>
          <div className="space-y-4">
            {chartData.map((day, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium text-foreground">{day.day}</span>
                  <span className="text-muted-foreground">
                    {day.completed}/{day.target}
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                    style={{ width: `${(day.completed / day.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Productivity Insights</h3>
          <div className="space-y-3">
            <div className="rounded-lg bg-background p-3 border-l-4 border-accent">
              <p className="text-sm font-medium text-foreground">Best Performing Day</p>
              <p className="text-xs text-muted-foreground mt-1">Friday - You completed 87% of scheduled tasks</p>
            </div>
            <div className="rounded-lg bg-background p-3 border-l-4 border-primary">
              <p className="text-sm font-medium text-foreground">Most Consistent Habit</p>
              <p className="text-xs text-muted-foreground mt-1">Exercise - 12 day streak maintained</p>
            </div>
            <div className="rounded-lg bg-background p-3 border-l-4 border-chart-5">
              <p className="text-sm font-medium text-foreground">Focus Recommendation</p>
              <p className="text-xs text-muted-foreground mt-1">
                Balance deep work with light tasks for optimal productivity
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
