"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Trash2, Edit, Calendar } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
  onEditExpense: (id: string, expense: Omit<Expense, "id" | "date">) => void
}

const categoryColors = {
  Food: "bg-chart-1 text-white",
  Travel: "bg-chart-2 text-chart-2-foreground",
  Shopping: "bg-chart-3 text-white",
  Other: "bg-chart-4 text-white",
}

const categoryEmojis = {
  Food: "🍽️",
  Travel: "✈️",
  Shopping: "🛍️",
  Other: "📝",
}

export function ExpenseList({ expenses, onDeleteExpense, onEditExpense }: ExpenseListProps) {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [editAmount, setEditAmount] = useState("")
  const [editCategory, setEditCategory] = useState<Expense["category"] | "">("")
  const [editDescription, setEditDescription] = useState("")

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense)
    setEditAmount(expense.amount.toString())
    setEditCategory(expense.category)
    setEditDescription(expense.description)
  }

  const handleSaveEdit = () => {
    if (!editingExpense || !editAmount || !editCategory || !editDescription) {
      return
    }

    onEditExpense(editingExpense.id, {
      amount: Number.parseFloat(editAmount),
      category: editCategory as Expense["category"],
      description: editDescription,
    })

    setEditingExpense(null)
    setEditAmount("")
    setEditCategory("")
    setEditDescription("")
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground text-lg">No expenses recorded yet.</p>
        <p className="text-muted-foreground">Add your first expense to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense) => (
        <Card key={expense.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div className="text-2xl">{categoryEmojis[expense.category]}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Badge className={categoryColors[expense.category]}>{expense.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(expense.date).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{expense.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-xl font-bold text-primary">${expense.amount.toFixed(2)}</div>
                </div>
                <div className="flex space-x-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(expense)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Expense</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="edit-amount">Amount ($)</Label>
                            <Input
                              id="edit-amount"
                              type="number"
                              step="0.01"
                              min="0"
                              value={editAmount}
                              onChange={(e) => setEditAmount(e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="edit-category">Category</Label>
                            <Select
                              value={editCategory}
                              onValueChange={(value) => setEditCategory(value as Expense["category"])}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Food">🍽️ Food</SelectItem>
                                <SelectItem value="Travel">✈️ Travel</SelectItem>
                                <SelectItem value="Shopping">🛍️ Shopping</SelectItem>
                                <SelectItem value="Other">📝 Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-description">Description</Label>
                          <Textarea
                            id="edit-description"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            rows={3}
                          />
                        </div>
                        <Button onClick={handleSaveEdit} className="w-full">
                          Save Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDeleteExpense(expense.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
