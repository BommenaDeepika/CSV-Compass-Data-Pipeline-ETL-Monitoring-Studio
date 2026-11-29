function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <Icon size={24} className={color} />

      </div>

      <h2 className="text-3xl font-bold text-slate-800 mt-4">
        {value}
      </h2>

    </div>
  );
}

export default StatCard;