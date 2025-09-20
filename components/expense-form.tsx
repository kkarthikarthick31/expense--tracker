"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Expense } from "@/app/page"
import { DollarSign, Tag, FileText } from "lucide-react"

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, "id" | "date">) => void
}

export function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Expense["category"] | "">("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !category || !description) {
      return
    }

    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 300))

    onAddExpense({
      amount: Number.parseFloat(amount),
      category: category as Expense["category"],
      description,
    })

    setAmount("")
    setCategory("")
    setDescription("")
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <Label htmlFor="amount" className="text-gray-700 font-semibold text-sm flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Amount ($)
          </Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 text-gray-900"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="category" className="text-gray-700 font-semibold text-sm flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Category
          </Label>
          <Select value={category} onValueChange={(value) => setCategory(value as Expense["category"])}>
            <SelectTrigger className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500">
              <SelectValue placeholder="Select category" />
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

      <div className="space-y-3">
        <Label htmlFor="description" className="text-gray-700 font-semibold text-sm flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="What did you spend on?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 resize-none"
        />
      </div>

      <Button
        type="submit"
        className={`w-full h-12 font-semibold transition-all duration-300 ${
          isSubmitting
            ? "bg-emerald-400 animate-pulse"
            : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 hover:shadow-lg"
        }`}
        disabled={!amount || !category || !description || isSubmitting}
      >
        {isSubmitting ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Adding Expense...
          </div>
        ) : (
          "Add Expense"
        )}
      </Button>
    </form>
  )
}
