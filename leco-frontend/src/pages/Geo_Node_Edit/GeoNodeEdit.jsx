import React, { useState, useRef, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ReactFlow, {
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    useReactFlow,
    ReactFlowProvider,
    MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import FilterField from '../../components/FilterField/FilterField';
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
import {
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Avatar,
    Menu,
    MenuItem,
    Paper,
    Divider,
    Card,
    CardContent,
    Button
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import ArrowRightRoundedIcon from '@mui/icons-material/ArrowRightRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import ZoomInOutlinedIcon from '@mui/icons-material/ZoomInOutlined';
import ZoomOutOutlinedIcon from '@mui/icons-material/ZoomOutOutlined';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import MinimizeIcon from '@mui/icons-material/Minimize';
import MaximizeIcon from '@mui/icons-material/Maximize';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import "./GeoNodeEdit.scss";

const drawerWidth = 240;

// Custom Controls with Material UI Icons positioned in bottom left of the CARD
const CustomControls = () => {
    const { zoomIn, zoomOut, fitView } = useReactFlow();

    return (
        <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
        }}>
            <button
                style={{
                    width: '40px',
                    height: '40px',
                    background: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
                onClick={() => fitView()}
                type="button"
            >
                <FileDownloadOutlinedIcon style={{ fontSize: '20px', color: '#666' }} />
            </button>
            <button
                style={{
                    width: '40px',
                    height: '40px',
                    background: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
                onClick={() => zoomIn()}
                type="button"
            >
                <ZoomInOutlinedIcon style={{ fontSize: '20px', color: '#666' }} />
            </button>
            <button
                style={{
                    width: '40px',
                    height: '40px',
                    background: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
                onClick={() => zoomOut()}
                type="button"
            >
                <ZoomOutOutlinedIcon style={{ fontSize: '20px', color: '#666' }} />
            </button>
            <button
                style={{
                    width: '40px',
                    height: '40px',
                    background: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
                onClick={() => {
                    // Fullscreen for the React Flow container only
                    const flowContainer = document.querySelector('.react-flow-wrapper');
                    if (flowContainer) {
                        if (document.fullscreenElement) {
                            document.exitFullscreen();
                        } else {
                            flowContainer.requestFullscreen();
                        }
                    }
                }}
                type="button"
            >
                <FullscreenRoundedIcon style={{ fontSize: '20px', color: '#666' }} />
            </button>
        </div>
    );
};

// Define empty nodeTypes and edgeTypes outside component to fix React Flow warning
const nodeTypes = {};
const edgeTypes = {};

// React Flow Component
const ReactFlowComponent = () => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const reactFlowWrapper = useRef(null);

    const onConnect = (params) => setEdges((eds) => addEdge(params, eds));

    return (
        <div
            ref={reactFlowWrapper}
            className="react-flow-wrapper"
            style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                minHeight: '400px'
            }}
        >
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onInit={setReactFlowInstance}
                fitView
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
            >
                <Background variant="dots" gap={12} size={1} />
                <MiniMap
                    style={{
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        border: '2px solid #e0e0e0'
                    }}
                />
            </ReactFlow>
            <CustomControls />
        </div>
    );
};

export default function GeoNodeEdit() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    // State for filter fields
    const [startNode, setStartNode] = useState("");
    const [endNode, setEndNode] = useState("");
    const [leftPoles, setLeftPoles] = useState(["Pole 01", "Pole 02", "Pole 03", "Pole 04", "Pole 05"]);
    const [rightPoles, setRightPoles] = useState(["Pole 10", "Pole 09", "Pole 08", "Pole 06", "Pole 10"]);
    const [selectedLeftPoles, setSelectedLeftPoles] = useState([]);
    const [selectedRightPoles, setSelectedRightPoles] = useState([]);

    const handleBack = () => {
        console.log("Back button clicked");
        // Navigate back
    };

    const handleNext = () => {
        console.log("Next button clicked");
        // Navigate next
    };

    const handleStartNodeChange = (e) => {
        console.log('Start Node changed:', e.target.value);
        setStartNode(e.target.value);
    };

    const handleEndNodeChange = (e) => {
        console.log('End Node changed:', e.target.value);
        setEndNode(e.target.value);
    };

    const handleLeftPoleSelect = (pole) => {
        console.log('Left pole selected:', pole);
        setSelectedLeftPoles(prev =>
            prev.includes(pole)
                ? prev.filter(p => p !== pole)
                : [...prev, pole]
        );
    };

    const handleRightPoleSelect = (pole) => {
        console.log('Right pole selected:', pole);
        setSelectedRightPoles(prev =>
            prev.includes(pole)
                ? prev.filter(p => p !== pole)
                : [...prev, pole]
        );
    };

    const handleTransferRight = () => {
        if (selectedLeftPoles.length === 0) return;

        const newLeftPoles = leftPoles.filter(pole => !selectedLeftPoles.includes(pole));
        const newRightPoles = [...rightPoles, ...selectedLeftPoles];

        setLeftPoles(newLeftPoles);
        setRightPoles(newRightPoles);
        setSelectedLeftPoles([]);
    };

    const handleTransferLeft = () => {
        if (selectedRightPoles.length === 0) return;

        const newRightPoles = rightPoles.filter(pole => !selectedRightPoles.includes(pole));
        const newLeftPoles = [...leftPoles, ...selectedRightPoles];

        setRightPoles(newRightPoles);
        setLeftPoles(newLeftPoles);
        setSelectedRightPoles([]);
    };

    const handleTransferAllRight = () => {
        const newRightPoles = [...rightPoles, ...leftPoles];
        setRightPoles(newRightPoles);
        setLeftPoles([]);
        setSelectedLeftPoles([]);
    };

    const handleTransferAllLeft = () => {
        const newLeftPoles = [...leftPoles, ...rightPoles];
        setLeftPoles(newLeftPoles);
        setRightPoles([]);
        setSelectedRightPoles([]);
    };

    const navigate = useNavigate();

    const handleProcess = () => {
        navigate("/diagram-edit");
    };

    return (
        <Box className="geo-node-edit-container">
            <Sidebar open={open} toggleDrawer={toggleDrawer} />

            <AppBar
                position="fixed"
                elevation={1}
                className={`app-bar ${open ? "app-bar-open" : "app-bar-closed"}`}
                sx={{
                    bgcolor: "background.paper",
                    color: "text.primary",
                }}
            >
                <Toolbar className="toolbar">
                    <IconButton
                        edge="start"
                        onClick={toggleDrawer}
                        className="menu-button"
                        size="large"
                    >
                        <MenuIcon />
                    </IconButton>

                    <Typography variant="h6" component="div" className="title">
                        Geo Node Edit
                    </Typography>

                    <div className="action-buttons">
                        <IconButton size="large" aria-label="notifications" className="notification-button">
                            <NotificationsIcon />
                        </IconButton>

                        <IconButton
                            size="large"
                            onClick={handleProfileOpen}
                            className="profile-button"
                        >
                            <Avatar className="avatar">R</Avatar>
                        </IconButton>
                    </div>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleProfileClose}
                        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                        transformOrigin={{ vertical: "top", horizontal: "right" }}
                        className="profile-menu"
                    >
                        <MenuItem onClick={handleProfileClose}>Profile</MenuItem>
                        <MenuItem onClick={handleProfileClose}>Settings</MenuItem>
                        <MenuItem onClick={handleProfileClose}>Logout</MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Box className={`main-content ${open ? "main-content-open" : "main-content-closed"}`}>
                {/* Main Card Container */}
                <Paper elevation={3} className="geo-node-edit-card">
                    {/* Header Section with Back and Next buttons */}
                    <Box className="card-header">
                        <Box className="header-buttons">
                            <ButtonWithIcon
                                name="BACK"
                                onClick={handleBack}
                                icon={<ArrowLeftRoundedIcon className="back-icon" />}
                                className="header-button"
                            />
                            <ButtonWithIcon
                                name="NEXT"
                                onClick={handleProcess}
                                icon={<ArrowRightRoundedIcon className="next-icon" />}
                                className="header-button"
                                sx={{
                                    marginLeft: '16px',
                                    backgroundColor: '#FF9800',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: '#F57C00',
                                    }
                                }}
                            />
                        </Box>

                        {/* Three Field Cards */}
                        <Box className="field-cards-container">
                            <Card className="field-card" elevation={0}>
                                <CardContent className="field-card-content">
                                    <Typography variant="body1" className="field-label">Branch</Typography>
                                    <Divider orientation="vertical" className="field-divider" flexItem />
                                    <Typography variant="body2" className="field-value">Galle</Typography>
                                </CardContent>
                            </Card>

                            <Card className="field-card" elevation={0}>
                                <CardContent className="field-card-content">
                                    <Typography variant="body1" className="field-label">CSC</Typography>
                                    <Divider orientation="vertical" className="field-divider" flexItem />
                                    <Typography variant="body2" className="field-value">Galle Central</Typography>
                                </CardContent>
                            </Card>

                            <Card className="field-card" elevation={0}>
                                <CardContent className="field-card-content">
                                    <Typography variant="body1" className="field-label">Project</Typography>
                                    <Divider orientation="vertical" className="field-divider" flexItem />
                                    <Typography variant="body2" className="field-value">Project Alpha</Typography>
                                </CardContent>
                            </Card>
                        </Box>
                    </Box>

                    <Divider className="header-divider" />

                    {/* Three Column Layout */}
                    <Box className="three-column-layout">
                        {/* First Column - Left */}
                        <Box className="column left-column">
                            <Box className="column-header">
                                <Box className="minimize-maximize-icons">
                                    <IconButton size="small">
                                        <MinimizeIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small">
                                        <MaximizeIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                                <Divider className="column-divider" />

                                <Box className="column-section">
                                    <Typography variant="h6" className="section-label">
                                        SET UP GEO NODES & CREATE YOUR MAP
                                    </Typography>
                                    <Divider className="section-divider" />

                                    <Box className="filter-fields">
                                        <FilterField
                                            label="Start Node*"
                                            value={startNode}
                                            onChange={handleStartNodeChange}
                                            options={[
                                                { value: 'node1', label: 'Node 1' },
                                                { value: 'node2', label: 'Node 2' },
                                                { value: 'node3', label: 'Node 3' }
                                            ]}
                                            placeholder="Select start node"
                                        />

                                        <Box className="spacing" />

                                        <FilterField
                                            label="End Node*"
                                            value={endNode}
                                            onChange={handleEndNodeChange}
                                            options={[
                                                { value: 'node4', label: 'Node 4' },
                                                { value: 'node5', label: 'Node 5' },
                                                { value: 'node6', label: 'Node 6' }
                                            ]}
                                            placeholder="Select end node"
                                        />
                                    </Box>

                                    <Typography variant="body1" className="poles-text">
                                        Poles related to the selected nodes
                                    </Typography>

                                    <Divider className="section-divider" />

                                    {/* Two Search Fields with Transfer Buttons */}
                                    <Box className="poles-transfer-section">
                                        <Box className="poles-column">
                                            <FilterField
                                                label="Poles"
                                                value={[]}
                                                onChange={() => { }}
                                                options={leftPoles.map(pole => ({ value: pole, label: pole }))}
                                                placeholder="Select poles"
                                                isMulti={true}
                                            />
                                            <Box className="poles-list">
                                                {leftPoles.map((pole, index) => (
                                                    <Button
                                                        key={index}
                                                        variant={selectedLeftPoles.includes(pole) ? "contained" : "outlined"}
                                                        size="small"
                                                        onClick={() => handleLeftPoleSelect(pole)}
                                                        className="pole-button"
                                                        sx={{
                                                            margin: '2px',
                                                            minWidth: 'auto',
                                                            padding: '4px 8px',
                                                            fontSize: '0.75rem',
                                                        }}
                                                    >
                                                        {pole}
                                                    </Button>
                                                ))}
                                            </Box>
                                        </Box>

                                        <Box className="transfer-buttons">
                                            <IconButton
                                                onClick={handleTransferRight}
                                                disabled={selectedLeftPoles.length === 0}
                                                className="transfer-button"
                                            >
                                                <ChevronRightIcon />
                                            </IconButton>
                                            <IconButton
                                                onClick={handleTransferAllRight}
                                                disabled={leftPoles.length === 0}
                                                className="transfer-button"
                                            >
                                                <ChevronRightIcon fontSize="small" /> All
                                            </IconButton>
                                            <IconButton
                                                onClick={handleTransferLeft}
                                                disabled={selectedRightPoles.length === 0}
                                                className="transfer-button"
                                            >
                                                <ChevronLeftIcon />
                                            </IconButton>
                                            <IconButton
                                                onClick={handleTransferAllLeft}
                                                disabled={rightPoles.length === 0}
                                                className="transfer-button"
                                            >
                                                <ChevronLeftIcon fontSize="small" /> All
                                            </IconButton>
                                        </Box>

                                        <Box className="poles-column">
                                            <FilterField
                                                label="Selected Poles"
                                                value={[]}
                                                onChange={() => { }}
                                                options={rightPoles.map(pole => ({ value: pole, label: pole }))}
                                                placeholder="Selected poles"
                                                isMulti={true}
                                            />
                                            <Box className="poles-list">
                                                {rightPoles.map((pole, index) => (
                                                    <Button
                                                        key={index}
                                                        variant={selectedRightPoles.includes(pole) ? "contained" : "outlined"}
                                                        size="small"
                                                        onClick={() => handleRightPoleSelect(pole)}
                                                        className="pole-button"
                                                        sx={{
                                                            margin: '2px',
                                                            minWidth: 'auto',
                                                            padding: '4px 8px',
                                                            fontSize: '0.75rem',
                                                        }}
                                                    >
                                                        {pole}
                                                    </Button>
                                                ))}
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        {/* Second Column - Middle (Map) */}
                        <Box className="column middle-column">
                            <Box className="map-container">
                                {/* Map placeholder - would be replaced with actual map */}
                                <Box className="map-placeholder">
                                    <Typography variant="h6" color="textSecondary" align="center">
                                        Map Area
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary" align="center">
                                        (Map visualization would appear here)
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        {/* Third Column - Right */}
                        <Box className="column right-column">
                            <Box className="column-header">
                                <Box className="minimize-maximize-icons">
                                    <IconButton size="small">
                                        <MinimizeIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small">
                                        <MaximizeIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                                <Divider className="column-divider" />

                                <Box className="column-section">
                                    <Typography variant="h6" className="section-label">
                                        CHECK YOUR SINGLE-LINE DIAGRAM
                                    </Typography>
                                    <Divider className="section-divider" />

                                    {/* React Flow Diagram */}
                                    <Card className="diagram-card" elevation={2}>
                                        <CardContent className="diagram-card-content" style={{ padding: 0, height: '400px' }}>
                                            <ReactFlowProvider>
                                                <ReactFlowComponent />
                                            </ReactFlowProvider>
                                        </CardContent>
                                    </Card>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}