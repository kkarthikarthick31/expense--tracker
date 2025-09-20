"use client"

import { useState, useEffect } from "react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseSummary } from "@/components/expense-summary"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  CreditCard,
  PlusCircle,
  BarChart3,
  Settings,
  Bell,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Filter,
  Download,
  Upload,
  Search,
  RefreshCw,
  Target,
  Wallet,
  PieChart,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

export interface Expense {
  id: string
  amount: number
  category: "Food" | "Travel" | "Shopping" | "Other" | "Entertainment" | "Bills" | "Healthcare" | "Education"
  description: string
  date: string
  paymentMethod: "Cash" | "Card" | "Online"
  status: "Completed" | "Pending" | "Failed"
}

const sampleExpenses: Expense[] = [
  {
    id: "1",
    amount: 45.5,
    category: "Food",
    description: "Lunch at Italian Restaurant",
    date: "2024-01-15",
    paymentMethod: "Card",
    status: "Completed",
  },
  {
    id: "2",
    amount: 120.0,
    category: "Shopping",
    description: "Winter Jacket",
    date: "2024-01-14",
    paymentMethod: "Online",
    status: "Completed",
  },
  {
    id: "3",
    amount: 25.75,
    category: "Entertainment",
    description: "Movie Tickets",
    date: "2024-01-14",
    paymentMethod: "Card",
    status: "Completed",
  },
  {
    id: "4",
    amount: 85.3,
    category: "Bills",
    description: "Electricity Bill",
    date: "2024-01-13",
    paymentMethod: "Online",
    status: "Completed",
  },
  {
    id: "5",
    amount: 32.2,
    category: "Food",
    description: "Grocery Shopping",
    date: "2024-01-13",
    paymentMethod: "Cash",
    status: "Completed",
  },
  {
    id: "6",
    amount: 200.0,
    category: "Healthcare",
    description: "Doctor Visit",
    date: "2024-01-12",
    paymentMethod: "Card",
    status: "Completed",
  },
  {
    id: "7",
    amount: 15.99,
    category: "Entertainment",
    description: "Netflix Subscription",
    date: "2024-01-12",
    paymentMethod: "Online",
    status: "Completed",
  },
  {
    id: "8",
    amount: 67.4,
    category: "Travel",
    description: "Gas Station",
    date: "2024-01-11",
    paymentMethod: "Card",
    status: "Completed",
  },
]

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>(sampleExpenses)
  const [activeTab, setActiveTab] = useState("dashboard")

  useEffect(() => {
    const savedExpenses = localStorage.getItem("daily-expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("daily-expenses", JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense: Omit<Expense, "id" | "date">) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0],
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const editExpense = (id: string, updatedExpense: Omit<Expense, "id" | "date">) => {
    setExpenses((prev) => prev.map((expense) => (expense.id === id ? { ...expense, ...updatedExpense } : expense)))
  }

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const todayExpenses = expenses
    .filter((expense) => expense.date === new Date().toISOString().split("T")[0])
    .reduce((sum, expense) => sum + expense.amount, 0)

  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "transactions", label: "Transactions", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "budget", label: "Budget", icon: Target },
    { id: "reports", label: "Reports", icon: PieChart },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const monthlyData = [
    { month: "Jan", income: 5000, expenses: 3200, savings: 1800 },
    { month: "Feb", income: 5200, expenses: 3400, savings: 1800 },
    { month: "Mar", income: 4800, expenses: 3100, savings: 1700 },
    { month: "Apr", income: 5100, expenses: 3300, savings: 1800 },
    { month: "May", income: 5300, expenses: 3500, savings: 1800 },
    { month: "Jun", income: 5000, expenses: 3200, savings: 1800 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl text-gray-800">ExpenseTrack Pro</h1>
                  <p className="text-sm text-gray-500">Advanced Finance Management</p>
                </div>
              </div>

              <nav className="flex items-center gap-1">
                {navItems.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className={`gap-2 ${
                      activeTab === item.id
                        ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                        : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                    }`}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Search className="w-4 h-4" />
                Search
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button
                size="sm"
                className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              >
                <PlusCircle className="w-4 h-4" />
                Add Expense
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <Wallet className="w-4 h-4" />
                    Current Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">${(8500 - totalExpenses).toFixed(2)}</div>
                  <div className="flex items-center gap-1 text-sm opacity-90">
                    <TrendingUp className="w-4 h-4" />
                    +12.5% from last month
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <ArrowUpRight className="w-4 h-4" />
                    Monthly Income
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">$8,500</div>
                  <div className="flex items-center gap-1 text-sm opacity-90">
                    <TrendingUp className="w-4 h-4" />
                    +8.2% increase
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-red-500 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <ArrowDownRight className="w-4 h-4" />
                    Total Expenses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">${totalExpenses.toFixed(2)}</div>
                  <div className="flex items-center gap-1 text-sm opacity-90">
                    <TrendingDown className="w-4 h-4" />
                    -3.1% from last month
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Savings Goal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">$2,150</div>
                  <div className="flex items-center gap-1 text-sm opacity-90">
                    <TrendingUp className="w-4 h-4" />
                    86% of monthly goal
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-gray-800 flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Expense Trends
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      7D
                    </Button>
                    <Button variant="outline" size="sm" className="bg-indigo-100 text-indigo-700">
                      30D
                    </Button>
                    <Button variant="outline" size="sm">
                      90D
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-between gap-2 px-4">
                    {monthlyData.map((data, index) => (
                      <div key={data.month} className="flex flex-col items-center gap-2 flex-1">
                        <div className="flex flex-col gap-1 w-full">
                          <div
                            className="bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-t-md transition-all hover:from-indigo-600 hover:to-indigo-500"
                            style={{ height: `${(data.income / 6000) * 120}px` }}
                          ></div>
                          <div
                            className="bg-gradient-to-t from-red-500 to-red-400 rounded-b-md transition-all hover:from-red-600 hover:to-red-500"
                            style={{ height: `${(data.expenses / 6000) * 120}px` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-6 mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Income</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Expenses</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-gray-800 flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Category Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(categoryTotals).map(([category, amount], index) => {
                      const colors = [
                        "bg-gradient-to-r from-blue-500 to-blue-600",
                        "bg-gradient-to-r from-emerald-500 to-emerald-600",
                        "bg-gradient-to-r from-orange-500 to-orange-600",
                        "bg-gradient-to-r from-purple-500 to-purple-600",
                        "bg-gradient-to-r from-pink-500 to-pink-600",
                        "bg-gradient-to-r from-indigo-500 to-indigo-600",
                        "bg-gradient-to-r from-teal-500 to-teal-600",
                        "bg-gradient-to-r from-red-500 to-red-600",
                      ]
                      const percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0

                      return (
                        <div key={category} className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full ${colors[index % colors.length]}`}></div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm font-medium text-gray-700">{category}</span>
                              <span className="text-sm text-gray-600">${amount.toFixed(0)}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${colors[index % colors.length]}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-gray-800 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Recent Transactions
                  </CardTitle>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {expenses.slice(0, 6).map((expense) => (
                      <div
                        key={expense.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">{expense.category[0]}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{expense.description}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <span>{expense.category}</span>
                              <span>•</span>
                              <span>{expense.paymentMethod}</span>
                              <Badge
                                variant={expense.status === "Completed" ? "default" : "secondary"}
                                className="text-xs"
                              >
                                {expense.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-800">-${expense.amount.toFixed(2)}</p>
                          <p className="text-sm text-gray-500">{expense.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-gray-800 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    className="w-full justify-start gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    onClick={() => setActiveTab("add")}
                  >
                    <PlusCircle className="w-4 h-4" />
                    Add New Expense
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
                    <Upload className="w-4 h-4" />
                    Import Expenses
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
                    <Target className="w-4 h-4" />
                    Set Budget Goal
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 bg-transparent">
                    <BarChart3 className="w-4 h-4" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "transactions" && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-gray-800 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                All Transactions
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} onEditExpense={editExpense} />
            </CardContent>
          </Card>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-800 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Detailed Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ExpenseSummary expenses={expenses} />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "add" && (
          <Card className="border-0 shadow-lg max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-gray-800 flex items-center gap-2">
                <PlusCircle className="w-5 h-5" />
                Add New Expense
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseForm onAddExpense={addExpense} />
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
