// GeoNodeSetup.js
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GeoNodeSetup = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [diagramData, setDiagramData] = useState(null);
    const [selectedStartNode, setSelectedStartNode] = useState('');
    const [selectedEndNode, setSelectedEndNode] = useState('');
    const [selectedPoles, setSelectedPoles] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [mapCenter, setMapCenter] = useState({ lat: 6.9271, lng: 79.8612 }); // Colombo, Sri Lanka
    const [mapMarkers, setMapMarkers] = useState([]);
    const [isMapLoaded, setIsMapLoaded] = useState(false);
    const mapRef = useRef(null);
    const mapContainerRef = useRef(null);

    // Helper function to get node color based on category
    const getNodeColor = (category) => {
        switch(category?.toLowerCase()) {
            case 'component':
                return '#fff3e0'; // Light orange
            case 'conductor':
                return '#e3f2fd'; // Light blue
            case 'virtual':
                return '#e8f5e8'; // Light green
            default:
                return '#f5f5f5'; // Light gray
        }
    };

    // Helper function to get nodes for dropdowns
    const getNodes = () => {
        return diagramData?.circuitDiagram?.nodes || [];
    };

    // Helper function to get edges
    const getEdges = () => {
        return diagramData?.circuitDiagram?.edges || [];
    };

    // Helper function to get statistics
    const getStats = () => {
        return {
            totalNodes: diagramData?.circuitDiagram?.nodes?.length || 0,
            totalConnections: diagramData?.circuitDiagram?.edges?.length || 0,
            startNodes: diagramData?.networkAnalysis?.connectivity?.startNodes || [],
            endNodes: diagramData?.networkAnalysis?.connectivity?.endNodes || []
        };
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Active': return '#28a745';
            case 'Maintenance': return '#ffc107';
            case 'Inactive': return '#dc3545';
            default: return '#6c757d';
        }
    };

    // Get data passed from previous page
    useEffect(() => {
        if (location.state && location.state.diagramData) {
            const data = location.state.diagramData;
            setDiagramData(data);
            console.log('Received diagram data:', data);

            // Set map center based on geographical bounds if available
            if (data.networkAnalysis?.geographicalBounds?.center) {
                const center = data.networkAnalysis.geographicalBounds.center;
                setMapCenter({
                    lat: center.lat,
                    lng: center.lng
                });
            }

            // Add markers for nodes that have geographical data
            const nodeMarkers = data.circuitDiagram?.nodes
                .filter(node => node.geographicalLocation?.latitude && node.geographicalLocation?.longitude)
                .map(node => ({
                    lat: node.geographicalLocation.latitude,
                    lng: node.geographicalLocation.longitude,
                    title: node.component.label,
                    id: node.id,
                    type: 'diagram-node'
                }));

            setMapMarkers(nodeMarkers || []);
        } else {
            console.warn('No diagram data received, using sample data');
            // Use the new format for sample data
            setDiagramData({
                metadata: {
                    timestamp: new Date().toISOString(),
                    diagramName: "Sample Electrical Network",
                    version: "1.0",
                    totalComponents: 3,
                    totalConnections: 2
                },
                circuitDiagram: {
                    nodes: [
                        {
                            id: 'node1',
                            component: { label: 'Resistor', symbol: 'R', category: 'Component' },
                            geographicalLocation: { latitude: 6.9271, longitude: 79.8612 },
                            electricalProperties: { resistance: 1000, unit: 'Ω' },
                            metadata: { isConnected: true }
                        },
                        {
                            id: 'node2',
                            component: { label: 'Capacitor', symbol: 'C', category: 'Component' },
                            geographicalLocation: { latitude: 6.9285, longitude: 79.8625 },
                            electricalProperties: { capacitance: 0.000001, unit: 'F' },
                            metadata: { isConnected: true }
                        },
                        {
                            id: 'node3',
                            component: { label: 'Wire', symbol: '---', category: 'Conductor' },
                            geographicalLocation: { latitude: 6.9290, longitude: 79.8630 },
                            electricalProperties: { resistance: 0.001, unit: 'Ω/m' },
                            metadata: { isConnected: true }
                        },
                    ],
                    edges: [
                        {
                            id: 'edge1',
                            connection: { source: 'node1', target: 'node2', sourceNodeLabel: 'Resistor', targetNodeLabel: 'Capacitor' }
                        },
                        {
                            id: 'edge2',
                            connection: { source: 'node2', target: 'node3', sourceNodeLabel: 'Capacitor', targetNodeLabel: 'Wire' }
                        },
                    ]
                },
                networkAnalysis: {
                    statistics: {
                        totalNodes: 3,
                        totalConnections: 2
                    },
                    geographicalBounds: {
                        center: { lat: 6.9282, lng: 79.8622 }
                    }
                }
            });
        }
    }, [location.state]);

    // Load Google Maps API only once
    useEffect(() => {
        // Check if Google Maps API is already loaded
        if (window.google && window.google.maps) {
            initializeMap();
            return;
        }

        // Check if script is already being loaded
        const existingScript = document.querySelector('script[src*="maps.googleapis.com/maps/api/js"]');
        if (existingScript) {
            existingScript.addEventListener('load', initializeMap);
            return;
        }

        // IMPORTANT: Replace with your own valid Google Maps API key
        const YOUR_GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

        // Load Google Maps API
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${YOUR_GOOGLE_MAPS_API_KEY}`;
        script.async = true;
        script.defer = true;
        script.onload = initializeMap;
        script.onerror = () => {
            console.error('Failed to load Google Maps API');
            setIsMapLoaded(false);
        };
        document.head.appendChild(script);

        // Cleanup function
        return () => {
            if (script) {
                script.removeEventListener('load', initializeMap);
            }
        };
    }, []);

    const initializeMap = () => {
        if (!window.google || !window.google.maps) {
            console.error('Google Maps API not available');
            setIsMapLoaded(false);
            return;
        }

        if (!mapContainerRef.current) {
            console.error('Map container not found');
            setIsMapLoaded(false);
            return;
        }

        try {
            const mapOptions = {
                center: mapCenter,
                zoom: 12,
                mapTypeId: 'roadmap',
                styles: [
                    {
                        featureType: "all",
                        elementType: "labels.text.fill",
                        stylers: [{ color: "#000000" }]
                    },
                    {
                        featureType: "all",
                        elementType: "labels.text.stroke",
                        stylers: [{ color: "#ffffff" }]
                    }
                ]
            };

            mapRef.current = new window.google.maps.Map(mapContainerRef.current, mapOptions);

            // Add map click listener to add markers
            mapRef.current.addListener('click', (event) => {
                addMarker(event.latLng);
            });

            // Add initial markers
            addInitialMarkers();

            setIsMapLoaded(true);
            console.log('Google Maps loaded successfully');
        } catch (error) {
            console.error('Error initializing Google Maps:', error);
            setIsMapLoaded(false);
        }
    };

    const addInitialMarkers = () => {
        if (!mapRef.current) return;

        // Add existing diagram nodes as markers
        if (diagramData?.circuitDiagram?.nodes) {
            diagramData.circuitDiagram.nodes.forEach(node => {
                if (node.geographicalLocation?.latitude && node.geographicalLocation?.longitude) {
                    const marker = new window.google.maps.Marker({
                        position: {
                            lat: node.geographicalLocation.latitude,
                            lng: node.geographicalLocation.longitude
                        },
                        map: mapRef.current,
                        title: node.component.label,
                        icon: {
                            url: 'http://maps.google.com/mapfiles/ms/icons/green-dot.png',
                            scaledSize: new window.google.maps.Size(32, 32)
                        }
                    });

                    // Add info window
                    const infoWindow = new window.google.maps.InfoWindow({
                        content: `
                            <div style="color: #333; font-family: Arial, sans-serif; padding: 10px; min-width: 200px;">
                                <strong style="color: #28a745;">${node.component.label}</strong><br>
                                <span style="font-size: 12px;">${node.component.symbol} (${node.component.category})</span><br><br>
                                <strong>Location:</strong><br>
                                Lat: ${node.geographicalLocation.latitude.toFixed(6)}<br>
                                Lng: ${node.geographicalLocation.longitude.toFixed(6)}<br><br>
                                <strong>Properties:</strong><br>
                                ${Object.entries(node.electricalProperties || {})
                            .map(([key, value]) => `${key}: ${value}`)
                            .join('<br>')}
                            </div>
                        `
                    });

                    marker.addListener('click', () => {
                        infoWindow.open(mapRef.current, marker);
                    });
                }
            });
        }

        // Add pole locations
        const poles = [
            { lat: 6.9271, lng: 79.8612, title: 'Pole 01', type: 'pole' },
            { lat: 6.9285, lng: 79.8618, title: 'Pole 02', type: 'pole' },
            { lat: 6.9290, lng: 79.8605, title: 'Pole 03', type: 'pole' },
            { lat: 6.9265, lng: 79.8620, title: 'Pole 04', type: 'pole' },
            { lat: 6.9258, lng: 79.8598, title: 'Pole 05', type: 'pole' },
        ];

        poles.forEach(location => {
            const marker = new window.google.maps.Marker({
                position: location,
                map: mapRef.current,
                title: location.title,
                icon: {
                    url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
                }
            });

            // Add info window
            const infoWindow = new window.google.maps.InfoWindow({
                content: `
                    <div style="color: #333; font-family: Arial, sans-serif; padding: 10px;">
                        <strong style="color: #007bff;">${location.title}</strong><br>
                        Type: ${location.type}<br>
                        Lat: ${location.lat.toFixed(6)}<br>
                        Lng: ${location.lng.toFixed(6)}
                    </div>
                `
            });

            marker.addListener('click', () => {
                infoWindow.open(mapRef.current, marker);
            });
        });
    };

    const addMarker = (location) => {
        if (!mapRef.current) return;

        const marker = new window.google.maps.Marker({
            position: location,
            map: mapRef.current,
            title: 'Custom Marker',
            draggable: true,
            icon: {
                url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            }
        });

        const newMarker = {
            lat: location.lat(),
            lng: location.lng(),
            title: 'Custom Marker',
            id: Date.now(),
            type: 'custom'
        };

        setMapMarkers(prev => [...prev, newMarker]);

        // Add info window with remove button
        const infoWindow = new window.google.maps.InfoWindow({
            content: `
                <div style="color: #333; font-family: Arial, sans-serif; padding: 10px;">
                    <strong>Custom Marker</strong><br>
                    Lat: ${location.lat().toFixed(6)}<br>
                    Lng: ${location.lng().toFixed(6)}<br>
                    <button onclick="this.parentElement.parentElement.parentElement.parentElement.remove(); this.closest('.gm-style-iw').parentElement.remove();" 
                        style="margin-top: 8px; padding: 6px 12px; background: #ff4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">
                        Remove Marker
                    </button>
                </div>
            `
        });

        marker.addListener('click', () => {
            infoWindow.open(mapRef.current, marker);
        });

        // Remove marker when dragged
        marker.addListener('dragend', (event) => {
            const updatedMarker = {
                ...newMarker,
                lat: event.latLng.lat(),
                lng: event.latLng.lng()
            };
            setMapMarkers(prev => prev.map(m => m.id === newMarker.id ? updatedMarker : m));
        });
    };

    const poles = [
        { id: 1, name: 'Pole 01', location: { lat: 6.9271, lng: 79.8612 }, status: 'Active' },
        { id: 2, name: 'Pole 02', location: { lat: 6.9285, lng: 79.8618 }, status: 'Active' },
        { id: 3, name: 'Pole 03', location: { lat: 6.9290, lng: 79.8605 }, status: 'Maintenance' },
        { id: 4, name: 'Pole 04', location: { lat: 6.9265, lng: 79.8620 }, status: 'Active' },
        { id: 5, name: 'Pole 05', location: { lat: 6.9258, lng: 79.8598 }, status: 'Active' },
    ];

    const handleBack = () => {
        navigate(-1);
    };

    const handleNext = () => {
        const finalData = {
            diagramData,
            geoSetup: {
                startNode: selectedStartNode,
                endNode: selectedEndNode,
                poles: selectedPoles,
                mapMarkers,
                selectedAt: new Date().toISOString()
            },
            summary: {
                totalNodes: diagramData?.circuitDiagram?.nodes?.length || 0,
                nodesWithLocation: diagramData?.circuitDiagram?.nodes?.filter(n => n.geographicalLocation?.latitude && n.geographicalLocation?.longitude).length || 0,
                totalPolesSelected: selectedPoles.length,
                totalMapMarkers: mapMarkers.length
            }
        };

        console.log('Final data to submit:', finalData);
        console.log('JSON Structure:', JSON.stringify(finalData, null, 2));

        alert('Geo Node Setup Completed! Check console for details.');
        // You can navigate to another page or submit the data here

        navigate("/diagram-edit");
    };

    const togglePole = (pole) => {
        setSelectedPoles(prev => {
            const isSelected = prev.find(p => p.id === pole.id);
            if (isSelected) {
                return prev.filter(p => p.id !== pole.id);
            } else {
                return [...prev, pole];
            }
        });

        // Center map on selected pole
        if (mapRef.current && isMapLoaded) {
            mapRef.current.setCenter(pole.location);
            mapRef.current.setZoom(15);
        }
    };

    const filteredPoles = poles.filter(pole =>
        pole.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pole.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f5f5f5',
            fontFamily: 'Arial, sans-serif',
            padding: '20px',
            color: '#333',
        }}>
            {/* Header with Back and Next buttons */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '30px',
                paddingBottom: '20px',
                borderBottom: '2px solid #ddd',
            }}>
                <button
                    onClick={handleBack}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s',
                        minWidth: '120px',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#5a6268'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#6c757d'}
                >
                    BACK
                </button>



                <button
                    onClick={handleNext}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s',
                        minWidth: '120px',
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
                >
                    NEXT
                </button>
            </div>

            <div style={{
                display: 'flex',
                gap: '20px',
                height: 'calc(100vh - 180px)',
            }}>
                {/* Left Column - Start/End Nodes & Poles */}
                <div style={{
                    flex: '0 0 350px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                }}>
                    {/* Start and End Nodes Card */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '10px',
                        padding: '20px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        flex: '1',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                    }}>
                        <h2 style={{
                            color: '#333',
                            fontSize: '18px',
                            marginBottom: '20px',
                            paddingBottom: '10px',
                            borderBottom: '2px solid #007bff',
                            fontWeight: '600',
                        }}>
                            START AND END NODES
                        </h2>

                        <div style={{ marginBottom: '25px', flex: '0 0 auto' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: '600',
                                color: '#555',
                                fontSize: '14px',
                            }}>
                                Start node *
                            </label>
                            <select
                                value={selectedStartNode}
                                onChange={(e) => setSelectedStartNode(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '2px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '14px',
                                    backgroundColor: '#f8f9fa',
                                    color: '#333',
                                    transition: 'border-color 0.3s',
                                }}
                            >
                                <option value="" style={{ color: '#666' }}>Select start node</option>
                                {getNodes().map((node) => (
                                    <option key={node.id} value={node.id} style={{ color: '#333' }}>
                                        {node.component.label} ({node.component.symbol}) {node.metadata?.isConnected ? '✓' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{ marginBottom: '25px', flex: '0 0 auto' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: '600',
                                color: '#555',
                                fontSize: '14px',
                            }}>
                                End node *
                            </label>
                            <select
                                value={selectedEndNode}
                                onChange={(e) => setSelectedEndNode(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    border: '2px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '14px',
                                    backgroundColor: '#f8f9fa',
                                    color: '#333',
                                    transition: 'border-color 0.3s',
                                }}
                            >
                                <option value="" style={{ color: '#666' }}>Select end node</option>
                                {getNodes().map((node) => (
                                    <option key={node.id} value={node.id} style={{ color: '#333' }}>
                                        {node.component.label} ({node.component.symbol}) {node.metadata?.isConnected ? '✓' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{
                            marginTop: 'auto',
                            padding: '15px',
                            backgroundColor: '#e7f3ff',
                            borderRadius: '8px',
                            borderLeft: '4px solid #007bff',
                        }}>
                            <h3 style={{
                                fontSize: '14px',
                                marginBottom: '10px',
                                color: '#004085',
                                fontWeight: '600',
                            }}>
                                Selected Nodes
                            </h3>
                            <div style={{ fontSize: '13px', color: '#333' }}>
                                <div style={{ marginBottom: '5px' }}>
                                    <strong>Start:</strong> {selectedStartNode ? getNodes().find(n => n.id === selectedStartNode)?.component.label : 'Not selected'}
                                </div>
                                <div>
                                    <strong>End:</strong> {selectedEndNode ? getNodes().find(n => n.id === selectedEndNode)?.component.label : 'Not selected'}
                                </div>
                                <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
                                    <strong>Nodes with location:</strong> {getNodes().filter(n => n.geographicalLocation?.latitude && n.geographicalLocation?.longitude).length} / {getNodes().length}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Poles Card */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '10px',
                        padding: '20px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        minHeight: '300px',
                    }}>
                        <h2 style={{
                            color: '#333',
                            fontSize: '18px',
                            marginBottom: '15px',
                            paddingBottom: '10px',
                            borderBottom: '2px solid #28a745',
                            fontWeight: '600',
                        }}>
                            POLES RELATED TO SELECTED NODES
                        </h2>

                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="text"
                                placeholder="Search poles..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '10px 15px',
                                    border: '2px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '14px',
                                    color: '#333',
                                    backgroundColor: '#f8f9fa',
                                }}
                            />
                        </div>

                        <div style={{
                            flex: '1',
                            overflowY: 'auto',
                            border: '1px solid #eee',
                            borderRadius: '6px',
                            padding: '10px',
                            backgroundColor: '#fafafa',
                        }}>
                            {filteredPoles.map((pole) => {
                                const isSelected = selectedPoles.find(p => p.id === pole.id);
                                return (
                                    <div
                                        key={pole.id}
                                        onClick={() => togglePole(pole)}
                                        style={{
                                            padding: '12px',
                                            margin: '8px 0',
                                            backgroundColor: isSelected ? '#d4edda' : 'white',
                                            border: `2px solid ${isSelected ? '#28a745' : '#dee2e6'}`,
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                                            <div style={{
                                                width: '24px',
                                                height: '24px',
                                                border: `2px solid ${isSelected ? '#28a745' : '#adb5bd'}`,
                                                borderRadius: '4px',
                                                marginRight: '12px',
                                                backgroundColor: isSelected ? '#28a745' : 'white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontSize: '12px',
                                                fontWeight: 'bold',
                                            }}>
                                                {isSelected ? '✓' : ''}
                                            </div>
                                            <div>
                                                <div style={{
                                                    fontWeight: '600',
                                                    color: '#333',
                                                    fontSize: '14px',
                                                }}>
                                                    {pole.name}
                                                </div>
                                                <div style={{
                                                    fontSize: '12px',
                                                    color: '#666',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    marginTop: '2px',
                                                }}>
                                                    <span>Lat: {pole.location.lat.toFixed(4)}</span>
                                                    <span>Lng: {pole.location.lng.toFixed(4)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{
                                            fontSize: '11px',
                                            fontWeight: '600',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            backgroundColor: getStatusColor(pole.status) + '20',
                                            color: getStatusColor(pole.status),
                                            border: `1px solid ${getStatusColor(pole.status)}`,
                                            minWidth: '80px',
                                            textAlign: 'center',
                                        }}>
                                            {pole.status}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div style={{
                            marginTop: '15px',
                            padding: '12px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '6px',
                            border: '1px solid #dee2e6',
                        }}>
                            <div style={{
                                fontSize: '13px',
                                color: '#333',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}>
                                <span>
                                    <strong>Selected Poles:</strong> {selectedPoles.length}
                                </span>
                                <button
                                    onClick={() => setSelectedPoles([])}
                                    style={{
                                        padding: '6px 12px',
                                        backgroundColor: '#dc3545',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Clear All
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Column - Google Map */}
                <div style={{
                    flex: '2',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '15px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}>


                    <div style={{
                        flex: '1',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: '2px solid #dee2e6',
                        position: 'relative',
                        minHeight: '400px',
                    }}>
                        {!isMapLoaded ? (
                            <div style={{
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#f8f9fa',
                                color: '#666',
                                padding: '20px',
                                textAlign: 'center',
                            }}>
                                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🗺️</div>
                                <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
                                    Loading Google Maps...
                                </div>
                                <div style={{ fontSize: '14px' }}>
                                    {!window.google ? 'Google Maps API is loading...' : 'Initializing map...'}
                                </div>
                                <div style={{ fontSize: '12px', marginTop: '20px', color: '#888' }}>
                                    Note: You need a valid Google Maps API key
                                </div>
                            </div>
                        ) : (
                            <>
                                <div
                                    ref={mapContainerRef}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                    }}
                                />

                                <div style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    padding: '10px',
                                    borderRadius: '6px',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                                    border: '1px solid #ddd',
                                    maxWidth: '250px',
                                    color: '#333',
                                }}>
                                    <h3 style={{
                                        fontSize: '14px',
                                        marginBottom: '8px',
                                        color: '#333',
                                        fontWeight: '600',
                                    }}>
                                        Map Controls
                                    </h3>
                                    <div style={{ fontSize: '12px', color: '#555', lineHeight: '1.5' }}>
                                        <p style={{ margin: '4px 0' }}>• <strong>Click</strong> anywhere on map to add marker</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Drag</strong> markers to reposition</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Click</strong> on markers for details</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Scroll</strong> to zoom in/out</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Green</strong> dots = Diagram nodes</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Blue</strong> dots = Poles</p>
                                        <p style={{ margin: '4px 0' }}>• <strong>Red</strong> dots = Custom markers</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <div style={{
                        marginTop: '15px',
                        padding: '15px',
                        backgroundColor: '#f8f9fa',
                        borderRadius: '8px',
                        border: '1px solid #dee2e6',
                        color: '#333',
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '13px',
                        }}>
                            <div>
                                <strong>Map Center:</strong> Lat: {mapCenter.lat.toFixed(4)}, Lng: {mapCenter.lng.toFixed(4)}
                            </div>
                            <div>
                                <strong>Markers:</strong> {mapMarkers.length} placed
                            </div>
                            <div>
                                <strong>Selected Poles:</strong> {selectedPoles.length} on map
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Diagram Preview */}
                <div style={{
                    flex: '1',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '20px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    minWidth: '350px',
                }}>
                    <h2 style={{
                        color: '#333',
                        fontSize: '18px',
                        marginBottom: '20px',
                        paddingBottom: '10px',
                        borderBottom: '2px solid #6f42c1',
                        fontWeight: '600',
                    }}>
                        DIAGRAM PREVIEW
                    </h2>

                    <div style={{
                        flex: '1',
                        backgroundColor: '#f8f9fa',
                        borderRadius: '8px',
                        padding: '20px',
                        overflowY: 'auto',
                        border: '1px solid #dee2e6',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '15px',
                    }}>
                        {diagramData ? (
                            <>
                                {/* Screenshot Preview (if available) */}
                                {diagramData.visualization?.screenshot && (
                                    <div style={{
                                        backgroundColor: 'white',
                                        borderRadius: '8px',
                                        padding: '15px',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                        border: '1px solid #dee2e6',
                                        textAlign: 'center',
                                    }}>
                                        <h3 style={{
                                            fontSize: '14px',
                                            marginBottom: '10px',
                                            color: '#333',
                                            fontWeight: '600',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px',
                                        }}>
                                            📸 Diagram Screenshot
                                        </h3>
                                        <div style={{
                                            position: 'relative',
                                            width: '100%',
                                            height: '200px',
                                            backgroundColor: '#f5f5f5',
                                            borderRadius: '6px',
                                            overflow: 'hidden',
                                            border: '1px solid #ddd',
                                            marginBottom: '10px',
                                        }}>
                                            <img
                                                src={diagramData.visualization.screenshot}
                                                alt="Diagram Screenshot"
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'contain',
                                                    backgroundColor: 'white',
                                                }}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.innerHTML = `
                                                        <div style="
                                                            display: flex;
                                                            flex-direction: column;
                                                            align-items: center;
                                                            justify-content: center;
                                                            height: 100%;
                                                            color: #666;
                                                            padding: 20px;
                                                            text-align: center;
                                                        ">
                                                            <div style="font-size: 36px; margin-bottom: 10px;">📊</div>
                                                            <div style="font-size: 12px; font-weight: 600;">Screenshot unavailable</div>
                                                            <div style="font-size: 11px; margin-top: 5px;">Showing diagram visualization instead</div>
                                                        </div>
                                                    `;
                                                }}
                                            />
                                        </div>
                                        <div style={{
                                            fontSize: '11px',
                                            color: '#666',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                        }}>
                                            <span>Screenshot preview</span>
                                            <button
                                                onClick={() => {
                                                    const link = document.createElement('a');
                                                    link.href = diagramData.visualization.screenshot;
                                                    link.download = 'diagram-screenshot.png';
                                                    link.click();
                                                }}
                                                style={{
                                                    padding: '4px 8px',
                                                    fontSize: '11px',
                                                    background: '#007bff',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                Download
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Interactive Diagram Preview */}
                                <div style={{
                                    backgroundColor: 'white',
                                    borderRadius: '8px',
                                    padding: '15px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                    borderLeft: '4px solid #2196f3',
                                    marginBottom: '10px',
                                }}>
                                    <h3 style={{
                                        fontSize: '14px',
                                        marginBottom: '12px',
                                        color: '#333',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                    }}>
                                        <span>🔗</span> Interactive Diagram Preview
                                    </h3>

                                    {/* Mini Diagram Visualization */}
                                    <div style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '180px',
                                        backgroundColor: '#f5f5f5',
                                        borderRadius: '6px',
                                        border: '1px solid #ddd',
                                        overflow: 'hidden',
                                        marginBottom: '12px',
                                    }}>
                                        {/* Draw the diagram based on JSON data */}
                                        {getNodes().slice(0, 9).map((node, index) => { // Limit to 9 nodes for display
                                            const isStart = selectedStartNode === node.id;
                                            const isEnd = selectedEndNode === node.id;
                                            const hasLocation = node.geographicalLocation?.latitude && node.geographicalLocation?.longitude;

                                            // Calculate position for visualization (scaled to fit)
                                            const x = 20 + (index % 3) * 80;
                                            const y = 30 + Math.floor(index / 3) * 60;

                                            return (
                                                <div key={node.id} style={{
                                                    position: 'absolute',
                                                    left: `${x}px`,
                                                    top: `${y}px`,
                                                    width: '50px',
                                                    height: '50px',
                                                    backgroundColor: getNodeColor(node.component.category),
                                                    border: `2px solid ${isStart ? '#28a745' : isEnd ? '#dc3545' : '#666'}`,
                                                    borderRadius: '6px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '10px',
                                                    fontWeight: '600',
                                                    color: '#333',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                                    cursor: 'pointer',
                                                    zIndex: 2,
                                                }} title={`${node.component.label} (${node.component.symbol})`}>
                                                    <div style={{ fontSize: '12px', marginBottom: '2px' }}>
                                                        {node.component.symbol}
                                                    </div>
                                                    <div style={{ fontSize: '8px', textAlign: 'center' }}>
                                                        {node.component.label.length > 8 ?
                                                            node.component.label.substring(0, 8) + '...' :
                                                            node.component.label}
                                                    </div>
                                                    {hasLocation && (
                                                        <div style={{
                                                            position: 'absolute',
                                                            top: '-5px',
                                                            right: '-5px',
                                                            width: '12px',
                                                            height: '12px',
                                                            backgroundColor: '#4caf50',
                                                            borderRadius: '50%',
                                                            fontSize: '8px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white',
                                                        }} title="Has location">
                                                            ✓
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}

                                        {/* Draw connections between nodes */}
                                        {getEdges().slice(0, 5).map((edge, index) => { // Limit to 5 connections for clarity
                                            const sourceNode = getNodes().find(n => n.id === edge.connection.source);
                                            const targetNode = getNodes().find(n => n.id === edge.connection.target);

                                            if (!sourceNode || !targetNode) return null;

                                            const sourceIndex = getNodes().indexOf(sourceNode);
                                            const targetIndex = getNodes().indexOf(targetNode);

                                            if (sourceIndex === -1 || targetIndex === -1) return null;

                                            // Only show connections for first 9 nodes
                                            if (sourceIndex > 8 || targetIndex > 8) return null;

                                            const sourceX = 45 + (sourceIndex % 3) * 80;
                                            const sourceY = 55 + Math.floor(sourceIndex / 3) * 60;
                                            const targetX = 45 + (targetIndex % 3) * 80;
                                            const targetY = 55 + Math.floor(targetIndex / 3) * 60;

                                            // Calculate line angle and length
                                            const angle = Math.atan2(targetY - sourceY, targetX - sourceX);
                                            const length = Math.sqrt(Math.pow(targetX - sourceX, 2) + Math.pow(targetY - sourceY, 2));

                                            return (
                                                <div key={edge.id} style={{
                                                    position: 'absolute',
                                                    left: `${sourceX}px`,
                                                    top: `${sourceY}px`,
                                                    width: `${length}px`,
                                                    height: '2px',
                                                    backgroundColor: '#ff9800',
                                                    transform: `rotate(${angle}rad)`,
                                                    transformOrigin: '0 0',
                                                    zIndex: 1,
                                                }} />
                                            );
                                        })}

                                        {/* Legend */}
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '10px',
                                            right: '10px',
                                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                            padding: '8px',
                                            borderRadius: '4px',
                                            fontSize: '9px',
                                            border: '1px solid #ddd',
                                            maxWidth: '120px',
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                                                <div style={{ width: '12px', height: '12px', backgroundColor: '#ffb74d', marginRight: '6px', borderRadius: '2px' }}></div>
                                                <span>Components</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                                                <div style={{ width: '12px', height: '12px', backgroundColor: '#90caf9', marginRight: '6px', borderRadius: '2px' }}></div>
                                                <span>Conductors</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                                                <div style={{ width: '12px', height: '12px', backgroundColor: '#4caf50', marginRight: '6px', borderRadius: '2px' }}></div>
                                                <span>Virtual Nodes</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <div style={{ width: '12px', height: '12px', backgroundColor: '#ff9800', marginRight: '6px' }}></div>
                                                <span>Connections</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{
                                        fontSize: '11px',
                                        color: '#666',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        paddingTop: '10px',
                                        borderTop: '1px solid #eee',
                                    }}>
                                        <div>
                                            Showing {Math.min(getNodes().length, 9)} of {getNodes().length} nodes
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <span style={{ color: '#28a745', fontWeight: '600' }}>
                                                Start: {selectedStartNode ? getNodes().find(n => n.id === selectedStartNode)?.component.symbol : '?'}
                                            </span>
                                            <span style={{ color: '#dc3545', fontWeight: '600' }}>
                                                End: {selectedEndNode ? getNodes().find(n => n.id === selectedEndNode)?.component.symbol : '?'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Nodes Grid View */}
                                <div style={{
                                    backgroundColor: 'white',
                                    borderRadius: '8px',
                                    padding: '15px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                    borderLeft: '4px solid #28a745',
                                }}>
                                    <h3 style={{
                                        fontSize: '14px',
                                        marginBottom: '12px',
                                        color: '#333',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            📋 Nodes Grid ({getNodes().length})
                                        </span>
                                        <span style={{
                                            fontSize: '11px',
                                            backgroundColor: '#e8f5e8',
                                            color: '#2e7d32',
                                            padding: '3px 8px',
                                            borderRadius: '12px',
                                            fontWeight: '600',
                                        }}>
                                            {getNodes().filter(n => n.geographicalLocation?.latitude && n.geographicalLocation?.longitude).length} with location
                                        </span>
                                    </h3>

                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
                                        gap: '8px',
                                        maxHeight: '150px',
                                        overflowY: 'auto',
                                        padding: '5px',
                                    }}>
                                        {getNodes().map((node) => {
                                            const hasLocation = node.geographicalLocation?.latitude && node.geographicalLocation?.longitude;
                                            const isSelectedStart = selectedStartNode === node.id;
                                            const isSelectedEnd = selectedEndNode === node.id;

                                            return (
                                                <div
                                                    key={node.id}
                                                    style={{
                                                        backgroundColor: getNodeColor(node.component.category),
                                                        borderRadius: '6px',
                                                        padding: '6px',
                                                        textAlign: 'center',
                                                        cursor: 'pointer',
                                                        border: `2px solid ${
                                                            isSelectedStart ? '#28a745' :
                                                                isSelectedEnd ? '#dc3545' :
                                                                    hasLocation ? '#4caf50' : '#ddd'
                                                        }`,
                                                        position: 'relative',
                                                        minHeight: '60px',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        justifyContent: 'center',
                                                        alignItems: 'center',
                                                    }}
                                                    onClick={() => {
                                                        // Toggle selection
                                                        if (isSelectedStart) {
                                                            setSelectedStartNode('');
                                                        } else if (isSelectedEnd) {
                                                            setSelectedEndNode('');
                                                        } else if (!selectedStartNode) {
                                                            setSelectedStartNode(node.id);
                                                        } else if (!selectedEndNode) {
                                                            setSelectedEndNode(node.id);
                                                        }
                                                    }}
                                                    title={`${node.component.label}\n${node.component.symbol}\n${hasLocation ? 'Has location' : 'No location'}`}
                                                >
                                                    <div style={{
                                                        fontSize: '14px',
                                                        fontWeight: 'bold',
                                                        marginBottom: '3px',
                                                        color: '#333',
                                                    }}>
                                                        {node.component.symbol}
                                                    </div>
                                                    <div style={{
                                                        fontSize: '9px',
                                                        color: '#555',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        whiteSpace: 'nowrap',
                                                        width: '100%',
                                                    }}>
                                                        {node.component.label}
                                                    </div>
                                                    {hasLocation && (
                                                        <div style={{
                                                            position: 'absolute',
                                                            top: '2px',
                                                            right: '2px',
                                                            width: '10px',
                                                            height: '10px',
                                                            backgroundColor: '#4caf50',
                                                            borderRadius: '50%',
                                                        }} />
                                                    )}
                                                    {isSelectedStart && (
                                                        <div style={{
                                                            position: 'absolute',
                                                            top: '-6px',
                                                            left: '-6px',
                                                            width: '16px',
                                                            height: '16px',
                                                            backgroundColor: '#28a745',
                                                            borderRadius: '50%',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white',
                                                            fontSize: '8px',
                                                            fontWeight: 'bold',
                                                        }}>
                                                            S
                                                        </div>
                                                    )}
                                                    {isSelectedEnd && (
                                                        <div style={{
                                                            position: 'absolute',
                                                            top: '-6px',
                                                            left: '-6px',
                                                            width: '16px',
                                                            height: '16px',
                                                            backgroundColor: '#dc3545',
                                                            borderRadius: '50%',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white',
                                                            fontSize: '8px',
                                                            fontWeight: 'bold',
                                                        }}>
                                                            E
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div style={{
                                        fontSize: '11px',
                                        color: '#666',
                                        marginTop: '10px',
                                        paddingTop: '10px',
                                        borderTop: '1px solid #eee',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                    }}>
                                        <div>
                                            <span style={{ color: '#28a745', fontWeight: '600' }}>●</span> Start node
                                            <span style={{ color: '#dc3545', marginLeft: '10px', fontWeight: '600' }}>●</span> End node
                                            <span style={{ color: '#4caf50', marginLeft: '10px', fontWeight: '600' }}>●</span> Has location
                                        </div>
                                    </div>
                                </div>

                                {/* Connection Visualization */}
                                <div style={{
                                    backgroundColor: 'white',
                                    borderRadius: '8px',
                                    padding: '15px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                    borderLeft: '4px solid #ff9800',
                                }}>
                                    <h3 style={{
                                        fontSize: '14px',
                                        marginBottom: '12px',
                                        color: '#333',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                    }}>
                                        🔗 Connections ({getEdges().length})
                                    </h3>

                                    <div style={{
                                        maxHeight: '100px',
                                        overflowY: 'auto',
                                        fontSize: '11px',
                                        color: '#555',
                                    }}>
                                        {getEdges().slice(0, 10).map((edge, index) => {
                                            const sourceNode = getNodes().find(n => n.id === edge.connection.source);
                                            const targetNode = getNodes().find(n => n.id === edge.connection.target);

                                            if (!sourceNode || !targetNode) return null;

                                            return (
                                                <div key={edge.id} style={{
                                                    padding: '6px 8px',
                                                    marginBottom: '6px',
                                                    backgroundColor: '#fff8e1',
                                                    borderRadius: '4px',
                                                    borderLeft: '3px solid #ff9800',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                }}>
                                                    <div>
                                                        <span style={{ fontWeight: '600', color: '#333' }}>
                                                            {sourceNode.component.symbol}
                                                        </span>
                                                        <span style={{ margin: '0 4px', color: '#ff9800' }}>→</span>
                                                        <span style={{ fontWeight: '600', color: '#333' }}>
                                                            {targetNode.component.symbol}
                                                        </span>
                                                    </div>
                                                    <div style={{ fontSize: '10px', color: '#888' }}>
                                                        {index + 1}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {getEdges().length > 10 && (
                                            <div style={{
                                                textAlign: 'center',
                                                fontSize: '10px',
                                                color: '#999',
                                                padding: '4px',
                                                fontStyle: 'italic',
                                            }}>
                                                ... and {getEdges().length - 10} more connections
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div style={{
                                    backgroundColor: 'white',
                                    borderRadius: '8px',
                                    padding: '15px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                    borderLeft: '4px solid #9c27b0',
                                    marginTop: 'auto',
                                }}>
                                    <h3 style={{
                                        fontSize: '14px',
                                        marginBottom: '10px',
                                        color: '#333',
                                        fontWeight: '600',
                                    }}>
                                        📊 Quick Stats
                                    </h3>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(2, 1fr)',
                                        gap: '10px',
                                        fontSize: '12px',
                                        color: '#555',
                                    }}>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '11px', color: '#666', marginBottom: '2px' }}>Total Nodes</span>
                                            <span style={{ fontWeight: '600', fontSize: '14px', color: '#333' }}>
                                                {getStats().totalNodes}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '11px', color: '#666', marginBottom: '2px' }}>Connections</span>
                                            <span style={{ fontWeight: '600', fontSize: '14px', color: '#333' }}>
                                                {getStats().totalConnections}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '11px', color: '#666', marginBottom: '2px' }}>With Location</span>
                                            <span style={{ fontWeight: '600', fontSize: '14px', color: '#4caf50' }}>
                                                {getNodes().filter(n => n.geographicalLocation?.latitude && n.geographicalLocation?.longitude).length}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '11px', color: '#666', marginBottom: '2px' }}>Without Location</span>
                                            <span style={{ fontWeight: '600', fontSize: '14px', color: '#f44336' }}>
                                                {getNodes().filter(n => !n.geographicalLocation?.latitude || !n.geographicalLocation?.longitude).length}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                color: '#6c757d',
                                textAlign: 'center',
                                padding: '20px',
                            }}>
                                <div style={{
                                    fontSize: '48px',
                                    marginBottom: '20px',
                                    color: '#dee2e6',
                                }}>
                                    📊
                                </div>
                                <p style={{ fontSize: '16px', marginBottom: '10px' }}>
                                    No diagram data available
                                </p>
                                <p style={{ fontSize: '14px', color: '#adb5bd' }}>
                                    Please go back and create a diagram first
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer Summary */}
            <div style={{
                marginTop: '20px',
                padding: '15px 20px',
                backgroundColor: '#343a40',
                borderRadius: '8px',
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '14px',
            }}>
                <div>
                    <strong>Setup Summary:</strong> {selectedPoles.length} poles selected • {mapMarkers.length} map markers • {selectedStartNode && selectedEndNode ? 'Nodes configured' : 'Nodes pending'}
                </div>
                <div>
                    <strong>Last Updated:</strong> {new Date().toLocaleTimeString()}
                </div>
            
            </div>
        </div>
    );
};

export default GeoNodeSetup;