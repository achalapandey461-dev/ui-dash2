import SafetyMap from "../components/SafetyMap.tsx";
import { useState } from 'react';
import type { Location, Route, SafetyPoint } from "../types";
import { MOCK_HAZARDS } from '../lib/mock-data';
import { AlertTriangle } from 'lucide-react';
import LocationSearch from "../components/LocationSearch";
import RouteCard from "../components/RouteCard";
import SOSButton from "../components/SOSButton";
import TripSharing from "../components/TripSharing";
import { SettingsPanel } from "../components/SettingPanel.tsx";
export default function MapView() {const [origin] = useState<Location | null>({
  lat: 26.9124,
  lng: 75.7873,
  address: "Jaipur Railway Station",
});

const [destination] = useState<Location | null>({
  lat: 26.9239,
  lng: 75.8267,
  address: "MI Road",
});

const [routes] = useState<Route[]>([]);

const [selectedRoute] = useState<Route | null>(null);

const [safetyPoints] = useState<SafetyPoint[]>([]);

const [currentLocation] = useState<Location | null>({
  lat: 26.9124,
  lng: 75.7873,
  address: "Current Location",
});
const [from, setFrom] = useState("");

const [to, setTo] = useState("");
  

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] flex flex-col md:flex-row gap-4 relative">
      {/* Floating Search / Panel */}
     <div className="absolute top-4 left-4 z-20 w-80 space-y-3">

  <LocationSearch
  label="From"
  placeholder="Enter starting point"
  value={from}
  onChange={setFrom}
  isNightMode={false}
/>

<LocationSearch
  label="To"
  placeholder="Enter destination"
  value={to}
  onChange={setTo}
  isNightMode={false}
/>

  <RouteCard />

  <div className="bg-slate-900/95 backdrop-blur border border-slate-800 rounded-xl p-4 shadow-xl hidden md:block">

    <h3 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
      <AlertTriangle className="w-4 h-4 text-amber-500" />
      Nearby Hazards
    </h3>

    <div className="space-y-3">
      {MOCK_HAZARDS.map(h => (
        <div key={h.id} className="flex justify-between items-center text-sm p-2 hover:bg-slate-800 rounded-lg cursor-pointer">

          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              h.severity === 'Critical'
              ? 'bg-red-500'
              : h.severity === 'High'
              ? 'bg-orange-500'
              : 'bg-yellow-500'
            }`} />

            <span className="text-slate-300">
              {h.type}
            </span>
          </div>

          <span className="text-slate-500 text-xs">
            {h.time}
          </span>

        </div>
      ))}
    </div>

  </div>

</div>
          
            

      {/* Map Actions */}
      <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-2">
        <SOSButton />

  <TripSharing />

  <SettingsPanel
  isOpen={true}
  onClose={() => {}}
  isNightMode={false}
/>

</div>

      {/* Map Placeholder */}
      <div className="flex-1 rounded-2xl overflow-hidden border border-slate-700">
  <SafetyMap
  origin={origin}
  destination={destination}
  routes={routes}
  selectedRoute={selectedRoute}
  safetyPoints={safetyPoints}
  isNightMode={false}
  currentLocation={currentLocation}
  onRouteSelect={() => {}}
/>
</div>
       
      </div>
    
  );
}
