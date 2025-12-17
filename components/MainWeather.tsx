import { Wind, Droplets, Gauge, Eye, Navigation, Sun, Sunrise, Sunset } from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import { AlertBanner } from './AlertBanner';

interface MainWeatherProps {
  data: any;
}

const MainWeather = ({ data }: MainWeatherProps) => {
  const { current, location, forecast } = data;
  const todayForecast = forecast?.forecastday?.[0];
  
  const avgTemp = todayForecast?.day?.avgtemp_c;
  const minTemp = todayForecast?.day?.mintemp_c;
  const maxTemp = todayForecast?.day?.maxtemp_c;

  const formatValue = (value: any, unit: string = '') => {
    return value !== null && value !== undefined ? `${value}${unit}` : 'N/A';
  };

  return (
    <div className="space-y-6">
      {/* Alert Banners */}
      <AlertBanner avgTemp={avgTemp} uvIndex={current?.uv} />

      {/* Main Temperature Card */}
      <div className="bg-[#1e293b] rounded-2xl p-8 border border-slate-700">
        <h1 className="text-white text-4xl font-bold mb-2">{location?.name || 'N/A'}</h1>
        <p className="text-gray-400 mb-8">{location?.country || 'N/A'}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-white text-8xl font-bold">
            {current?.temp_c !== undefined ? Math.round(current.temp_c) : 'N/A'}°
          </div>
          <div className="transform scale-125">
            <WeatherIcon condition={current?.condition?.text || ''} size={120} />
          </div>
        </div>
        
        <p className="text-gray-300 text-xl mt-4">{current?.condition?.text || 'N/A'}</p>
        
        {/* Min/Max Temperature */}
        <div className="flex gap-6 mt-6 text-gray-300">
          <div className="flex items-center gap-2">
            <span className="text-blue-400">↓</span>
            <span>Min: {formatValue(minTemp !== undefined ? Math.round(minTemp) : null, '°C')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-400">↑</span>
            <span>Max: {formatValue(maxTemp !== undefined ? Math.round(maxTemp) : null, '°C')}</span>
          </div>
        </div>
      </div>

      {/* Sunrise & Sunset */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <Sunrise className="text-orange-400" size={24} />
            <h3 className="text-gray-400 text-sm uppercase tracking-wider">Napkelte</h3>
          </div>
          <p className="text-white text-3xl font-semibold">
            {todayForecast?.astro?.sunrise || 'N/A'}
          </p>
        </div>
        
        <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <Sunset className="text-purple-400" size={24} />
            <h3 className="text-gray-400 text-sm uppercase tracking-wider">Naplemente</h3>
          </div>
          <p className="text-white text-3xl font-semibold">
            {todayForecast?.astro?.sunset || 'N/A'}
          </p>
        </div>
      </div>

      {/* Air Conditions */}
      <div className="bg-[#1e293b] rounded-2xl p-8 border border-slate-700">
        <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-6">Légköri viszonyok</h2>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-start space-x-3">
            <Gauge className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">Hőérzet</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.feelslike_c !== undefined ? Math.round(current.feelslike_c) : null, '°')}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Wind className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">Szél</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.wind_kph, ' km/h')}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Droplets className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">Páratartalom</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.humidity, '%')}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Eye className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">Látótávolság</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.vis_km, ' km')}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Navigation className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">Légnyomás</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.pressure_mb !== undefined ? Math.round(current.pressure_mb) : null, ' mb')}
              </div>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Sun className="text-gray-400 mt-1" size={20} />
            <div>
              <div className="text-gray-400 text-sm mb-1">UV index</div>
              <div className="text-white text-3xl font-semibold">
                {formatValue(current?.uv)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainWeather;