import React, {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import html2canvas from 'html2canvas';
import ReactFlow, {
    addEdge,
    Background,
    Controls,
    Handle,
    MarkerType,
    MiniMap,
    Position,
    ReactFlowProvider,
    useEdgesState,
    useNodesState,
    useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';

// --- ICON DEFINITIONS ---
const SettingsIcon = () => (
    <svg style={{ width: '20px', height: '20px', marginRight: '8px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.91,11.36,4.89,11.69,4.89,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c-0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
    </svg>
);

const CancelIcon = () => (
    <svg style={{ width: '16px', height: '16px', marginRight: '6px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
    </svg>
);

const ArrowRightIcon = () => (
    <svg style={{ width: '16px', height: '16px', marginLeft: '6px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/>
    </svg>
);

const ResistorIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M2,11H22V13H2V11M4,15H20V17H4V15M7,7H17V9H7V7M8,19H16V21H8V19Z"/>
    </svg>
);

const CapacitorIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M2,7V9H6V11H4C2.9,11 2,11.9 2,13V17H8V15H4V13H6C7.1,13 8,12.1 8,11V9C8,7.9 7.1,7 6,7H2M10,7V17H12V7H10M14,7C12.9,7 12,7.9 12,9V15C12,16.1 12.9,17 14,17H18C19.1,17 20,16.1 20,15V9C20,7.9 19.1,7 18,7H14M14,9H18V15H14V9Z"/>
    </svg>
);

const InductorIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M10.2,19.5L10.2,19.5C10.2,19.5 10.2,19.5 10.2,19.5L10.2,19.5C10.2,19.5 10.2,19.5 10.2,19.5C10.2,19.5 10.2,19.5 10.2,19.5M10.2,4.5L10.2,4.5C10.2,4.5 10.2,4.5 10.2,4.5L10.2,4.5C10.2,4.5 10.2,4.5 10.2,4.5C10.2,4.5 10.2,4.5 10.2,4.5M12,2C13.4,2 14.8,2.5 16,3.4C18.4,5.4 18.4,8.6 16,10.6C14.8,11.5 13.4,12 12,12C10.6,12 9.2,11.5 8,10.6C5.6,8.6 5.6,5.4 8,3.4C9.2,2.5 10.6,2 12,2M12,4C11.1,4 10.2,4.3 9.5,4.9C7.9,6.3 7.9,8.7 9.5,10.1C10.2,10.7 11.1,11 12,11C12.9,11 13.8,10.7 14.5,10.1C16.1,8.7 16.1,6.3 14.5,4.9C13.8,4.3 12.9,4 12,4M21,12C21,15.5 17.4,18.4 12,18.4C6.6,18.4 3,15.5 3,12C3,8.5 6.6,5.6 12,5.6C17.4,5.6 21,8.5 21,12Z"/>
    </svg>
);

const DiodeIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,2C13.66,2 15,3.34 15,5V11H16C17.66,11 19,12.34 19,14V20C19,21.66 17.66,23 16,23H8C6.34,23 5,21.66 5,20V14C5,12.34 6.34,11 8,11H9V5C9,3.34 10.34,2 12,2M12,4C11.45,4 11,4.45 11,5V11H13V5C13,4.45 12.55,4 12,4M7,13C6.45,13 6,13.45 6,14V20C6,20.55 6.45,21 7,21H17C17.55,21 18,20.55 18,20V14C18,13.45 17.55,13 17,13H7Z"/>
    </svg>
);

const TransformerIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,2C13.66,2 15,3.34 15,5V19C15,20.66 13.66,22 12,22C10.34,22 9,20.66 9,19V5C9,3.34 10.34,2 12,2M12,4C11.45,4 11,4.45 11,5V19C11,19.55 11.45,20 12,20C12.55,20 13,19.55 13,19V5C13,4.45 12.55,4 12,4M7,7C6.45,7 6,7.45 6,8V18C6,18.55 6.45,19 7,19H17C17.55,19 18,18.55 18,18V8C18,7.45 17.55,7 17,7H7Z"/>
    </svg>
);

const GroundIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,3L2,12H5V20H19V12H22L12,3M11,8H13V16H16V12H18L12,6L6,12H8V16H11V8Z"/>
    </svg>
);

const SwitchIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M13,18H11V6H13V18M9.5,12L0,20V4L9.5,12Z"/>
    </svg>
);

const MeasurementIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z"/>
    </svg>
);

const WireIcon = () => (
    <svg style={{ width: '24px', height: '24px' }} fill="currentColor" viewBox="0 0 24 24">
        <path d="M3,14C3,14 4,14 5,15C6,16 6,17 6,17C6,17 8,16 9,16C10,16 11,17 11,17C11,17 12,16 13,16C14,16 15,17 15,17C15,17 17,16 18,16C19,16 20,15 20,14C20,13 19,12 18,11C17,10 17,9 17,9C17,9 15,10 14,10C13,10 12,9 12,9C12,9 11,10 10,10C9,10 7,9 7,9C7,9 7,10 6,11C5,12 3,14 3,14Z"/>
    </svg>
);

const BusIcon = () => (
    <svg style={{width: '24px', height: '24px'}} fill="currentColor" viewBox="0 0 24 24">
        <path
            d="M18,11H6V6H18M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M4,16C4,16.88 4.39,17.67 5,18.22V20A1,1 0 0,0 6,21H7A1,1 0 0,0 8,20V19H16V20A1,1 0 0,0 17,21H18A1,1 0 0,0 19,20V18.22C19.61,17.67 20,16.88 20,16V6C20,2.5 16.42,2 12,2C7.58,2 4,2.5 4,6V16Z"/>
    </svg>
);

const LoadPointIcon = () => (
    <svg style={{width: '24px', height: '24px'}} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,3L2,12H5V20H19V12H22L12,3M11,8H13V16H16V12H18L12,6L6,12H8V16H11V8Z"/>
    </svg>
);

// --- Location Input Component ---
const LocationInput = ({ nodeId, nodeData, onLocationUpdate }) => {
    const [latitude, setLatitude] = useState(nodeData?.latitude || '');
    const [longitude, setLongitude] = useState(nodeData?.longitude || '');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSave = () => {
        onLocationUpdate(nodeId, {
            latitude: parseFloat(latitude) || null,
            longitude: parseFloat(longitude) || null
        });
        setIsExpanded(false);
    };

    const handleCancel = () => {
        setLatitude(nodeData?.latitude || '');
        setLongitude(nodeData?.longitude || '');
        setIsExpanded(false);
    };

    return (
        <div style={{
            position: 'absolute',
            top: '-70px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '220px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            border: '2px solid #2196f3',
            zIndex: 100,
            padding: isExpanded ? '12px' : '8px',
            transition: 'all 0.3s ease',
        }}>
            <div
                onClick={() => !isExpanded && setIsExpanded(true)}
                style={{
                    cursor: isExpanded ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <svg style={{ width: '16px', height: '16px', marginRight: '6px' }} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                    </svg>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#2196f3' }}>
                        {isExpanded ? 'Enter Location' : 'Set Location'}
                    </span>
                </div>
                {!isExpanded && (nodeData?.latitude || nodeData?.longitude) && (
                    <div style={{ fontSize: '10px', color: '#4caf50', fontWeight: 'bold' }}>
                        ✓
                    </div>
                )}
            </div>

            {isExpanded && (
                <div style={{ marginTop: '10px' }}>
                    <div style={{ marginBottom: '8px' }}>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '600', color: '#666', marginBottom: '4px' }}>
                            Latitude:
                        </label>
                        <input
                            type="number"
                            step="any"
                            value={latitude}
                            onChange={(e) => setLatitude(e.target.value)}
                            placeholder="e.g., 40.7128"
                            style={{
                                width: '100%',
                                padding: '6px 8px',
                                fontSize: '12px',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '600', color: '#666', marginBottom: '4px' }}>
                            Longitude:
                        </label>
                        <input
                            type="number"
                            step="any"
                            value={longitude}
                            onChange={(e) => setLongitude(e.target.value)}
                            placeholder="e.g., -74.0060"
                            style={{
                                width: '100%',
                                padding: '6px 8px',
                                fontSize: '12px',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <button
                            onClick={handleCancel}
                            style={{
                                padding: '4px 8px',
                                fontSize: '11px',
                                background: '#f5f5f5',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                cursor: 'pointer',
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={!latitude || !longitude}
                            style={{
                                padding: '4px 8px',
                                fontSize: '11px',
                                background: latitude && longitude ? '#4caf50' : '#ccc',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: latitude && longitude ? 'pointer' : 'not-allowed',
                            }}
                        >
                            Save
                        </button>
                    </div>
                </div>
            )}

            {!isExpanded && (nodeData?.latitude || nodeData?.longitude) && (
                <div style={{ fontSize: '10px', color: '#666', marginTop: '4px' }}>
                    {nodeData.latitude?.toFixed(4)}, {nodeData.longitude?.toFixed(4)}
                </div>
            )}
        </div>
    );
};

// --- Four Node Component ---
const FourNodeComponent = ({ data, id, selected }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [activeHandle, setActiveHandle] = useState(null);
    const [showLocationInput, setShowLocationInput] = useState(false);
    const { getEdges } = useReactFlow();

    React.useEffect(() => {
        const edges = getEdges();
        const connected = edges.some(edge =>
            edge.source === id || edge.target === id
        );
        setIsConnected(connected);
    }, [getEdges, id]);

    const getHandleStyle = (position, type) => {
        const isActive = activeHandle === `${position}-${type}`;
        const baseStyle = {
            background: isActive ? '#4caf50' : (isConnected ? '#ff9800' : '#555'),
            border: '2px solid #fff',
            width: '16px',
            height: '16px',
            zIndex: 10,
            cursor: 'crosshair',
            transition: 'all 0.2s ease',
            boxShadow: isActive ? '0 0 0 3px rgba(76, 175, 80, 0.3)' : 'none',
        };

        switch(position) {
            case Position.Top:
                return {...baseStyle, top: -8};
            case Position.Right:
                return {...baseStyle, right: -8};
            case Position.Bottom:
                return {...baseStyle, bottom: -8};
            case Position.Left:
                return {...baseStyle, left: -8};
            default:
                return baseStyle;
        }
    };

    const handleMouseEnter = (position, type) => {
        setActiveHandle(`${position}-${type}`);
    };

    const handleMouseLeave = () => {
        setActiveHandle(null);
    };

    return (
        <div
            style={{
                width: 120,
                height: 120,
                padding: '10px',
                border: selected ? '3px solid #2196f3' :
                    isConnected ? '3px solid #ff9800' : data.style.border,
                borderRadius: '8px',
                background: selected ? '#e3f2fd' : data.style.background,
                textAlign: 'center',
                position: 'relative',
                boxShadow: selected ? '0 0 20px rgba(33, 150, 243, 0.3)' :
                    isConnected ? '0 0 20px rgba(255, 152, 0, 0.3)' : 'none',
                transition: 'all 0.3s ease',
                cursor: 'move',
            }}
            onDoubleClick={() => setShowLocationInput(!showLocationInput)}
        >
            {showLocationInput && (
                <LocationInput
                    nodeId={id}
                    nodeData={data}
                    onLocationUpdate={data.onLocationUpdate}
                />
            )}

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                position: 'relative',
                zIndex: 5,
            }}>
                <div style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: selected ? '#2196f3' :
                        isConnected ? '#ff9800' : '#333',
                    marginBottom: '4px',
                    transition: 'color 0.3s ease'
                }}>
                    {data.symbol}
                </div>
                <div style={{
                    fontSize: '12px',
                    color: selected ? '#2196f3' :
                        isConnected ? '#ff9800' : '#666',
                    fontWeight: '600',
                    transition: 'color 0.3s ease'
                }}>
                    {data.label}
                </div>

                {isConnected && (
                    <div style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: '#4caf50',
                        animation: 'pulse 1.5s infinite',
                    }} />
                )}

                {selected && (
                    <div style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: '#2196f3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        zIndex: 20,
                    }}>
                        ✓
                    </div>
                )}
            </div>

            {/* Location Indicator */}
            {(data.latitude || data.longitude) && !showLocationInput && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: '2px',
                        right: '2px',
                        width: '16px',
                        height: '16px',
                        background: '#4caf50',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '8px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        zIndex: 15,
                    }}
                    onClick={() => setShowLocationInput(true)}
                    title="Location set - double click to edit"
                >
                    📍
                </div>
            )}

            {/* Handles */}
            <Handle type="source" position={Position.Top} id="top-source"
                    style={getHandleStyle(Position.Top, 'source')}/>
            <Handle type="target" position={Position.Top} id="top-target"
                    style={getHandleStyle(Position.Top, 'target')}/>
            <Handle type="source" position={Position.Right} id="right-source"
                    style={getHandleStyle(Position.Right, 'source')}/>
            <Handle type="target" position={Position.Right} id="right-target"
                    style={getHandleStyle(Position.Right, 'target')}/>
            <Handle type="source" position={Position.Bottom} id="bottom-source"
                    style={getHandleStyle(Position.Bottom, 'source')}/>
            <Handle type="target" position={Position.Bottom} id="bottom-target"
                    style={getHandleStyle(Position.Bottom, 'target')}/>
            <Handle type="source" position={Position.Left} id="left-source"
                    style={getHandleStyle(Position.Left, 'source')}/>
            <Handle type="target" position={Position.Left} id="left-target"
                    style={getHandleStyle(Position.Left, 'target')}/>

            <style jsx>{`
                @keyframes pulse {
                    0% {
                        transform: scale(0.8);
                        opacity: 0.7;
                    }
                    50% {
                        transform: scale(1.2);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(0.8);
                        opacity: 0.7;
                    }
                }
            `}</style>
        </div>
    );
};

// --- Draggable Node Component for Side Panel ---
const DraggableNode = ({type, label, symbol, iconType, onDragStart}) => {
    const [isHovered, setIsHovered] = useState(false);

    const iconMap = {
        'resistor': <ResistorIcon/>,
        'capacitor': <CapacitorIcon/>,
        'inductor': <InductorIcon/>,
        'diode': <DiodeIcon/>,
        'transformer': <TransformerIcon/>,
        'ground': <GroundIcon/>,
        'measurement': <MeasurementIcon/>,
        'wire': <WireIcon/>,
        'bus': <BusIcon/>,
        'switch': <SwitchIcon/>,
        'load-point': <LoadPointIcon/>,
        'virtual-junction': <div style={{fontSize: '20px', fontWeight: 'bold'}}>⚬</div>,
        'end-point': <div style={{fontSize: '20px', fontWeight: 'bold'}}>●</div>,
        'feeding-point': <div style={{fontSize: '20px', fontWeight: 'bold'}}>⚡</div>,
        'virtual-load': <div style={{fontSize: '20px', fontWeight: 'bold'}}>ϴ</div>,
    };

    const iconComponent = iconMap[iconType] || <div style={{fontSize: '20px', fontWeight: 'bold'}}>{symbol}</div>;

    return (
        <div
            className="draggable-node"
            draggable
            onDragStart={(event) => onDragStart(event, type, label, symbol, iconType)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                padding: '12px 8px',
                margin: '6px 0',
                background: 'white',
                border: `2px solid ${isHovered ? '#ff9800' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: 'grab',
                textAlign: 'center',
                fontSize: '13px',
                fontWeight: '500',
                transition: 'all 0.2s ease',
                boxShadow: isHovered ? '0 4px 8px rgba(255,152,0,0.2)' : '0 2px 4px rgba(0,0,0,0.1)',
                transform: isHovered ? 'translateY(-2px)' : 'none',
            }}
        >
            <div style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#ff9800',
                marginBottom: '6px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '32px'
            }}>
                {iconComponent}
            </div>
            <div style={{ fontSize: '12px', color: '#666', fontWeight: '600', marginBottom: '2px' }}>
                {label}
            </div>
            <div style={{ fontSize: '10px', color: '#999' }}>
                {symbol}
            </div>
        </div>
    );
};

// --- Node Panel Component ---
const NodePanel = ({ onDragStart }) => {
    const [activeTab, setActiveTab] = useState('single');

    const tabs = [
        { id: 'single', label: 'Single Components' },
        {id: 'conductor', label: 'Conductors'},
        {id: 'virtual', label: 'Virtual Nodes'},
    ];

    const componentNodes = [
        {id: 'resistor', type: 'four-node-component', label: 'Resistor', symbol: 'R', icon: <ResistorIcon/>},
        {id: 'capacitor', type: 'four-node-component', label: 'Capacitor', symbol: 'C', icon: <CapacitorIcon/>},
        {id: 'inductor', type: 'four-node-component', label: 'Inductor', symbol: 'L', icon: <InductorIcon/>},
        {id: 'diode', type: 'four-node-component', label: 'Diode', symbol: 'D', icon: <DiodeIcon/>},
        {id: 'transformer', type: 'four-node-component', label: 'Transformer', symbol: 'T', icon: <TransformerIcon/>},
        {id: 'ground', type: 'four-node-component', label: 'Ground', symbol: 'GND', icon: <GroundIcon/>},
        {id: 'measurement', type: 'four-node-component', label: 'Measurement', symbol: 'M', icon: <MeasurementIcon/>},
    ];

    const conductorNodes = [
        {id: 'wire', type: 'four-node-component', label: 'Wire', symbol: '---', icon: <WireIcon/>},
        {id: 'bus', type: 'four-node-component', label: 'Bus', symbol: 'BUS', icon: <BusIcon/>},
        {id: 'switch', type: 'four-node-component', label: 'Switch', symbol: 'SW', icon: <SwitchIcon/>},
        {id: 'load-point', type: 'four-node-component', label: 'Load Point', symbol: 'LP', icon: <LoadPointIcon/>},
    ];

    const virtualNodes = [
        {
            id: 'virtual-junction',
            type: 'four-node-component',
            label: 'Virtual Junction',
            symbol: 'VJ',
            iconType: 'virtual-junction'
        },
        {id: 'end-point', type: 'four-node-component', label: 'End Point', symbol: 'EP', iconType: 'end-point'},
        {
            id: 'feeding-point',
            type: 'four-node-component',
            label: 'Feeding Point',
            symbol: 'FP',
            iconType: 'feeding-point'
        },
        {
            id: 'virtual-load',
            type: 'four-node-component',
            label: 'Virtual Load',
            symbol: 'VL',
            iconType: 'virtual-load'
        },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'single':
                return (
                    <div>
                        <h4 style={{
                            margin: '16px 0 10px 0',
                            color: '#e65100',
                            fontSize: '14px',
                            fontWeight: '600',
                            padding: '8px 12px',
                            background: '#fff3e0',
                            borderRadius: '6px',
                            borderLeft: '4px solid #ff9800'
                        }}>
                            Components
                        </h4>
                        {componentNodes.map((node) => (
                            <DraggableNode
                                key={node.id}
                                type={node.type}
                                label={node.label}
                                symbol={node.symbol}
                                iconType={node.label.toLowerCase().replace(/\s+/g, '-')}
                                onDragStart={onDragStart}
                            />
                        ))}
                    </div>
                );

            case 'conductor':
                return (
                    <div>
                        <h4 style={{
                            margin: '16px 0 10px 0',
                            color: '#1565c0',
                            fontSize: '14px',
                            fontWeight: '600',
                            padding: '8px 12px',
                            background: '#e3f2fd',
                            borderRadius: '6px',
                            borderLeft: '4px solid #2196f3'
                        }}>
                            Conductors
                        </h4>
                        {conductorNodes.map((node) => (
                            <DraggableNode
                                key={node.id}
                                type={node.type}
                                label={node.label}
                                symbol={node.symbol}
                                icon={node.icon}
                                onDragStart={onDragStart}
                            />
                        ))}
                    </div>
                );

            case 'virtual':
                return (
                    <div>
                        <h4 style={{
                            margin: '16px 0 10px 0',
                            color: '#2e7d32',
                            fontSize: '14px',
                            fontWeight: '600',
                            padding: '8px 12px',
                            background: '#e8f5e8',
                            borderRadius: '6px',
                            borderLeft: '4px solid #4caf50'
                        }}>
                            Virtual Nodes
                        </h4>
                        {virtualNodes.map((node) => (
                            <DraggableNode
                                key={node.id}
                                type={node.type}
                                label={node.label}
                                symbol={node.symbol}
                                icon={node.icon}
                                onDragStart={onDragStart}
                            />
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div style={{
            width: '300px',
            height: '100%',
            background: 'white',
            borderLeft: '1px solid #e0e0e0',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '-2px 0 10px rgba(0,0,0,0.1)',
        }}>
            {/* Settings Header */}
            <div style={{
                padding: '16px',
                background: 'linear-gradient(135deg, #616161 0%, #424242 100%)',
                color: 'white',
                fontWeight: '600',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderBottom: '1px solid #e0e0e0',
            }}>
                <SettingsIcon />
                Modeling Tools
            </div>

            {/* Tabs */}
            <div style={{
                display: 'flex',
                borderBottom: '1px solid #e0e0e0',
                background: '#f5f5f5',
            }}>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            flex: 1,
                            padding: '12px 8px',
                            border: 'none',
                            background: activeTab === tab.id ?
                                'linear-gradient(135deg, #ffb74d 0%, #ff9800 100%)' : '#f5f5f5',
                            color: activeTab === tab.id ? 'white' : '#666',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '600',
                            transition: 'all 0.3s ease',
                            borderRadius: activeTab === tab.id ? '0' : '0',
                            boxShadow: activeTab === tab.id ? 'inset 0 -2px 0 #e65100' : 'none',
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div style={{
                flex: 1,
                padding: '16px',
                overflowY: 'auto',
                background: '#fafafa',
            }}>
                {renderTabContent()}
            </div>
        </div>
    );
};

// --- FlowWithProvider Component ---
let idCount = 0;
const getId = () => `dndnode_${idCount++}`;

const FlowWithProvider = () => {
    const nodeTypes = useMemo(() => ({
        'four-node-component': FourNodeComponent,
    }), []);

    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNodes, setSelectedNodes] = useState([]);
    const [connectionStatus, setConnectionStatus] = useState('');
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const navigate = useNavigate();
    const flowContainerRef = useRef(null);

    const onConnect = useCallback(
        (params) => {
            if (params.source === params.target) {
                setConnectionStatus('Cannot connect a node to itself');
                setTimeout(() => setConnectionStatus(''), 3000);
                return;
            }

            const newEdge = {
                ...params,
                id: `edge_${params.source}_${params.target}_${Date.now()}`,
                type: 'smoothstep',
                animated: true,
                style: { stroke: '#ff9800', strokeWidth: 3 },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: '#ff9800',
                    width: 20,
                    height: 20,
                },
            };

            setEdges((eds) => addEdge(newEdge, eds));
            const sourceNode = nodes.find(n => n.id === params.source);
            const targetNode = nodes.find(n => n.id === params.target);
            setConnectionStatus(`Connected ${sourceNode?.data?.label} → ${targetNode?.data?.label}`);
            setTimeout(() => setConnectionStatus(''), 3000);
        },
        [setEdges, nodes]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDragStart = (event, nodeType, label, symbol, icon) => {
        event.dataTransfer.setData('application/reactflow', JSON.stringify({
            type: 'four-node-component',
            label: label,
            symbol: symbol,
            iconType: label.toLowerCase().replace(/\s+/g, '-')
        }));
        event.dataTransfer.effectAllowed = 'move';
    };

    const onDrop = useCallback((event) => {
        event.preventDefault();
        if (!reactFlowInstance) return;

        const dataString = event.dataTransfer.getData('application/reactflow');
        if (!dataString) return;

        const nodeData = JSON.parse(dataString);
        const position = reactFlowInstance.screenToFlowPosition({
            x: event.clientX,
            y: event.clientY,
        });

        // Determine node style based on category
        let nodeStyle = {background: '#fff', border: '2px solid #ccc'};
        let iconComponent = <div style={{fontSize: '20px', fontWeight: 'bold'}}>{nodeData.symbol}</div>;

        const iconMap = {
            'resistor': <ResistorIcon/>,
            'capacitor': <CapacitorIcon/>,
            'inductor': <InductorIcon/>,
            'diode': <DiodeIcon/>,
            'transformer': <TransformerIcon/>,
            'ground': <GroundIcon/>,
            'measurement': <MeasurementIcon/>,
            'wire': <WireIcon/>,
            'bus': <BusIcon/>,
            'switch': <SwitchIcon/>,
            'load-point': <LoadPointIcon/>,
        };

        if (iconMap[nodeData.iconType]) {
            iconComponent = iconMap[nodeData.iconType];
        }

        // Component nodes
        if (['Resistor', 'Capacitor', 'Inductor', 'Diode', 'Transformer', 'Ground', 'Measurement'].includes(nodeData.label)) {
            nodeStyle = {background: '#fff3e0', border: '2px solid #ffb74d'};
        }
        // Conductor nodes
        else if (['Wire', 'Bus', 'Switch', 'Load Point'].includes(nodeData.label)) {
            nodeStyle = {background: '#e3f2fd', border: '2px solid #90caf9'};
        }
        // Virtual nodes
        else if (['Virtual Junction', 'End Point', 'Feeding Point', 'Virtual Load'].includes(nodeData.label)) {
            nodeStyle = {background: '#e8f5e8', border: '2px solid #4caf50'};
        }

        const newNode = {
            id: getId(),
            type: nodeData.type,
            position,
            data: {
                label: nodeData.label,
                symbol: nodeData.symbol,
                style: nodeStyle,
                icon: iconComponent,
                // Add empty location fields
                latitude: null,
                longitude: null,
                // Add function to update location
                onLocationUpdate: (nodeId, location) => {
                    setNodes((nds) => nds.map((node) => {
                        if (node.id === nodeId) {
                            return {
                                ...node,
                                data: {
                                    ...node.data,
                                    ...location
                                }
                            };
                        }
                        return node;
                    }));
                }
            },
            style: {
                width: 120,
                height: 120,
            },
        };

        setNodes((nds) => nds.concat(newNode));
    }, [reactFlowInstance, setNodes]);

    const onNodeDelete = useCallback(
        (deleted) => {
            const nodeIds = deleted.map((n) => n.id);
            setEdges((eds) => eds.filter(e =>
                !nodeIds.includes(e.source) && !nodeIds.includes(e.target)
            ));
        },
        [setEdges]
    );

    const autoConnectNodes = () => {
        if (selectedNodes.length !== 2) {
            setConnectionStatus('Please select exactly 2 nodes to connect');
            setTimeout(() => setConnectionStatus(''), 3000);
            return;
        }

        const [node1, node2] = selectedNodes;

        const edge = {
            id: `auto_edge_${node1.id}_${node2.id}_${Date.now()}`,
            source: node1.id,
            target: node2.id,
            sourceHandle: 'right-source',
            targetHandle: 'left-target',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#4caf50', strokeWidth: 3 },
            markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#4caf50',
                width: 20,
                height: 20,
            },
        };

        setEdges((eds) => addEdge(edge, eds));
        setConnectionStatus(`Auto-connected ${node1.data?.label} → ${node2.data?.label}`);
        setTimeout(() => setConnectionStatus(''), 3000);
    };

    const handleStartGeoNodeProcess = async () => {
        console.log('Starting Geo Node Process');

        // Check if all nodes have location data
        const nodesWithoutLocation = nodes.filter(node =>
            node.data.latitude === null || node.data.longitude === null
        );

        if (nodesWithoutLocation.length > 0) {
            const nodeNames = nodesWithoutLocation.map(node => node.data.label).join(', ');
            setConnectionStatus(`Please set location for: ${nodeNames}`);
            setTimeout(() => setConnectionStatus(''), 4000);
            return;
        }

        // Capture screenshot of the diagram
        let diagramScreenshot = null;
        if (flowContainerRef.current) {
            try {
                const canvas = await html2canvas(flowContainerRef.current, {
                    backgroundColor: '#f5f5f5',
                    scale: 0.8,
                    useCORS: true,
                    logging: false,
                });
                diagramScreenshot = canvas.toDataURL('image/png');
            } catch (error) {
                console.error('Failed to capture screenshot:', error);
            }
        }

        // Prepare comprehensive JSON data
        const diagramData = {
            metadata: {
                timestamp: new Date().toISOString(),
                diagramName: "Electrical Network Diagram",
                version: "1.0",
                description: "Geo-referenced electrical network diagram with components",
                totalComponents: nodes.length,
                totalConnections: edges.length
            },
            circuitDiagram: {
                nodes: nodes.map(node => ({
                    id: node.id,
                    type: node.type,
                    component: {
                        label: node.data.label,
                        symbol: node.data.symbol,
                        category: getComponentCategory(node.data.label)
                    },
                    position: {
                        x: Math.round(node.position.x),
                        y: Math.round(node.position.y),
                        unit: "pixels"
                    },
                    geographicalLocation: {
                        latitude: node.data.latitude,
                        longitude: node.data.longitude,
                        coordinateSystem: "WGS84"
                    },
                    electricalProperties: getDefaultElectricalProperties(node.data.label),
                    metadata: {
                        created: new Date().toISOString(),
                        lastModified: new Date().toISOString(),
                        isConnected: edges.some(edge => edge.source === node.id || edge.target === node.id),
                        style: node.data.style
                    }
                })),
                edges: edges.map(edge => ({
                    id: edge.id,
                    connection: {
                        source: edge.source,
                        target: edge.target,
                        sourceNodeLabel: nodes.find(n => n.id === edge.source)?.data?.label || 'Unknown',
                        targetNodeLabel: nodes.find(n => n.id === edge.target)?.data?.label || 'Unknown'
                    },
                    electricalProperties: {
                        connectionType: "conductive",
                        resistance: 0.001, // Default low resistance
                        currentCapacity: 100 // Amps
                    },
                    geographicalPath: calculateGeographicalPath(
                        nodes.find(n => n.id === edge.source),
                        nodes.find(n => n.id === edge.target)
                    ),
                    visualProperties: {
                        style: edge.style,
                        animated: edge.animated,
                        type: edge.type,
                        markerEnd: edge.markerEnd
                    }
                }))
            },
            networkAnalysis: {
                connectivity: {
                    startNodes: nodes.filter(n =>
                        edges.some(e => e.source === n.id) &&
                        !edges.some(e => e.target === n.id)
                    ).map(n => ({
                        id: n.id,
                        label: n.data?.label,
                        location: { lat: n.data.latitude, lng: n.data.longitude }
                    })),
                    endNodes: nodes.filter(n =>
                        edges.some(e => e.target === n.id) &&
                        !edges.some(e => e.source === n.id)
                    ).map(n => ({
                        id: n.id,
                        label: n.data?.label,
                        location: { lat: n.data.latitude, lng: n.data.longitude }
                    })),
                    intermediateNodes: nodes.filter(n =>
                        edges.some(e => e.target === n.id) &&
                        edges.some(e => e.source === n.id)
                    ).map(n => ({
                        id: n.id,
                        label: n.data?.label,
                        location: { lat: n.data.latitude, lng: n.data.longitude }
                    }))
                },
                statistics: {
                    totalNodes: nodes.length,
                    totalConnections: edges.length,
                    connectedNodes: nodes.filter(n => edges.some(e => e.source === n.id || e.target === n.id)).length,
                    isolatedNodes: nodes.filter(n => !edges.some(e => e.source === n.id || e.target === n.id)).length,
                    averageConnectionsPerNode: edges.length / Math.max(nodes.length, 1)
                },
                geographicalBounds: calculateGeographicalBounds(nodes)
            },
            visualization: {
                screenshot: diagramScreenshot,
                viewport: {
                    center: { x: 0, y: 0 },
                    zoom: 1
                }
            },
            exportInfo: {
                format: "GeoJSON-compatible",
                coordinateReferenceSystem: "EPSG:4326",
                units: {
                    distance: "meters",
                    position: "pixels"
                }
            }
        };

        console.log('Diagram data prepared:', diagramData);
        console.log('JSON Structure:', JSON.stringify(diagramData, null, 2));

        // Navigate to Geo Node Setup page with data
        navigate('/geo-node-setup', { state: { diagramData } });
    };

    // Helper functions for JSON preparation
    const getComponentCategory = (label) => {
        if (['Resistor', 'Capacitor', 'Inductor', 'Diode', 'Transformer', 'Ground', 'Measurement'].includes(label)) {
            return 'Component';
        } else if (['Wire', 'Bus', 'Switch', 'Load Point'].includes(label)) {
            return 'Conductor';
        } else if (['Virtual Junction', 'End Point', 'Feeding Point', 'Virtual Load'].includes(label)) {
            return 'Virtual';
        }
        return 'Other';
    };

    const getDefaultElectricalProperties = (label) => {
        const defaults = {
            'Resistor': { resistance: 1000, unit: 'Ω', powerRating: 1 },
            'Capacitor': { capacitance: 0.000001, unit: 'F', voltageRating: 50 },
            'Inductor': { inductance: 0.001, unit: 'H', currentRating: 5 },
            'Diode': { forwardVoltage: 0.7, unit: 'V', maxCurrent: 1 },
            'Transformer': { turnsRatio: 1, unit: 'ratio', powerRating: 100 },
            'Ground': { potential: 0, unit: 'V', type: 'earth' },
            'Wire': { resistance: 0.001, unit: 'Ω/m', currentCapacity: 100 },
            'Bus': { resistance: 0.0001, unit: 'Ω/m', currentCapacity: 1000 },
            'Switch': { state: 'open', unit: 'boolean', voltageRating: 240 },
            'Load Point': { power: 1000, unit: 'W', voltage: 240 },
            'Virtual Junction': { type: 'junction', unit: 'node' },
            'End Point': { type: 'termination', unit: 'node' },
            'Feeding Point': { type: 'source', unit: 'node', voltage: 240 },
            'Virtual Load': { type: 'load', unit: 'node', power: 0 }
        };
        return defaults[label] || { type: 'generic', unit: 'N/A' };
    };

    const calculateGeographicalPath = (sourceNode, targetNode) => {
        if (!sourceNode || !targetNode) return null;

        return {
            type: "LineString",
            coordinates: [
                [sourceNode.data.longitude, sourceNode.data.latitude],
                [targetNode.data.longitude, targetNode.data.latitude]
            ],
            distance: calculateDistance(
                sourceNode.data.latitude, sourceNode.data.longitude,
                targetNode.data.latitude, targetNode.data.longitude
            )
        };
    };

    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        // Simple distance calculation (Haversine formula simplified)
        const R = 6371000; // Earth's radius in meters
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    };

    const calculateGeographicalBounds = (nodes) => {
        if (nodes.length === 0) return null;

        const lats = nodes.map(n => n.data.latitude).filter(lat => lat !== null);
        const lngs = nodes.map(n => n.data.longitude).filter(lng => lng !== null);

        if (lats.length === 0 || lngs.length === 0) return null;

        return {
            minLat: Math.min(...lats),
            maxLat: Math.max(...lats),
            minLng: Math.min(...lngs),
            maxLng: Math.max(...lngs),
            center: {
                lat: (Math.min(...lats) + Math.max(...lats)) / 2,
                lng: (Math.min(...lngs) + Math.max(...lngs)) / 2
            }
        };
    };

    const handleCancel = () => {
        console.log('Canceling process');
        setSelectedNodes([]);
        setConnectionStatus('');
    };

    const clearAllConnections = () => {
        setEdges([]);
        setConnectionStatus('All connections cleared');
        setTimeout(() => setConnectionStatus(''), 3000);
    };

    const visualizeCircuitPath = () => {
        if (edges.length === 0) {
            setConnectionStatus('No connections to visualize');
            setTimeout(() => setConnectionStatus(''), 3000);
            return;
        }

        const startNodes = nodes.filter(node =>
            edges.some(edge => edge.source === node.id) &&
            !edges.some(edge => edge.target === node.id)
        );

        const endNodes = nodes.filter(node =>
            edges.some(edge => edge.target === node.id) &&
            !edges.some(edge => edge.source === node.id)
        );

        if (startNodes.length > 0 && endNodes.length > 0) {
            setConnectionStatus(`Circuit path: ${startNodes.length} start node(s) → ${endNodes.length} end node(s)`);
        } else {
            setConnectionStatus('Cannot determine start/end nodes. Check connections.');
        }

        setTimeout(() => setConnectionStatus(''), 4000);
    };

    const manualConnect = useCallback(() => {
        if (selectedNodes.length !== 2) {
            setConnectionStatus('Please select exactly 2 nodes first');
            setTimeout(() => setConnectionStatus(''), 3000);
            return;
        }

        const [sourceNode, targetNode] = selectedNodes;

        const edge = {
            id: `manual_edge_${sourceNode.id}_${targetNode.id}_${Date.now()}`,
            source: sourceNode.id,
            target: targetNode.id,
            sourceHandle: 'right-source',
            targetHandle: 'left-target',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#2196f3', strokeWidth: 3 },
            markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#2196f3',
                width: 20,
                height: 20,
            },
        };

        setEdges((eds) => addEdge(edge, eds));
        setConnectionStatus(`Manually connected ${sourceNode.data?.label} → ${targetNode.data?.label}`);
        setTimeout(() => setConnectionStatus(''), 3000);
    }, [selectedNodes, setEdges]);

    const onSelectionChange = useCallback(({ nodes: selectedNodes }) => {
        console.log('Selected nodes:', selectedNodes);
        setSelectedNodes(selectedNodes);

        if (selectedNodes.length === 2) {
            setConnectionStatus('Two nodes selected. Click Auto-Connect button or drag from handle of one node to another.');
            setTimeout(() => setConnectionStatus(''), 4000);
        } else if (selectedNodes.length > 2) {
            setConnectionStatus(`${selectedNodes.length} nodes selected. Select only 2 for auto-connect.`);
            setTimeout(() => setConnectionStatus(''), 3000);
        }
    }, []);

    const clearAllNodes = () => {
        setNodes([]);
        setEdges([]);
        setSelectedNodes([]);
        setConnectionStatus('All nodes and connections cleared');
        setTimeout(() => setConnectionStatus(''), 3000);
    };

    // Check for nodes without location
    const nodesWithoutLocation = nodes.filter(node =>
        node.data.latitude === null || node.data.longitude === null
    );

    return (
        <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Top Header Bar */}
            <div style={{
                padding: '12px 20px',
                background: 'white',
                borderBottom: '1px solid #e0e0e0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                gap: '12px',
            }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button
                        onClick={handleCancel}
                        style={{
                            padding: '10px 16px',
                            background: 'white',
                            borderRadius: '30px',
                            color: '#333',
                            border: '1px solid #ccc',
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#f5f5f5';
                            e.target.style.borderColor = '#ff5722';
                            e.target.style.color = '#ff5722';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'white';
                            e.target.style.borderColor = '#e0e0e0';
                            e.target.style.color = '#666';
                        }}
                    >
                        <CancelIcon />
                        Cancel
                    </button>

                    <button
                        onClick={handleStartGeoNodeProcess}
                        disabled={nodesWithoutLocation.length > 0}
                        style={{
                            padding: '12px 20px',
                            backgroundColor: nodesWithoutLocation.length > 0 ? '#ccc' : "#ff9800",
                            borderRadius: '30px',
                            color: 'white',
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: nodesWithoutLocation.length > 0 ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            boxShadow: nodesWithoutLocation.length > 0 ? 'none' : '0 2px 8px rgba(255,152,0,0.3)',
                            transition: 'all 0.2s ease',
                            opacity: nodesWithoutLocation.length > 0 ? 0.6 : 1,
                        }}
                        onMouseEnter={(e) => {
                            if (nodesWithoutLocation.length === 0) {
                                e.target.style.transform = 'translateY(-1px)';
                                e.target.style.boxShadow = '0 4px 12px rgba(255,152,0,0.4)';
                                e.target.style.backgroundColor = '#e68900';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (nodesWithoutLocation.length === 0) {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 2px 8px rgba(255,152,0,0.3)';
                                e.target.style.backgroundColor = '#ff9800';
                            }
                        }}
                        title={nodesWithoutLocation.length > 0 ?
                            `Set location for ${nodesWithoutLocation.length} node(s) first` :
                            "Start Geo Node Process"}
                    >
                        Start Geo Node Process
                        <ArrowRightIcon />
                    </button>
                </div>

                {/* Connection Controls */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{
                        padding: '8px 12px',
                        background: '#f5f5f5',
                        borderRadius: '6px',
                        fontSize: '12px',
                        color: '#666',
                        fontWeight: '500',
                    }}>
                        {selectedNodes.length} node(s) selected
                    </div>

                    <button
                        onClick={autoConnectNodes}
                        disabled={selectedNodes.length !== 2}
                        style={{
                            padding: '8px 16px',
                            background: selectedNodes.length === 2 ? '#4caf50' : '#ccc',
                            borderRadius: '30px',
                            color: 'white',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: selectedNodes.length === 2 ? 'pointer' : 'not-allowed',
                            opacity: selectedNodes.length === 2 ? 1 : 0.6,
                        }}
                    >
                        Auto-Connect
                    </button>

                    <button
                        onClick={manualConnect}
                        disabled={selectedNodes.length !== 2}
                        style={{
                            padding: '8px 16px',
                            background: selectedNodes.length === 2 ? '#2196f3' : '#ccc',
                            borderRadius: '30px',
                            color: 'white',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: selectedNodes.length === 2 ? 'pointer' : 'not-allowed',
                            opacity: selectedNodes.length === 2 ? 1 : 0.6,
                        }}
                    >
                        Manual Connect
                    </button>

                    <button
                        onClick={clearAllConnections}
                        style={{
                            padding: '8px 16px',
                            background: '#ff5722',
                            borderRadius: '30px',
                            color: 'white',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: 'pointer',
                        }}
                    >
                        Clear Connections
                    </button>

                    <button
                        onClick={clearAllNodes}
                        style={{
                            padding: '8px 16px',
                            background: '#9c27b0',
                            borderRadius: '30px',
                            color: 'white',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: 'pointer',
                        }}
                    >
                        Clear All
                    </button>

                    <button
                        onClick={visualizeCircuitPath}
                        style={{
                            padding: '8px 16px',
                            background: '#607d8b',
                            borderRadius: '30px',
                            color: 'white',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: 'pointer',
                        }}
                    >
                        Visualize Path
                    </button>
                </div>
            </div>

            {/* Connection Status Bar */}
            {connectionStatus && (
                <div style={{
                    padding: '8px 20px',
                    background: '#ff9800',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    textAlign: 'center',
                    animation: 'slideDown 0.3s ease',
                }}>
                    {connectionStatus}
                    <style jsx>{`
                        @keyframes slideDown {
                            from {
                                transform: translateY(-100%);
                                opacity: 0;
                            }
                            to {
                                transform: translateY(0);
                                opacity: 1;
                            }
                        }
                    `}</style>
                </div>
            )}

            {/* Location Status Bar */}
            {nodesWithoutLocation.length > 0 && (
                <div style={{
                    padding: '8px 20px',
                    background: '#ff5722',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    textAlign: 'center',
                    animation: 'slideDown 0.3s ease',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                }}>
                    <span>📍</span>
                    <span><strong>{nodesWithoutLocation.length} node(s) need location data:</strong> Double-click on nodes to set latitude & longitude</span>
                    <span>📍</span>
                </div>
            )}

            {/* Connection Instructions */}
            <div style={{
                padding: '6px 20px',
                background: '#e3f2fd',
                color: '#1565c0',
                fontSize: '12px',
                fontWeight: '500',
                borderBottom: '1px solid #bbdefb',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '20px',
                flexWrap: 'wrap',
            }}>
                <span>📍 <strong>Set Location:</strong> Double-click on any node to set latitude & longitude</span>
                <span>🔗 <strong>Connect Nodes:</strong> Drag from a handle (circle) of one node to another</span>
                <span>🎯 <strong>Auto-connect:</strong> Select 2 nodes, click Auto-Connect button</span>
            </div>

            {/* Main Content Area */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                {/* Main Flow Area with ref for screenshot */}
                <div style={{flex: 1, position: 'relative'}} ref={flowContainerRef}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onInit={setReactFlowInstance}
                        onDragOver={onDragOver}
                        onDrop={onDrop}
                        onNodesDelete={onNodeDelete}
                        nodeTypes={nodeTypes}
                        onSelectionChange={onSelectionChange}
                        deleteKeyCode={['Delete', 'Backspace']}
                        selectNodesOnDrag={false}
                        nodesDraggable={true}
                        nodesConnectable={true}
                        elementsSelectable={true}
                        connectionMode="loose"
                        connectionLineStyle={{ stroke: '#ff9800', strokeWidth: 2 }}
                        connectionLineType="smoothstep"
                        snapToGrid={true}
                        snapGrid={[15, 15]}
                        fitView
                    >
                        <Controls
                            showInteractive={true}
                            position="bottom-left"
                        />
                        <MiniMap
                            nodeColor={(node) => {
                                const style = node.data?.style;
                                if (style?.background) {
                                    if (style.background.includes('fff3e0')) return '#ffb74d';
                                    if (style.background.includes('e3f2fd')) return '#90caf9';
                                    if (style.background.includes('e8f5e8')) return '#4caf50';
                                }
                                return '#ccc';
                            }}
                            style={{
                                backgroundColor: 'rgba(255,255,255,0.9)',
                                border: '2px solid #e0e0e0'
                            }}
                        />
                        <Background
                            variant="dots"
                            gap={12}
                            size={1}
                            color="#e0e0e0"
                        />
                    </ReactFlow>

                    {/* Connection & Location Info Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(255,255,255,0.95)',
                        padding: '12px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        border: '1px solid #e0e0e0',
                        fontSize: '12px',
                        color: '#666',
                        maxWidth: '280px',
                        zIndex: 10,
                    }}>
                        <div style={{ fontWeight: '600', marginBottom: '8px', color: '#ff9800', fontSize: '14px' }}>
                            Circuit & Location Info
                        </div>

                        <div style={{ marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #eee' }}>
                            <div><strong>Total Nodes:</strong> {nodes.length}</div>
                            <div><strong>Total Connections:</strong> {edges.length}</div>
                            <div><strong>Selected Nodes:</strong> {selectedNodes.length}</div>
                        </div>

                        <div style={{ marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #eee' }}>
                            <div style={{ fontWeight: '600', color: nodesWithoutLocation.length > 0 ? '#ff5722' : '#4caf50', marginBottom: '4px' }}>
                                📍 Location Status:
                            </div>
                            <div style={{ fontSize: '11px' }}>
                                {nodesWithoutLocation.length === 0 ? (
                                    <span style={{ color: '#4caf50', fontWeight: '600' }}>✓ All nodes have location data</span>
                                ) : (
                                    <span style={{ color: '#ff5722' }}>
                                        {nodesWithoutLocation.length} node(s) need location
                                    </span>
                                )}
                            </div>
                            <div style={{ fontSize: '11px', marginTop: '4px' }}>
                                Nodes with location: {nodes.length - nodesWithoutLocation.length} / {nodes.length}
                            </div>
                        </div>

                        {selectedNodes.length > 0 && (
                            <div style={{ marginBottom: '8px' }}>
                                <div style={{ fontWeight: '600', marginBottom: '4px', color: '#2196f3' }}>
                                    Selected Nodes:
                                </div>
                                {selectedNodes.map((node, index) => (
                                    <div key={node.id} style={{ fontSize: '11px', marginBottom: '3px', padding: '3px',
                                        background: node.data.latitude && node.data.longitude ? '#e8f5e8' : '#ffebee',
                                        borderRadius: '3px' }}>
                                        {index + 1}. {node.data?.label}
                                        {node.data.latitude && node.data.longitude ? (
                                            <span style={{ color: '#4caf50', fontSize: '10px', marginLeft: '8px' }}>
                                                ({node.data.latitude.toFixed(4)}, {node.data.longitude.toFixed(4)})
                                            </span>
                                        ) : (
                                            <span style={{ color: '#ff5722', fontSize: '10px', marginLeft: '8px' }}>
                                                (No location)
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {edges.length > 0 && (
                            <div>
                                <div style={{ fontWeight: '600', color: '#9c27b0', marginBottom: '4px' }}>
                                    Network Analysis:
                                </div>
                                <div style={{ fontSize: '11px' }}>
                                    <div>Start Nodes: {
                                        nodes.filter(n =>
                                            edges.some(e => e.source === n.id) &&
                                            !edges.some(e => e.target === n.id)
                                        ).map(n => n.data?.label).join(', ') || 'None'
                                    }</div>
                                    <div>End Nodes: {
                                        nodes.filter(n =>
                                            edges.some(e => e.target === n.id) &&
                                            !edges.some(e => e.source === n.id)
                                        ).map(n => n.data?.label).join(', ') || 'None'
                                    }</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side Panel */}
                <NodePanel onDragStart={onDragStart} />
            </div>
        </div>
    );
};

// Main Component
function GeoDrawing() {
    return (
        <ReactFlowProvider>
            <FlowWithProvider />
        </ReactFlowProvider>
    );
}

export default GeoDrawing;