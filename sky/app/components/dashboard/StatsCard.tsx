// components/dashboard/StatsCard.tsx
interface StatsCardProps {
  title: string;
  value?: number;
  icon: string;
  color: string;
}

const color = {
  blue: 'bg-blue-500 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  red: 'bg-red-100 text-red-600',
  indigo: 'bg-indigo-100 text-indigo-600',
  gray: 'bg-gray-100 text-gray-600',
  gold: 'bg-yellow-100 text-yellow-600',
};

export default function StatsCard({ title, value = 0, icon, color }: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            {value.toLocaleString()||'0'}
          </p>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl `}>
          {icon}
        </div>
      </div>
    </div>
  );
}