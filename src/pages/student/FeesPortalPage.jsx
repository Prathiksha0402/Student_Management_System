import { Download, IndianRupee } from "lucide-react";
import { feeStatus } from "../../data/mockData";

export default function FeesPortalPage() {
  const progress = (feeStatus.paid / feeStatus.total) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Fees & Billing</h1>
        <p className="text-slate-500">Payment history, dues & receipts</p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-center gap-3">
          <IndianRupee className="h-10 w-10 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-900">Amount due</p>
            <p className="text-2xl font-bold text-amber-800">₹{feeStatus.pending.toLocaleString()}</p>
            <p className="text-sm text-amber-700">Next due: {feeStatus.nextDue}</p>
          </div>
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-xl bg-amber-600 py-3 font-semibold text-white hover:bg-amber-700"
        >
          Pay online (UPI / Razorpay — Phase 2)
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Payment progress</p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-brand-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <p className="font-bold text-slate-800">₹{feeStatus.total.toLocaleString()}</p>
            <p className="text-slate-500">Total</p>
          </div>
          <div>
            <p className="font-bold text-emerald-600">₹{feeStatus.paid.toLocaleString()}</p>
            <p className="text-slate-500">Paid</p>
          </div>
          <div>
            <p className="font-bold text-amber-600">₹{feeStatus.pending.toLocaleString()}</p>
            <p className="text-slate-500">Due</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-slate-800">Payment history</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="flex justify-between rounded-lg bg-slate-50 p-3">
            <span>Installment 1 — Cash</span>
            <span className="font-medium">₹15,000</span>
          </li>
          <li className="flex justify-between rounded-lg bg-slate-50 p-3">
            <span>Installment 2 — UPI</span>
            <span className="font-medium">₹15,000</span>
          </li>
        </ul>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600"
        >
          <Download className="h-4 w-4" />
          Download receipt
        </button>
      </div>
    </div>
  );
}
