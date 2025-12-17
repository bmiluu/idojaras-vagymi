import { AlertTriangle, Snowflake } from 'lucide-react';

interface AlertBannerProps {
  avgTemp: number | null;
  uvIndex: number | null;
}

export const AlertBanner = ({ avgTemp, uvIndex }: AlertBannerProps) => {
  const needsWinterTires = avgTemp !== null && avgTemp < 7;
  const highUV = uvIndex !== null && uvIndex >= 6;

  if (!needsWinterTires && !highUV) return null;

  return (
    <div className="space-y-3">
      {needsWinterTires && (
        <div className="bg-blue-500/10 border border-blue-500/50 text-blue-300 rounded-xl px-4 py-3 flex items-center gap-3">
          <Snowflake size={24} className="flex-shrink-0" />
          <p className="text-sm">
            <strong>Téli gumi ajánlott!</strong> Az átlaghőmérséklet {avgTemp?.toFixed(1)}°C, amely 7°C alatt van.
          </p>
        </div>
      )}
      
      {highUV && (
        <div className="bg-orange-500/10 border border-orange-500/50 text-orange-300 rounded-xl px-4 py-3 flex items-center gap-3">
          <AlertTriangle size={24} className="flex-shrink-0" />
          <p className="text-sm">
            <strong>Magas UV sugárzás!</strong> UV index: {uvIndex}. Használjon fényvédőt és kerülje a közvetlen napfényt!
          </p>
        </div>
      )}
    </div>
  );
};
