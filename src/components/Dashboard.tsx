import { useState, useEffect } from 'react';
import { SensorCard } from './SensorCard';
import { Activity, Sun, Thermometer, Droplets, Wind, ArrowLeft, BarChart3 } from 'lucide-react';

interface SensorData {
  motion: boolean;
  light: boolean;
  temperature: number;
  humidity: number;
  gasLevel: number;
  smokeDetected?: boolean;
}

interface DashboardProps {
  onBack: () => void;
  onViewCarbon: () => void;
}

export function Dashboard({ onBack, onViewCarbon }: DashboardProps) {
  const [sensorData, setSensorData] = useState<SensorData>({
    motion: false,
    light: true,
    temperature: 24.5,
    humidity: 65,
    gasLevel: 120,
    smokeDetected: false,
  });

  useEffect(() => {
    let isActive = true;
    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const fetchLatest = async () => {
      try {
        const response = await fetch(`${apiBase}/api/latest`);
        if (!response.ok) {
          throw new Error(`Bad response ${response.status}`);
        }
        const data = await response.json();
        if (!isActive) return;

        setSensorData((prev) => ({
          motion: Boolean(data.motion ?? prev.motion),
          light: Boolean(data.light ?? prev.light),
          temperature: Number(data.temperature ?? prev.temperature),
          humidity: Number(data.humidity ?? prev.humidity),
          gasLevel: Number(
            data.gasLevel ?? (data.smokeDetected ? 350 : prev.gasLevel),
          ),
          smokeDetected: Boolean(
            data.smokeDetected ?? (data.gasLevel ? data.gasLevel > 300 : prev.smokeDetected),
          ),
        }));
      } catch (error) {
        console.error('Failed to fetch sensor data', error);
      }
    };

    fetchLatest();
    const id = setInterval(fetchLatest, 2000);

    return () => {
      isActive = false;
      clearInterval(id);
    };
  }, []);

  const getMotionStatus = () => ({
    value: sensorData.motion ? 'Active' : 'No Motion',
    status: sensorData.motion ? 'warning' : 'normal',
  });

  const getLightStatus = () => ({
    value: sensorData.light ? 'Bright' : 'Dark',
    status: 'normal',
  });

  const getTemperatureStatus = () => ({
    value: `${sensorData.temperature.toFixed(1)}°C`,
    status: sensorData.temperature > 30 ? 'warning' : 'normal',
  });

  const getHumidityStatus = () => ({
    value: `${sensorData.humidity.toFixed(1)}%`,
    status: sensorData.humidity > 70 ? 'warning' : 'normal',
  });

  const getGasStatus = () => ({
    value: (sensorData.smokeDetected ?? false) ? 'DETECTED' : sensorData.gasLevel.toFixed(0),
    status:
      sensorData.smokeDetected ?? false
        ? 'alert'
        : sensorData.gasLevel > 300
          ? 'alert'
          : sensorData.gasLevel > 200
            ? 'warning'
            : 'normal',
  });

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
            BACK
          </button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-3" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
                SMART ENVIRONMENT MONITOR
              </h1>
              <p className="text-xl text-gray-500 font-bold">WIRED IoT DASHBOARD</p>
            </div>
            <button
              onClick={onViewCarbon}
              className="flex items-center gap-2 px-8 py-4 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition-all font-bold"
            >
              <BarChart3 className="w-5 h-5" />
              CARBON ANALYTICS
            </button>
          </div>
        </div>
      </header>

      {/* Sensor Cards Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SensorCard
            icon={<Activity className="w-10 h-10" />}
            label="Motion Detection"
            value={getMotionStatus().value}
            status={getMotionStatus().status as 'normal' | 'warning' | 'alert'}
          />

          <SensorCard
            icon={<Sun className="w-10 h-10" />}
            label="Light Condition"
            value={getLightStatus().value}
            status={getLightStatus().status as 'normal' | 'warning' | 'alert'}
          />

          <SensorCard
            icon={<Thermometer className="w-10 h-10" />}
            label="Temperature"
            value={getTemperatureStatus().value}
            status={getTemperatureStatus().status as 'normal' | 'warning' | 'alert'}
          />

          <SensorCard
            icon={<Droplets className="w-10 h-10" />}
            label="Humidity"
            value={getHumidityStatus().value}
            status={getHumidityStatus().status as 'normal' | 'warning' | 'alert'}
          />

          <SensorCard
            icon={<Wind className="w-10 h-10" />}
            label="Gas / Smoke Level"
            value={getGasStatus().value}
            status={getGasStatus().status as 'normal' | 'warning' | 'alert'}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white py-4">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm text-gray-500 font-bold">
            DATA STREAMED VIA USB SERIAL FROM ESP8266
          </p>
        </div>
      </footer>
    </div>
  );
}
