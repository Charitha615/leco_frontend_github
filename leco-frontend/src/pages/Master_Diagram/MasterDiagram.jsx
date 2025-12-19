import React, { useState, useRef, useMemo } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import FilterField from '../../components/FilterField/FilterField';
import {
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Button,
    Typography,
    Avatar,
    Menu,
    MenuItem,
    Paper,
    Divider,
    Card,
    CardContent
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import ZoomInOutlinedIcon from '@mui/icons-material/ZoomInOutlined';
import ZoomOutOutlinedIcon from '@mui/icons-material/ZoomOutOutlined';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import ReactFlow, {
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    useReactFlow,
    ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import "./MasterDiagram.scss";

const drawerWidth = 240;

// Define empty nodeTypes and edgeTypes outside component to fix React Flow warning
const nodeTypes = {};
const edgeTypes = {};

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
                    display: 'flex', // FIXED: Changed from 'flex' to 'display: flex'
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
                minHeight: '500px'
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
                nodeTypes={nodeTypes} // Added to fix warning
                edgeTypes={edgeTypes} // Added to fix warning
            >
                <Background variant="dots" gap={12} size={1} />
            </ReactFlow>
            <CustomControls />
        </div>
    );
};

export default function MasterDiagram() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    // State for filter fields
    const [branchFilter, setBranchFilter] = useState([]);
    const [cscAreaFilter, setCscAreaFilter] = useState([]);
    const [projectFilter, setProjectFilter] = useState([]);
    const [voltageLevelFilter, setVoltageLevelFilter] = useState([]);
    const [componentFilter, setComponentFilter] = useState([]);

    const handleBack = () => {
        console.log("Back button clicked");
    };

    // Handler for filter changes
    const handleFilterChange = (setter) => (e) => {
        console.log('Filter changed:', e.target.value);
        setter(e.target.value);
    };

    // Sample options for each filter
    const branchOptions = [
        { value: 'branch1', label: 'Branch 1' },
        { value: 'branch2', label: 'Branch 2' },
        { value: 'branch3', label: 'Branch 3' }
    ];

    const cscAreaOptions = [
        { value: 'area1', label: 'Area 1' },
        { value: 'area2', label: 'Area 2' },
        { value: 'area3', label: 'Area 3' }
    ];

    const projectOptions = [
        { value: 'project1', label: 'Project 1' },
        { value: 'project2', label: 'Project 2' },
        { value: 'project3', label: 'Project 3' }
    ];

    const voltageLevelOptions = [
        { value: 'low', label: 'Low Voltage' },
        { value: 'medium', label: 'Medium Voltage' },
        { value: 'high', label: 'High Voltage' },
        { value: 'extra_high', label: 'Extra High Voltage' }
    ];

    const componentOptions = [
        { value: 'transformer', label: 'Transformer' },
        { value: 'switchgear', label: 'Switchgear' },
        { value: 'circuit_breaker', label: 'Circuit Breaker' },
        { value: 'relay', label: 'Relay' },
        { value: 'cable', label: 'Cable' }
    ];

    return (
        <Box className="master-diagram-container">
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
                        Master Diagram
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
                <Paper elevation={3} className="master-diagram-card">
                    {/* Header Section */}
                    <Box className="card-header">
                        <Box className="header-left">
                            <Typography variant="h4" className="header-topic">
                                MASTER DIAGRAM
                            </Typography>
                            <Typography variant="body1" className="header-subtitle">
                                Visual representation of system architecture and component relationships
                            </Typography>
                        </Box>

                        <Divider orientation="vertical" className="vertical-divider" flexItem />

                        <Box className="header-right">
                            <Button
                                className="back-button"
                                onClick={handleBack}
                                startIcon={<ArrowLeftRoundedIcon className="back-icon" />}
                            >
                                BACK
                            </Button>
                        </Box>
                    </Box>

                    <Divider className="header-divider" />

                    {/* Content Section */}
                    <Box className="card-content">
                        {/* Thin Divider */}
                        <Box className="section-spacing">
                            <Divider className="thin-divider" />
                        </Box>

                        {/* First Row of Filter Fields */}
                        <Box className="filters-section">
                            <Box className="filters-row">
                                <Box className="filter-field-item">
                                    <FilterField
                                        label="Branch"
                                        value={branchFilter}
                                        onChange={handleFilterChange(setBranchFilter)}
                                        options={branchOptions}
                                        placeholder="Select branch"
                                    />
                                </Box>
                                <Box className="filter-field-item">
                                    <FilterField
                                        label="CSC"
                                        value={cscAreaFilter}
                                        onChange={handleFilterChange(setCscAreaFilter)}
                                        options={cscAreaOptions}
                                        placeholder="Select CSC area"
                                    />
                                </Box>
                                <Box className="filter-field-item">
                                    <FilterField
                                        label="Project"
                                        value={projectFilter}
                                        onChange={handleFilterChange(setProjectFilter)}
                                        options={projectOptions}
                                        placeholder="Select project"
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Second Divider below first filter row */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* Second Row of Filter Fields */}
                        <Box className="search-section">
                            <Box className="search-fields-row">
                                <Box className="filter-field-item">
                                    <FilterField
                                        label="Voltage Level"
                                        value={voltageLevelFilter}
                                        onChange={handleFilterChange(setVoltageLevelFilter)}
                                        options={voltageLevelOptions}
                                        placeholder="Select voltage level"
                                    />
                                </Box>
                                <Box className="filter-field-item">
                                    <FilterField
                                        label="Component"
                                        value={componentFilter}
                                        onChange={handleFilterChange(setComponentFilter)}
                                        options={componentOptions}
                                        placeholder="Select component"
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Third Divider below second filter row */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* React Flow Diagram Card */}
                        <Card className="diagram-card" elevation={2}>
                            <CardContent className="diagram-card-content" style={{ padding: 0, height: '500px' }}>
                                <ReactFlowProvider>
                                    <ReactFlowComponent />
                                </ReactFlowProvider>
                            </CardContent>
                        </Card>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}