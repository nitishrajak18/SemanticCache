
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-slate-400">{title}</p>

          <h3 className="text-3xl font-bold text-white mt-3">
            {value}
          </h3>
        </div>

        <div className="bg-blue-500/10 p-3 rounded-lg">
          <Icon size={22} className="text-blue-400" />
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-4">
        {description}
      </p>
    </div>
  );
}

export default StatCard;
