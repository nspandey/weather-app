/* eslint-disable @typescript-eslint/no-explicit-any */

// pages/index.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import Spinner from '../components/Spinner';
import ThemeToggle from '../components/ThemeToggle';
import ForecastCard from '../components/ForecastCard';

export default function Home() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/weather?city=${city}`);
      if (!res.ok) {
        throw new Error('City not found');
      }
      const data = await res.json();
      setWeatherData(data);
    } catch (err: any) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Container animation: fade in with staggered child animations.
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        when: "beforeChildren",
        staggerChildren: 0.3,
      },
    },
  };

  // Title animation: scale up and fade in.
  const titleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  // Input and Button animations: slide in from opposite sides.
  const inputVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 dark:from-gray-800 dark:via-gray-900 dark:to-black"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <motion.h1
        className="text-4xl text-gray-900 dark:text-gray-100 font-bold mb-8"
        variants={titleVariants}
      >
        Weather App
      </motion.h1>

      <motion.div
        className="flex flex-col sm:flex-row mb-4 w-full max-w-md"
        variants={containerVariants}
      >
        <motion.input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          variants={inputVariants}
          className="flex-1 p-3 rounded-t-md sm:rounded-l-md sm:rounded-t-none outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-lg"
        />
        <motion.button
          onClick={fetchWeather}
          variants={buttonVariants}
          className="bg-white dark:bg-gray-700 p-3 rounded-b-md sm:rounded-r-md sm:rounded-b-none hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-lg"
        >
          Search
        </motion.button>
      </motion.div>

      {loading && (
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Spinner />
          <p className="mt-2 text-lg text-gray-900 dark:text-gray-100">Loading...</p>
        </motion.div>
      )}

      {error && (
        <motion.p
          className="text-red-500 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {error}
        </motion.p>
      )}

      {weatherData && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ForecastCard data={weatherData} />
        </motion.div>
      )}
    </motion.div>
  );
}
