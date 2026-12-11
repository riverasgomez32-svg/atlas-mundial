import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

export function CountryMap({ latlng = [20, 0], name = 'Ubicación', capital = '' }) {
  const [lat, lng] = latlng.length === 2 ? latlng : [20, 0];

  return (
    <div
      style={{
        height: '340px',
        width: '100%',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        border: '1px solid var(--border)',
      }}
    >
      <MapContainer
        key={`${lat}-${lng}`}
        center={[lat, lng]}
        zoom={4}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <CircleMarker
          center={[lat, lng]}
          radius={10}
          pathOptions={{ color: '#38bdf8', fillColor: '#0284c7', fillOpacity: 0.8 }}
        >
          <Popup>
            <strong>{name}</strong>
            {capital ? ` — Capital: ${capital}` : ''}
          </Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  );
}
