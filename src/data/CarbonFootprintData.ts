// Carbon Footprint Data - Simulated Electricity Bills for RVCE
// Based on April 2024 actual bill data

export interface BuildingData {
    month: string;
    building: string;
    consumptionKWh: number;
    costINR: number;
    carbonFootprintKg: number;
}

export interface MonthlyTotal {
    month: string;
    totalConsumptionKWh: number;
    totalCostINR: number;
    totalCarbonFootprintKg: number;
}

export interface ComparisonData {
    rvceAnnual: {
        totalConsumptionKWh: number;
        totalCostINR: number;
        totalCarbonFootprintKg: number;
    };
    indiaAverageAnnual: {
        totalConsumptionKWh: number;
        totalCostINR: number;
        totalCarbonFootprintKg: number;
    };
}

// Carbon emission factor for India's electricity grid
const CARBON_EMISSION_FACTOR = 0.82; // kg CO2 per kWh

// Rate per unit based on April 2024 bill
const RATE_PER_UNIT = 9.6; // ₹ per kWh

// Base consumption from April 2024: 262,970 kWh (HT + LT)
const APRIL_BASE_CONSUMPTION = 262970;

// Building distribution percentages
const BUILDING_DISTRIBUTION = {
    'Hostels': 0.35,
    'ECE, EEE, ET Dept': 0.25,
    'CSE Dept': 0.18,
    'Mech Dept': 0.12,
    'Civil Dept': 0.07,
    'Admin/Main': 0.03,
};

// Seasonal variation factors
const SEASONAL_FACTORS: { [key: string]: number } = {
    'Jan 2024': 0.88,
    'Feb 2024': 0.85,
    'Mar 2024': 0.97,
    'Apr 2024': 1.00, // Base month (actual data)
    'May 2024': 1.15,
    'Jun 2024': 1.12,
    'Jul 2024': 1.08,
    'Aug 2024': 0.93,
    'Sep 2024': 0.91,
    'Oct 2024': 0.94,
    'Nov 2024': 0.89,
    'Dec 2024': 0.86,
};

// Generate building data for all months
function generateBuildingData(): BuildingData[] {
    const data: BuildingData[] = [];
    const months = Object.keys(SEASONAL_FACTORS);
    const buildings = Object.keys(BUILDING_DISTRIBUTION);

    months.forEach((month) => {
        const seasonalFactor = SEASONAL_FACTORS[month];
        const monthTotalConsumption = APRIL_BASE_CONSUMPTION * seasonalFactor;

        buildings.forEach((building) => {
            const buildingPercentage = BUILDING_DISTRIBUTION[building as keyof typeof BUILDING_DISTRIBUTION];
            const consumptionKWh = Math.round(monthTotalConsumption * buildingPercentage);
            const costINR = Math.round(consumptionKWh * RATE_PER_UNIT);
            const carbonFootprintKg = Math.round(consumptionKWh * CARBON_EMISSION_FACTOR);

            data.push({
                month,
                building,
                consumptionKWh,
                costINR,
                carbonFootprintKg,
            });
        });
    });

    return data;
}

// Calculate monthly totals
function calculateMonthlyTotals(data: BuildingData[]): MonthlyTotal[] {
    const monthlyMap = new Map<string, MonthlyTotal>();

    data.forEach((entry) => {
        if (!monthlyMap.has(entry.month)) {
            monthlyMap.set(entry.month, {
                month: entry.month,
                totalConsumptionKWh: 0,
                totalCostINR: 0,
                totalCarbonFootprintKg: 0,
            });
        }

        const monthData = monthlyMap.get(entry.month)!;
        monthData.totalConsumptionKWh += entry.consumptionKWh;
        monthData.totalCostINR += entry.costINR;
        monthData.totalCarbonFootprintKg += entry.carbonFootprintKg;
    });

    return Array.from(monthlyMap.values());
}

// Calculate annual comparison
function calculateComparison(monthlyTotals: MonthlyTotal[]): ComparisonData {
    const rvceTotal = monthlyTotals.reduce(
        (acc, month) => ({
            totalConsumptionKWh: acc.totalConsumptionKWh + month.totalConsumptionKWh,
            totalCostINR: acc.totalCostINR + month.totalCostINR,
            totalCarbonFootprintKg: acc.totalCarbonFootprintKg + month.totalCarbonFootprintKg,
        }),
        { totalConsumptionKWh: 0, totalCostINR: 0, totalCarbonFootprintKg: 0 }
    );

    // India average campus (similar size) - typically 15-20% higher consumption
    const indiaAverageMultiplier = 1.18;
    const indiaAverageTotal = {
        totalConsumptionKWh: Math.round(rvceTotal.totalConsumptionKWh * indiaAverageMultiplier),
        totalCostINR: Math.round(rvceTotal.totalCostINR * indiaAverageMultiplier),
        totalCarbonFootprintKg: Math.round(rvceTotal.totalCarbonFootprintKg * indiaAverageMultiplier),
    };

    return {
        rvceAnnual: rvceTotal,
        indiaAverageAnnual: indiaAverageTotal,
    };
}

// Export all data
export const buildingData = generateBuildingData();
export const monthlyTotals = calculateMonthlyTotals(buildingData);
export const comparisonData = calculateComparison(monthlyTotals);

// Helper functions
export function getBuildingDataByMonth(month: string): BuildingData[] {
    return buildingData.filter((entry) => entry.month === month);
}

export function getBuildingDataByBuilding(building: string): BuildingData[] {
    return buildingData.filter((entry) => entry.building === building);
}

export function getBuildingDataByMonthAndBuilding(month: string, building: string): BuildingData | undefined {
    return buildingData.find((entry) => entry.month === month && entry.building === building);
}

export const MONTHS = Object.keys(SEASONAL_FACTORS);
export const BUILDINGS = Object.keys(BUILDING_DISTRIBUTION);
