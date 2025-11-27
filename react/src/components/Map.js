import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const Map = ({ washrooms }) => {
    const defaultCenter = [49.2827, -123.1207];
    const defaultZoom = 12;

    // fixing marker icons
    useEffect(() => {
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
            iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            iconSize: [18, 30],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [20, 20]
        });
    }, []);

    return (
        <div className="map-container">
            <MapContainer
                center={defaultCenter}
                zoom={defaultZoom}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {washrooms.map(washroom => (
                    <Marker
                        key={washroom.id}
                        position={[washroom.latitude, washroom.longitude]}
                    >
                        <Popup>
                            <div className="map-popup">
                                <h4>{washroom.park_name}</h4>
                                <p><strong>Type:</strong> {washroom.type}</p>
                                <p><strong>Area:</strong> {washroom.local_area}</p>
                                {washroom.location && (
                                    <p><strong>Location:</strong> {washroom.location}</p>
                                )}
                                {washroom.wheelchair_access === 'Yes' && (
                                    <p className="accessible">Wheelchair Accessible</p>
                                )}
                                {washroom.summer_hours && (
                                    <p><strong>Summer Hours:</strong> {washroom.summer_hours}</p>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default Map;

