export default function LeavePage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Apply Leave</h1>
        <p className="text-slate-500">Trainer/Admin approval — MyCamu leave flow</p>
      </div>
      <form className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-sm text-slate-600">Leave type</label>
          <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800">
            <option>Sick Leave</option>
            <option>Personal Leave</option>
            <option>Emergency Leave</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">From date</label>
          <input type="date" className="w-full rounded-xl border border-slate-200 px-4 py-3" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">To date</label>
          <input type="date" className="w-full rounded-xl border border-slate-200 px-4 py-3" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-600">Reason</label>
          <textarea rows={4} className="w-full rounded-xl border border-slate-200 px-4 py-3" />
        </div>
        <button type="button" className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white">
          Submit for approval
        </button>
      </form>
    </div>
  );
}
