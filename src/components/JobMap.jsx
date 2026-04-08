import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { MapPin } from 'lucide-react';

const containerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '15px'
};

const defaultCenter = {
    lat: 40.7128, // New York
    lng: -74.0060
};

const JobMap = ({ jobs }) => {
    const [selectedJob, setSelectedJob] = useState(null);
    const [markers, setMarkers] = useState([]);
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    useEffect(() => {
        // Simulate geocoding since we might not have a real Geocoding API enabled
        // In a real app, you would use the Google Maps Geocoding service here
        const generateMarkers = () => {
            const newMarkers = jobs.map((job) => {
                // Add slight random offset to separate markers
                const offsetLat = (Math.random() - 0.5) * 0.1;
                const offsetLng = (Math.random() - 0.5) * 0.1;

                return {
                    id: job.id,
                    position: {
                        lat: defaultCenter.lat + offsetLat,
                        lng: defaultCenter.lng + offsetLng
                    },
                    job: job
                };
            });
            setMarkers(newMarkers);
        };

        if (jobs.length > 0) {
            generateMarkers();
        }
    }, [jobs]);

    if (!apiKey) {
        return (
            <div className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
                <MapPin size={64} color="#6366f1" style={{ marginBottom: '1rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>Google Maps Integration</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '400px' }}>
                    To view the job map, you need to add your Google Maps API Key to the .env file.
                </p>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                    VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
                </div>
            </div>
        );
    }

    return (
        <LoadScript googleMapsApiKey={apiKey}>
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={defaultCenter}
                zoom={11}
                options={{
                    styles: [
                        { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
                        { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
                        { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
                        {
                            featureType: "administrative.locality",
                            elementType: "labels.text.fill",
                            stylers: [{ color: "#d59563" }],
                        },
                        // ... more dark mode styles could be added
                    ],
                    disableDefaultUI: true,
                    zoomControl: true,
                }}
            >
                {markers.map((marker) => (
                    <Marker
                        key={marker.id}
                        position={marker.position}
                        onClick={() => setSelectedJob(marker.job)}
                    />
                ))}

                {selectedJob && (
                    <InfoWindow
                        position={markers.find(m => m.id === selectedJob.id)?.position}
                        onCloseClick={() => setSelectedJob(null)}
                    >
                        <div style={{ color: '#000', padding: '0.5rem', maxWidth: '200px' }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{selectedJob.title}</h4>
                            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: '#666' }}>{selectedJob.company}</p>
                            <a href={selectedJob.url} target="_blank" rel="noopener noreferrer" style={{ color: '#6366f1', fontSize: '0.8rem', fontWeight: 'bold', textDecoration: 'none' }}>
                                View Job
                            </a>
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
        </LoadScript>
    );
};

export default JobMap;
