export default function StatCard({ stat }) {
  const Icon = stat.icon;
  // Fallback gradients if color logic isn't explicitly passed
  let bgClasses = "bg-white border-gray-200";
  if(stat.bg?.includes('blue')) bgClasses = "bg-gradient-to-br from-blue-50 to-white";
  if(stat.bg?.includes('emerald') || stat.bg?.includes('green')) bgClasses = "bg-gradient-to-br from-emerald-50 to-white";
  if(stat.bg?.includes('purple')) bgClasses = "bg-gradient-to-br from-purple-50 to-white";
  if(stat.bg?.includes('orange') || stat.bg?.includes('red')) bgClasses = "bg-gradient-to-br from-orange-50 to-white";

  return (
    <div className={`p-6 rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group ${bgClasses}`}>
      <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
           <Icon className="w-32 h-32" />
      </div>

      <div className="flex items-center relative z-10">
        <div className={`p-4 rounded-xl ${stat.bg || 'bg-cyan-500/20 text-blue-900'} shadow-inner`}>
          <Icon className={`w-8 h-8 ${stat.color || 'text-blue-600'}`} />
        </div>
        <div className="ml-5">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">{stat.title}</p>
          <h3 className={`text-3xl font-black mt-1 ${stat.color ? stat.color.replace('text-', 'text-gray-900 ') : 'text-gray-900'}`}>
              {stat.value}
          </h3>
        </div>
      </div>
    </div>
  );
}
