import { Cloud, CloudRain, Sun, CloudSnow, CloudDrizzle, CloudFog, Wind } from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  size?: number;
}

export const WeatherIcon = ({ condition, size = 32 }: WeatherIconProps) => {
  const text = condition.toLowerCase();
  
  if (text.includes('tiszta') || text.includes('napos') || text.includes('sunny') || text.includes('clear')) {
    return <Sun size={size} className="text-yellow-400" />;
  }
  if (text.includes('zápor') || text.includes('shower')) {
    return <CloudDrizzle size={size} className="text-blue-400" />;
  }
  if (text.includes('eső') || text.includes('rain')) {
    return <CloudRain size={size} className="text-blue-500" />;
  }
  if (text.includes('hó') || text.includes('snow')) {
    return <CloudSnow size={size} className="text-blue-200" />;
  }
  if (text.includes('köd') || text.includes('fog') || text.includes('mist')) {
    return <CloudFog size={size} className="text-gray-400" />;
  }
  if (text.includes('szeles') || text.includes('windy')) {
    return <Wind size={size} className="text-gray-300" />;
  }
  if (text.includes('felhős') || text.includes('cloudy') || text.includes('overcast')) {
    return <Cloud size={size} className="text-gray-300" />;
  }
  
  return <Cloud size={size} className="text-gray-300" />;
};