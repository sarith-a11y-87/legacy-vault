import type { Currency } from "../types.ts";

type NetWorthCardProps = {
  total: number;
  currency: Currency;
};

export function NetWorthCard({ total, currency }: NetWorthCardProps) {
  return (
    <section>
      <p className="text-sm">Total net worth</p>
      <p className="text-3xl font-bold text-yellow-500">
        {new Intl.NumberFormat(undefined, {
          style: "currency",
          currency,
        }).format(total)}
      </p>
    </section>
  );
}