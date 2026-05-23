import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { ExternalLink, MapPin } from 'lucide-react';
import { STORE } from '../../utils/constants';
import Button from '../ui/Button';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function StoreMap() {
  const position = [STORE.lat, STORE.lng];

  return (
    <section id="location" className="scroll-mt-24">
      <div className="mb-8 text-center">
        <h2 className="section-title">Visit Our Store</h2>
        <p className="section-subtitle mx-auto">
          Find us on the map or open directions in Google Maps for easy navigation.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="glass-panel rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-brand-100 p-3 text-brand-700">
              <MapPin className="h-6 w-6" aria-hidden />
            </div>
            <div>
              <h3 className="font-bold text-surface-900">{STORE.name}</h3>
              <p className="mt-2 text-sm text-surface-900/70">{STORE.address}</p>
              <p className="mt-2 text-sm text-surface-900/70">
                <strong>Phone:</strong> {STORE.phone}
              </p>
              <p className="mt-1 text-sm text-surface-900/70">
                <strong>Hours:</strong> {STORE.hours}
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Button
              as="a"
              variant="secondary"
              href={STORE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              Open in Google Maps
            </Button>
          </div>
        </div>

        <div className="h-[320px] overflow-hidden rounded-2xl border border-brand-100 shadow-soft sm:h-[400px] lg:col-span-3 lg:h-auto lg:min-h-[400px]">
          <MapContainer
            center={position}
            zoom={15}
            scrollWheelZoom={false}
            className="h-full w-full"
            aria-label="Store location map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={icon}>
              <Popup>
                <strong>{STORE.name}</strong>
                <br />
                {STORE.address}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
