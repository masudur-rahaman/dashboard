export default function StatCard({
  title,
  value,
  change,
  bgColor,
  iconBgColor,
  icon,
}) {
  return (
    <div
      className="w-full rounded-xl p-6 relative shadow-sm"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h3 className="text-gray-700 font-medium text-sm">{title}</h3>
          <div className="flex flex-col gap-1">
            <p className="text-gray-900 font-bold text-2xl">{value}</p>
            <p className="text-green-600 text-sm font-medium">{change}</p>
          </div>
        </div>

        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: iconBgColor }}
        >
          <div className="w-6 h-6 text-white">{icon}</div>
        </div>
      </div>
    </div>
  );
}
