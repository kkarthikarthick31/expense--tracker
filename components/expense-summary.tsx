"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Expense } from "@/app/page"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

const categoryColors = {
  Food: "bg-chart-1",
  Travel: "bg-chart-2",
  Shopping: "bg-chart-3",
  Other: "bg-chart-4",
}

const categoryEmojis = {
  Food: "🍽️",
  Travel: "✈️",
  Shopping: "🛍️",
  Other: "📝",
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<Expense["category"], number>,
  )

  const categories: Expense["category"][] = ["Food", "Travel", "Shopping", "Other"]

  if (expenses.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground text-lg">No expenses to summarize yet.</p>
        <p className="text-muted-foreground">Add some expenses to see your spending breakdown!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const amount = categoryTotals[category] || 0
          const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0

          return (
            <Card key={category}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center space-x-2">
                  <span className="text-lg">{categoryEmojis[category]}</span>
                  <span>{category}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-primary">${amount.toFixed(2)}</div>
                  <Progress value={percentage} className="h-2" />
                  <div className="text-xs text-muted-foreground">{percentage.toFixed(1)}% of total</div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {expenses.slice(0, 5).map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{categoryEmojis[expense.category]}</span>
                  <div>
                    <p className="font-medium text-sm">{expense.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {expense.category} • {new Date(expense.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">${expense.amount.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
