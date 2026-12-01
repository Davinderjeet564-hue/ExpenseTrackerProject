import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatsProps {
  income: number;
  expense: number;
}

function formatCurrency(value: number) {
  const abs = Math.abs(value).toFixed(2);
  return value < 0 ? `-$${abs}` : `$${abs}`;
}

function Stats({ income = 0, expense = 0 }: StatsProps) {
  const balance = income - expense;

  return (
    <section aria-label="This month summary" className="w-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Balance */}
        <Card className="border border-border/80 bg-card/80 backdrop-blur-sm transition-colors hover:border-primary/30">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Balance
              </span>
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Wallet className="size-4" aria-hidden="true" />
              </div>
            </div>
            <div>
              <p
                className={`text-2xl font-bold tracking-tight tabular-nums ${
                  balance < 0 ? "text-rose-600 dark:text-rose-400" : "text-foreground"
                }`}
              >
                {formatCurrency(balance)}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Net this month
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Income */}
        <Card className="border border-border/80 bg-card/80 backdrop-blur-sm transition-colors hover:border-emerald-500/30">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Income
              </span>
              <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ArrowDownLeft className="size-4" aria-hidden="true" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatCurrency(income)}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Total inflow
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Spending */}
        <Card className="border border-border/80 bg-card/80 backdrop-blur-sm transition-colors hover:border-rose-500/30">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Spending
              </span>
              <div className="flex size-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight tabular-nums text-rose-600 dark:text-rose-400">
                {formatCurrency(expense)}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Total outflow
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default Stats;
