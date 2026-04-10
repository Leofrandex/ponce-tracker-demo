"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet.heat";

interface MapHistoryProps {
  points: [number, number][];
}

function HeatmapLayer({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    // Add heat layer
    if (!map || points.length === 0) return;
    
    // Map points to [lat, lng, intensity]
    const heatData = points.map(p => [...p, 1] as [number, number, number]);
    
    // @ts-ignore
    const heatLayer = L.heatLayer(heatData, {
      radius: 20,
      blur: 15,
      maxZoom: 15,
      gradient: {
        0.4: 'blue',
        0.6: 'cyan',
        0.7: 'lime',
        0.8: 'yellow',
        1.0: 'red'
      }
    }).addTo(map);

    // Fit bounds based on points
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [50, 50] });

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
}

export default function MapHistory({ points }: MapHistoryProps) {
  if (!points || points.length === 0) return null;
  const center = points[0];

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ width: "100%", height: "100%", zIndex: 1 }}
        zoomControl={false}
      >
         <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution="&copy; <a href='https://carto.com/'>CARTO</a>"
        />
        <HeatmapLayer points={points} />
      </MapContainer>
    </div>
  );
}
