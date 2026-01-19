interface SensorCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  status: 'normal' | 'warning' | 'alert';
}

export function SensorCard({ icon, label, value, status }: SensorCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'normal':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'alert':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getBackgroundColor = () => {
    switch (status) {
      case 'normal':
        return 'bg-green-50';
      case 'warning':
        return 'bg-yellow-50';
      case 'alert':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <div className="border-2 border-gray-200 rounded-none p-8 hover:shadow-lg transition-all hover:border-black">
      <div className="flex items-start justify-between mb-6">
        <div className={`${getBackgroundColor()} p-4 ${getStatusColor()}`}>
          {icon}
        </div>
      </div>
      
      <div className="space-y-3">
        <p className="text-sm text-gray-500 tracking-widest uppercase font-bold">{label}</p>
        <p className={`text-5xl font-black tracking-tight ${getStatusColor()}`} style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
          {value}
        </p>
      </div>
    </div>
  );
}