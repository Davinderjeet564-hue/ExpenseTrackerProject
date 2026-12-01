import React, { useState } from "react";
import type { Expense, Income } from "../App";
import {
  Bus,
  Utensils,
  Receipt,
  Newspaper,
  Shirt,
  Home,
  HelpCircle,
  ShoppingBag,
  Calendar,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AddTransactionProps {
  onClose: () => void;
  setTransaction: (transaction: Expense | Income) => void;
  editingTransaction?: Expense | null;
}

const CATEGORIES = [
  { value: "Groceries", label: "Groceries", icon: ShoppingBag },
  { value: "Food", label: "Food", icon: Utensils },
  { value: "Transport", label: "Transport", icon: Bus },
  { value: "Utilities", label: "Utilities", icon: Home },
  { value: "Shopping", label: "Shopping", icon: Shirt },
  { value: "Bills", label: "Bills", icon: Receipt },
  { value: "Subscription", label: "Subscription", icon: Newspaper },
  { value: "Other", label: "Other", icon: HelpCircle },
];

function AddTransaction({
  onClose,
  setTransaction,
  editingTransaction,
}: AddTransactionProps) {
  const [type, setType] = useState<"income" | "expense">(
    editingTransaction
      ? editingTransaction.type === "Expense"
        ? "expense"
        : "income"
      : "expense",
  );

  const [description, setDescription] = useState(
    editingTransaction?.text || "",
  );
  const [amount, setAmount] = useState(
    editingTransaction?.amount.toString() || "",
  );
  const [category, setCategory] = useState(editingTransaction?.category || "");
  const [date] = useState(
    editingTransaction?.date || new Date().toISOString().split("T")[0],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!type) return;

    if (type === "expense") {
      const expense: Expense = {
        id: editingTransaction?.id || Date.now().toString(),
        text: description || "Untitled",
        amount: Number(amount) || 0,
        category: category || "General",
        date,
        type: "Expense",
      };
      setTransaction(expense);
    } else {
      const income: Income = {
        id: editingTransaction?.id || Date.now().toString(),
        amount: Number(amount) || 0,
        date,
        type: "Income",
      };
      setTransaction(income);
    }

    onClose();
  };

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingTransaction ? "Update Expense" : "Add Transaction"}
          </DialogTitle>
          <DialogDescription>
            {editingTransaction
              ? "Edit the details of your recorded expense."
              : "Record a new expense or income entry for this month."}
          </DialogDescription>
        </DialogHeader>

        {!editingTransaction && (
          <div
            className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
            role="tablist"
            aria-label="Transaction type"
          >
            <Button
              type="button"
              role="tab"
              aria-selected={type === "expense"}
              variant={type === "expense" ? "default" : "ghost"}
              size="sm"
              className="cursor-pointer"
              onClick={() => setType("expense")}
            >
              Expense
            </Button>
            <Button
              type="button"
              role="tab"
              aria-selected={type === "income"}
              variant={type === "income" ? "default" : "ghost"}
              size="sm"
              className="cursor-pointer"
              onClick={() => setType("income")}
            >
              Income
            </Button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Calendar className="size-3.5" aria-hidden="true" />
            <span>{date}</span>
          </div>

          {type === "expense" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Input
                type="text"
                id="description"
                name="description"
                placeholder="e.g. Morning coffee"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                autoFocus
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              type="number"
              step="0.01"
              min="0"
              id="amount"
              name="amount"
              placeholder="e.g. 50.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="tabular-nums"
              autoFocus={type === "income"}
            />
          </div>

          {type === "expense" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={category}
                onValueChange={(val) => setCategory(val ?? "")}
              >
                <SelectTrigger id="category" className="w-full cursor-pointer">
                  <SelectValue>
                    {category || (
                      <span className="text-muted-foreground">
                        Select a category
                      </span>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <SelectItem
                        key={cat.value}
                        value={cat.value}
                        className="cursor-pointer"
                      >
                        <Icon
                          className="size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span>{cat.label}</span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          )}

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button type="submit" className="cursor-pointer">
              {editingTransaction ? "Update" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddTransaction;
