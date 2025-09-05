// pages/api/weather.ts
import type { NextApiRequest, NextApiResponse } from 'next';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { city = 'London' } = req.query;
  const apiKey = process.env.OPEN_WEATHER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not found' });
  }
  
  // 1. Get geocoding information (latitude & longitude)
  const geoRes = await fetch(
    `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
  );
  const geoData = await geoRes.json();
  
  if (!geoData || geoData.length === 0) {
    return res.status(404).json({ error: 'City not found' });
  }
  
  // 2. Fetch current weather data
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  if (!response.ok) {
    return res.status(response.status).json({ error: 'City not found or API error' });
  }

  const data = await response.json();
  return res.status(200).json(data);
};

export default handler;
