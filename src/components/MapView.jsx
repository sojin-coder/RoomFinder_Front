import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const yellowIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function MapView({
  rooms = [],
  center = [11.5564, 104.9282],
  zoom = 12,
}) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: '500px', width: '100%' }}
      className="z-0 rounded-xl dark-map"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {rooms.map((r) => (
        <Marker
          key={r.id}
          position={[+r.latitude, +r.longitude]}
          icon={yellowIcon}
        >
          <Popup>
            <div className="text-black">
              <b>{r.title}</b>
              <br />
              <span className="text-yellow-600 font-semibold">${r.price}</span>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}