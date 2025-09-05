// components/ForecastCard.tsx
import { motion } from 'framer-motion';
import { WiStrongWind, WiDaySunny, WiRain, WiSnow, WiCloud } from 'react-icons/wi';

interface ForecastData {
  dt_txt?: string;
  dt?: number; // Unix timestamp (in seconds)
  main: { temp: number; };
  wind: { speed: number; };
  weather: { description: string; main: string }[];
}

// Function to return a weather icon based on the main weather condition.
const getWeatherIcon = (weather: string) => {
  switch (weather.toLowerCase()) {
    case 'clear':
      return <WiDaySunny size={36} />;
    case 'clouds':
      return <WiCloud size={36} />;
    case 'rain':
      return <WiRain size={36} />;
    case 'snow':
      return <WiSnow size={36} />;
    default:
      return <WiDaySunny size={36} />;
  }
};

// Function to generate a dynamic gradient class based on the temperature.
const getGradient = (temp: number) => {
  if (temp > 30) {
    return 'from-red-500 to-yellow-500'; // Hot temperatures.
  } else if (temp > 20) {
    return 'from-yellow-400 to-orange-400'; // Warm temperatures.
  } else if (temp > 10) {
    return 'from-blue-400 to-green-400'; // Mild temperatures.
  } else {
    return 'from-blue-600 to-blue-800'; // Cold temperatures.
  }
};

export default function ForecastCard({ data }: { data: ForecastData }) {
  let date;
  if (data.dt_txt) {
    date = new Date(data.dt_txt);
  } else if (data.dt) {
    date = new Date(data.dt * 1000); // Convert Unix timestamp to milliseconds.
  }
  
  // Format date and time to include weekday, date, and time.
  const formattedDateTime =
    date && !isNaN(date.getTime())
      ? date.toLocaleString(undefined, {
          weekday: 'long',   // e.g., "Tuesday"
          year: 'numeric',   // e.g., "2025"
          month: 'short',    // e.g., "Sep"
          day: 'numeric',    // e.g., "12"
          hour: 'numeric',   // e.g., "3 PM"
          minute: 'numeric', // e.g., "34"
          hour12: true,
        })
      : 'N/A';

  // Use the temperature to determine a background gradient.
  const gradientClass = getGradient(data.main.temp);

  // Define Framer Motion variants for smooth animation.
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <motion.div
      className={`p-4 rounded-lg shadow-lg flex flex-col items-center bg-gradient-to-r ${gradientClass} dark:from-gray-700 dark:to-gray-900`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      transition={{ duration: 0.5 }}
    >
      <div className="w-full text-center mb-2">
        <p className="text-sm text-white">{formattedDateTime}</p>
      </div>
      <div className="flex items-center justify-center mb-2">
        {getWeatherIcon(data.weather[0].main)}
      </div>
      <div className="text-center">
        <p className="text-2xl font-bold text-white">{data.main.temp}°C</p>
        <p className="capitalize text-white">{data.weather[0].description}</p>
      </div>
      <div className="flex items-center mt-2">
        <WiStrongWind size={20} className="text-white" />
        <span className="ml-1 text-sm text-white">{data.wind.speed} m/s</span>
      </div>
    </motion.div>
  );
}
