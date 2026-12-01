import React, { useEffect } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import SearchBar from "./components/SearchBar";
import AddTransaction from "./components/AddTransaction";
import RecentTransactions from "./components/ShowRecentTransaction";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Expense {
  id: string;
  text: string;
  amount: number;
  category: string;
  date: string;
  type: "Expense";
}

export interface Income {
  id: string;
  amount: number;
  date: string;
  type: "Income";
}

export interface Transaction {
  expense: Expense[];
  income: Income[];
}

function App() {
  const [transactions, setTransactions] = React.useState<Transaction>(() => {
    const stored = localStorage.getItem("transactions");
    return stored ? JSON.parse(stored) : { expense: [], income: [] };
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(transaction: Expense | Income) {
    if ("category" in transaction) {
      setTransactions((prev) => ({
        ...prev,
        expense: [...prev.expense, transaction],
      }));
    } else {
      setTransactions((prev) => ({
        ...prev,
        income: [...prev.income, transaction],
      }));
    }
  }

  function deleteExpense(id: string) {
    setTransactions((prev) => ({
      ...prev,
      expense: prev.expense.filter((item) => item.id !== id),
    }));
  }

  function saveTransaction(transaction: Expense | Income) {
    setTransactions((prev) => {
      if ("category" in transaction) {
        const exists = prev.expense.some((item) => item.id === transaction.id);
        return {
          ...prev,
          expense: exists
            ? prev.expense.map((item) =>
                item.id === transaction.id ? transaction : item,
              )
            : [...prev.expense, transaction],
        };
      } else {
        const exists = prev.income.some((item) => item.id === transaction.id);
        return {
          ...prev,
          income: exists
            ? prev.income.map((item) =>
                item.id === transaction.id ? transaction : item,
              )
            : [...prev.income, transaction],
        };
      }
    });
    setShowModal(false);
    setEditingExpense(null);
  }

  const [showModal, setShowModal] = React.useState(false);
  const [editingExpense, setEditingExpense] = React.useState<Expense | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredExpenses = transactions.expense.filter(
    (item) =>
      item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <Stats
          income={transactions.income.reduce(
            (acc, curr) => acc + curr.amount,
            0,
          )}
          expense={transactions.expense.reduce(
            (acc, curr) => acc + curr.amount,
            0,
          )}
        />

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <SearchBar onSearch={setSearchQuery} />
          <Button
            type="button"
            onClick={() => setShowModal(true)}
            className="h-10 shrink-0 cursor-pointer gap-2 px-4"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add Transaction
          </Button>
        </div>

        {showModal && (
          <AddTransaction
            onClose={() => setShowModal(false)}
            setTransaction={addTransaction}
          />
        )}

        {editingExpense && (
          <AddTransaction
            onClose={() => setEditingExpense(null)}
            setTransaction={saveTransaction}
            editingTransaction={editingExpense}
          />
        )}

        <RecentTransactions
          expense={filteredExpenses}
          onDelete={deleteExpense}
          onEdit={setEditingExpense}
        />
      </main>
    </div>
  );
}

export default App;
