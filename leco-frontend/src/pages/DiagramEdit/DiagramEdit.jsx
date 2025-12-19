import React, { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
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
    CardContent
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import ArrowRightRoundedIcon from '@mui/icons-material/ArrowRightRounded';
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
    MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';
import "./DiagramEdit.scss";

const drawerWidth = 240;

// Custom Controls with Material UI Icons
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

// Define empty nodeTypes and edgeTypes
const nodeTypes = {};
const edgeTypes = {};

// React Flow Component
const ReactFlowComponent = ({ isMaster = true }) => {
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

export default function DiagramEdit() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    const handleBack = () => {
        console.log("Back button clicked");
        // Navigate back
    };

    const handleNext = () => {
        console.log("Next button clicked");
        // Navigate next
    };

    const handleYesIWantToEdit = () => {
        console.log("Yes, I want to edit button clicked");
        // Handle edit confirmation
    };

    const navigate = useNavigate();

    const handleProcess = () => {
        navigate("/map-edit");
    };

    return (
        <Box className="diagram-edit-container">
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
                        Diagram Edit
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
                <Paper elevation={3} className="diagram-edit-card">
                    {/* Header Section with Back and Next buttons */}
                    <Box className="card-header">
                        <Box className="header-buttons">
                            <ButtonPrimary
                                name="BACK"
                                onClick={handleBack}
                                startIcon={<ArrowLeftRoundedIcon />}
                                className="header-button"
                                sx={{
                                    backgroundColor: 'transparent',
                                    color: '#5a5a5a',
                                    border: '1px solid #e0e0e0',
                                    '&:hover': {
                                        backgroundColor: '#f5f5f5',
                                    }
                                }}
                            />
                            <ButtonPrimary
                                name="NEXT"
                                onClick={handleProcess}
                                endIcon={<ArrowRightRoundedIcon />}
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
                    </Box>

                    <Divider className="header-divider" />

                    {/* Two Column Layout */}
                    <Box className="two-column-layout">
                        {/* Left Column - Master Diagram */}
                        <Box className="column left-column">
                            {/* Highlighted Box */}
                            <Box className="highlighted-box">
                                <Divider
                                    orientation="vertical"
                                    className="highlighted-divider"
                                    sx={{
                                        borderWidth: '3px',
                                        borderColor: '#2196f3',
                                        height: '100%',
                                        marginRight: '16px'
                                    }}
                                />
                                <Box className="highlighted-content">
                                    <Typography variant="h5" className="highlighted-topic">
                                        MASTER DIAGRAM
                                    </Typography>
                                    <Typography variant="body1" className="highlighted-text">
                                        You can edit this, to make edits, please modify the diagram on the right.
                                    </Typography>
                                </Box>
                            </Box>

                            {/* React Flow Diagram */}
                            <Card className="diagram-card" elevation={2}>
                                <CardContent className="diagram-card-content" style={{ padding: 0, height: '400px' }}>
                                    <ReactFlowProvider>
                                        <ReactFlowComponent isMaster={true} />
                                    </ReactFlowProvider>
                                </CardContent>
                            </Card>
                        </Box>

                        {/* Right Column - Temporary Diagram */}
                        <Box className="column right-column">
                            {/* Highlighted Box */}
                            <Box className="highlighted-box">
                                <Divider
                                    orientation="vertical"
                                    className="highlighted-divider"
                                    sx={{
                                        borderWidth: '3px',
                                        borderColor: '#2196f3',
                                        height: '100%',
                                        marginRight: '16px'
                                    }}
                                />
                                <Box className="highlighted-content">
                                    <Typography variant="h5" className="highlighted-topic">
                                        TEMPORARY DIAGRAM
                                    </Typography>
                                    <Typography variant="body1" className="highlighted-text">
                                        Edit the diagram before the next step, view and edit any issues here.
                                    </Typography>
                                </Box>
                            </Box>

                            {/* React Flow Diagram */}
                            <Card className="diagram-card" elevation={2}>
                                <CardContent className="diagram-card-content" style={{ padding: 0, height: '400px' }}>
                                    <ReactFlowProvider>
                                        <ReactFlowComponent isMaster={false} />
                                    </ReactFlowProvider>
                                </CardContent>
                            </Card>

                            {/* Yes, I Want to Edit Button Row */}
                            <Box className="edit-button-row">
                                <ButtonPrimary
                                    name="YES, I WANT TO EDIT"
                                    onClick={handleYesIWantToEdit}
                                    sx={{
                                        backgroundColor: '#4caf50',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: '#388e3c',
                                        }
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}