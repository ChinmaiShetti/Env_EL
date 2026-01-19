import { useState } from 'react';
import { ArrowLeft, Building2, Home, Cpu, Wrench, Hammer, Building } from 'lucide-react';
import { BuildingCard } from './BuildingCard';
import {
    buildingData,
    monthlyTotals,
    comparisonData,
    getBuildingDataByMonth,
    MONTHS,
    BUILDINGS,
} from '../data/CarbonFootprintData';

interface CarbonFootprintPageProps {
    onBack: () => void;
}

export function CarbonFootprintPage({ onBack }: CarbonFootprintPageProps) {
    const [selectedMonth, setSelectedMonth] = useState<string>('Apr 2024');
    const [selectedBuilding, setSelectedBuilding] = useState<string>('All Buildings');

    // Get building icons
    const getBuildingIcon = (building: string) => {
        const iconMap: { [key: string]: React.ReactNode } = {
            'Hostels': <Home className="w-10 h-10" />,
            'ECE, EEE, ET Dept': <Cpu className="w-10 h-10" />,
            'CSE Dept': <Cpu className="w-10 h-10" />,
            'Mech Dept': <Wrench className="w-10 h-10" />,
            'Civil Dept': <Hammer className="w-10 h-10" />,
            'Admin/Main': <Building className="w-10 h-10" />,
        };
        return iconMap[building] || <Building2 className="w-10 h-10" />;
    };

    // Get data for selected month
    const monthData = getBuildingDataByMonth(selectedMonth);
    const monthTotal = monthlyTotals.find((m) => m.month === selectedMonth);

    // Filter by building if specific building is selected
    const displayData =
        selectedBuilding === 'All Buildings'
            ? monthData
            : monthData.filter((d) => d.building === selectedBuilding);

    // Format numbers
    const formatNumber = (num: number) => num.toLocaleString('en-IN');

    // Calculate savings
    const annualSavings = comparisonData.indiaAverageAnnual.totalCarbonFootprintKg - comparisonData.rvceAnnual.totalCarbonFootprintKg;
    const percentageBetter = ((annualSavings / comparisonData.indiaAverageAnnual.totalCarbonFootprintKg) * 100).toFixed(1);

    return (
        <div className="min-h-screen bg-white text-black pb-24">
            {/* Header */}
            <header className="border-b border-gray-200 py-8 sticky top-0 bg-white z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-6 font-bold"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        BACK TO DASHBOARD
                    </button>
                    <h1
                        className="text-5xl md:text-6xl font-black tracking-tight mb-3"
                        style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                    >
                        CARBON FOOTPRINT ANALYTICS
                    </h1>
                    <p className="text-xl text-gray-500 font-bold">
                        RVCE vs India Average Campus Comparison
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Annual Comparison Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {/* RVCE Annual */}
                    <div className="p-8 border-2 border-gray-300 bg-green-50">
                        <div className="text-sm font-bold text-gray-500 mb-2">RVCE ANNUAL FOOTPRINT</div>
                        <div
                            className="text-4xl font-black mb-1"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            {formatNumber(Math.round(comparisonData.rvceAnnual.totalCarbonFootprintKg / 1000))}
                        </div>
                        <div className="text-lg font-bold text-gray-600">tonnes CO₂</div>
                        <div className="mt-4 text-sm font-bold text-gray-500">
                            {formatNumber(comparisonData.rvceAnnual.totalConsumptionKWh)} kWh
                        </div>
                    </div>

                    {/* India Average */}
                    <div className="p-8 border-2 border-gray-300 bg-gray-50">
                        <div className="text-sm font-bold text-gray-500 mb-2">INDIA AVERAGE CAMPUS</div>
                        <div
                            className="text-4xl font-black mb-1"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            {formatNumber(Math.round(comparisonData.indiaAverageAnnual.totalCarbonFootprintKg / 1000))}
                        </div>
                        <div className="text-lg font-bold text-gray-600">tonnes CO₂</div>
                        <div className="mt-4 text-sm font-bold text-gray-500">
                            {formatNumber(comparisonData.indiaAverageAnnual.totalConsumptionKWh)} kWh
                        </div>
                    </div>

                    {/* Savings */}
                    <div className="p-8 border-2 border-black bg-green-500 text-white">
                        <div className="text-sm font-bold mb-2">ANNUAL SAVINGS</div>
                        <div
                            className="text-4xl font-black mb-1"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            {percentageBetter}%
                        </div>
                        <div className="text-lg font-bold">Better than Average</div>
                        <div className="mt-4 text-sm font-bold">
                            {formatNumber(Math.round(annualSavings / 1000))} tonnes CO₂ saved
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-12 flex flex-col md:flex-row gap-6">
                    {/* Month Selector */}
                    <div className="flex-1">
                        <label className="block text-sm font-bold text-gray-500 mb-3">SELECT MONTH</label>
                        <select
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                            className="w-full p-4 border-2 border-gray-300 font-bold text-lg hover:border-black transition-colors focus:outline-none focus:border-black"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            {MONTHS.map((month) => (
                                <option key={month} value={month}>
                                    {month.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Building Selector */}
                    <div className="flex-1">
                        <label className="block text-sm font-bold text-gray-500 mb-3">SELECT BUILDING</label>
                        <select
                            value={selectedBuilding}
                            onChange={(e) => setSelectedBuilding(e.target.value)}
                            className="w-full p-4 border-2 border-gray-300 font-bold text-lg hover:border-black transition-colors focus:outline-none focus:border-black"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            <option value="All Buildings">ALL BUILDINGS</option>
                            {BUILDINGS.map((building) => (
                                <option key={building} value={building}>
                                    {building.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Monthly Overview */}
                {selectedBuilding === 'All Buildings' && monthTotal && (
                    <div className="mb-12 p-8 border-2 border-gray-300 bg-gray-50">
                        <h2
                            className="text-3xl font-black mb-6"
                            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                        >
                            {selectedMonth.toUpperCase()} - TOTAL CAMPUS
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <div className="text-sm font-bold text-gray-500 mb-2">TOTAL CONSUMPTION</div>
                                <div
                                    className="text-3xl font-black"
                                    style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                                >
                                    {formatNumber(monthTotal.totalConsumptionKWh)} kWh
                                </div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-500 mb-2">TOTAL CARBON FOOTPRINT</div>
                                <div
                                    className="text-3xl font-black"
                                    style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                                >
                                    {formatNumber(monthTotal.totalCarbonFootprintKg)} kg CO₂
                                </div>
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-500 mb-2">TOTAL COST</div>
                                <div
                                    className="text-3xl font-black"
                                    style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                                >
                                    ₹{formatNumber(monthTotal.totalCostINR)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Building Cards */}
                <div>
                    <h2
                        className="text-3xl font-black mb-6"
                        style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                    >
                        {selectedBuilding === 'All Buildings' ? 'BUILDING BREAKDOWN' : selectedBuilding.toUpperCase()}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {displayData.map((data) => (
                            <BuildingCard
                                key={`${data.month}-${data.building}`}
                                icon={getBuildingIcon(data.building)}
                                building={data.building}
                                consumptionKWh={data.consumptionKWh}
                                costINR={data.costINR}
                                carbonFootprintKg={data.carbonFootprintKg}
                                percentageOfTotal={monthTotal ? (data.consumptionKWh / monthTotal.totalConsumptionKWh) * 100 : 0}
                                status="normal"
                            />
                        ))}
                    </div>
                </div>

                {/* Calculation Info */}
                <div className="mt-12 p-8 border-2 border-gray-300">
                    <h3
                        className="text-2xl font-black mb-4"
                        style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
                    >
                        CALCULATION METHODOLOGY
                    </h3>
                    <div className="space-y-3 text-gray-600 font-bold">
                        <p>
                            <span className="text-black">Carbon Emission Factor:</span> 0.82 kg CO₂ per kWh (India Grid Average)
                        </p>
                        <p>
                            <span className="text-black">Rate per Unit:</span> ₹9.6 per kWh (Based on April 2024 RVCE Bill)
                        </p>
                        <p>
                            <span className="text-black">Formula:</span> Carbon Footprint (kg CO₂) = Energy Consumption (kWh) × 0.82
                        </p>
                        <p>
                            <span className="text-black">Data Source:</span> Simulated based on RVCE April 2024 actual electricity bill with seasonal variations
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white py-4">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-sm text-gray-500 font-bold">
                        CARBON FOOTPRINT DATA • RENEWABLE ENERGY ANALYTICS
                    </p>
                </div>
            </footer>
        </div>
    );
}
