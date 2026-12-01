import {
  Bus,
  Utensils,
  Receipt,
  Newspaper,
  Shirt,
  Home,
  HelpCircle,
  ShoppingBag,
  Pencil,
  Trash2,
  ReceiptText,
} from "lucide-react";
import type { Expense } from "../App";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ShowRecentTransactionsProps {
  expense: Expense[];
  onDelete: (id: string) => void;
  onEdit: (transaction: Expense) => void;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Groceries":
      return <ShoppingBag className="size-5" aria-hidden="true" />;
    case "Food":
      return <Utensils className="size-5" aria-hidden="true" />;
    case "Transport":
      return <Bus className="size-5" aria-hidden="true" />;
    case "Utilities":
      return <Home className="size-5" aria-hidden="true" />;
    case "Shopping":
      return <Shirt className="size-5" aria-hidden="true" />;
    case "Bills":
      return <Receipt className="size-5" aria-hidden="true" />;
    case "Subscription":
      return <Newspaper className="size-5" aria-hidden="true" />;
    default:
      return <HelpCircle className="size-5" aria-hidden="true" />;
  }
}

function getCategoryStyles(category: string) {
  switch (category) {
    case "Groceries":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    case "Food":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400";
    case "Transport":
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400";
    case "Utilities":
      return "bg-orange-500/10 text-orange-600 dark:text-orange-400";
    case "Shopping":
      return "bg-pink-500/10 text-pink-600 dark:text-pink-400";
    case "Bills":
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400";
    case "Subscription":
      return "bg-violet-500/10 text-violet-600 dark:text-violet-400";
    default:
      return "bg-muted text-muted-foreground";
  }
}

function ShowRecentTransactions({
  expense,
  onDelete,
  onEdit,
}: ShowRecentTransactionsProps) {
  return (
    <section aria-label="Recent expenses" className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-lg font-semibold tracking-tight">
            Recent Expenses
          </h2>
          <Badge variant="secondary" className="tabular-nums">
            {expense.length}
          </Badge>
        </div>
      </div>

      {expense.length === 0 ? (
        <Card className="border-dashed border-border/80 bg-card/50">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ReceiptText className="size-6" aria-hidden="true" />
            </div>
            <p className="text-base font-medium text-foreground">
              No expenses yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add a transaction or adjust your search to see expenses here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {expense.map((transaction) => (
            <Card
              key={transaction.id}
              size="sm"
              className="group border border-border/80 bg-card/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md"
            >
              <CardContent className="flex flex-row items-center gap-3.5">
                {/* Category Icon */}
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${getCategoryStyles(
                    transaction.category,
                  )}`}
                >
                  {getCategoryIcon(transaction.category)}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-foreground">
                    {transaction.text}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {transaction.date}
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-medium uppercase tracking-wider"
                    >
                      {transaction.category}
                    </Badge>
                  </div>
                </div>

                {/* Amount & Actions */}
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-base font-bold tracking-tight text-rose-600 tabular-nums dark:text-rose-400">
                    -${transaction.amount.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => onEdit(transaction)}
                      aria-label={`Edit ${transaction.text}`}
                      className="cursor-pointer text-muted-foreground hover:text-foreground"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => onDelete(transaction.id)}
                      aria-label={`Delete ${transaction.text}`}
                      className="cursor-pointer text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

export default ShowRecentTransactions;
