import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6" style={{ fontFamily: 'Raleway, sans-serif' }}>
                SMART
              </h1>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6" style={{ fontFamily: 'Raleway, sans-serif' }}>
                ENVIRONMENT
              </h1>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none" style={{ fontFamily: 'Raleway, sans-serif' }}>
                MONITOR
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 max-w-md"
            >
              Real-time IoT environmental monitoring system for campus infrastructure. 
              Powered by ESP8266 sensor nodes delivering live data streams.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={onEnter}
                className="group bg-black text-white px-8 py-4 text-lg font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors"
              >
                ENTER DASHBOARD
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-3 px-8 py-4 border-2 border-black">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-bold text-sm">LIVE DATA</span>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200"
            >
              <div>
                <div className="text-4xl font-black mb-1">5</div>
                <div className="text-sm text-gray-500">SENSORS</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-1">24/7</div>
                <div className="text-sm text-gray-500">MONITORING</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-1">IoT</div>
                <div className="text-sm text-gray-500">ENABLED</div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Animated Graphics */}
          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            {/* Rotating squares */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 border-2 border-black"
            />
            
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 border-2 border-black"
            />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 border border-gray-300"
            />

            {/* Pulsing circles */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-32 h-32 rounded-full border-2 border-black"
            />

            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute w-20 h-20 rounded-full bg-black"
            />

            {/* Floating elements */}
            <motion.div
              animate={{ y: [-20, 20, -20] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-20 w-4 h-4 bg-black rounded-full"
            />

            <motion.div
              animate={{ y: [20, -20, 20] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 left-20 w-6 h-6 border-2 border-black"
            />

            <motion.div
              animate={{ x: [-30, 30, -30] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 right-10 w-3 h-3 bg-black"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
