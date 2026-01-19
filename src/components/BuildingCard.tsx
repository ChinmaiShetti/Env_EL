interface BuildingCardProps {
    icon: React.ReactNode;
    building: string;
    consumptionKWh: number;
    costINR: number;
    carbonFootprintKg: number;
    percentageOfTotal: number;
    status?: 'normal' | 'warning' | 'alert';
}

export function BuildingCard({
    icon,
    building,
    consumptionKWh,
    costINR,
    carbonFootprintKg,
    percentageOfTotal,
    status = 'normal',
}: BuildingCardProps) {
    const statusColors = {
        normal: 'bg-green-50 border-gray-300',
        warning: 'bg-yellow-50 border-gray-300',
        alert: 'bg-red-50 border-gray-300',
    };

    const formatNumber = (num: number) => {
        return num.toLocaleString('en-IN');
    };

    return (
        <div
            className={`p-8 border-2 ${statusColors[status]} transition-all duration-300 hover:border-black`}
        >
            {/* Icon and Building Name */}
            <div className="flex items-start justify-between mb-6">
                <div className="text-gray-800">{icon}</div>
                <div className="text-sm font-bold text-gray-600">
                    {percentageOfTotal.toFixed(1)}%
                </div>
            </div>

            {/* Building Name */}
            <h3 className="text-xl font-black mb-6 tracking-tight" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
                {building.toUpperCase()}
            </h3>

            {/* Metrics */}
            <div className="space-y-3">
                <div>
                    <div className="text-sm font-bold text-gray-500 mb-1">CONSUMPTION</div>
                    <div className="text-2xl font-black" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
                        {formatNumber(consumptionKWh)} kWh
                    </div>
                </div>

                <div>
                    <div className="text-sm font-bold text-gray-500 mb-1">CARBON FOOTPRINT</div>
                    <div className="text-2xl font-black text-gray-800" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
                        {formatNumber(carbonFootprintKg)} kg CO₂
                    </div>
                </div>

                <div>
                    <div className="text-sm font-bold text-gray-500 mb-1">COST</div>
                    <div className="text-xl font-black text-gray-600" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
                        ₹{formatNumber(costINR)}
                    </div>
                </div>
            </div>
        </div>
    );
}
