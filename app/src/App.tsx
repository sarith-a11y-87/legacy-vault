import { assets } from "./data";
import { totalNetWorth } from "./utils";
import { NetWorthCard } from "./components/NetWorthCard";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <h1 className="text-2xl font-semibold text-amber-400">Legacy Vault</h1>
      <NetWorthCard total={totalNetWorth(assets)} currency="USD" />
    </main>
  );
}