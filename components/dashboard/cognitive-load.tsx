"use client"

import { useTaskContext } from "@/contexts/task-context"

export default function CognitiveLoad() {
  const { tasks } = useTaskContext()

  const deepWorkTasks = tasks.filter((t) => t.estimatedTime >= 90)
  const mediumFocusTasks = tasks.filter((t) => t.estimatedTime >= 30 && t.estimatedTime < 90)
  const lightTasks = tasks.filter((t) => t.estimatedTime < 30)

  const totalLoad = tasks.reduce((sum, t) => sum + t.estimatedTime, 0)
  const isOverloaded = totalLoad > 480 // 8 hours

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Cognitive Load Analysis</h3>

        {isOverloaded && (
          <div className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3">
            <p className="text-sm font-medium text-destructive">
              Warning: Your schedule appears overloaded. Consider removing or postponing some tasks.
            </p>
          </div>
        )}

        <div className="grid gap-4 mb-6">
          {[
            { label: "Deep Work", tasks: deepWorkTasks, color: "bg-destructive", icon: "🧠" },
            { label: "Medium Focus", tasks: mediumFocusTasks, color: "bg-accent", icon: "⚡" },
            { label: "Light Tasks", tasks: lightTasks, color: "bg-secondary", icon: "✨" },
          ].map(({ label, tasks: taskList, color, icon }) => {
            const minutes = taskList.reduce((sum, t) => sum + t.estimatedTime, 0)
            const percentage = (minutes / 480) * 100

            return (
              <div key={label} className="rounded-lg bg-background p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-foreground flex items-center gap-2">
                    <span className="text-lg">{icon}</span>
                    {label}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">{minutes} min</span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full ${color} transition-all`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{taskList.length} tasks</p>
              </div>
            )
          })}
        </div>

        <div className="rounded-lg bg-background p-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Daily Load</p>
            <p className="text-3xl font-bold text-foreground">
              {Math.floor(totalLoad / 60)}h {totalLoad % 60}m
            </p>
            <p className="text-xs text-muted-foreground mt-2">Recommended: 6-8 hours</p>
          </div>
        </div>
      </div>
    </div>
  )
}
