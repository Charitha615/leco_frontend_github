import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../../../components/Sidebar/Sidebar";
import ButtonPrimary from '../../../components/Buttons/ButtonPrimary';
import BtnCancel from '../../../components/Buttons/BtnCancel';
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
import "./CreateGroupComponents.scss";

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
      >
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
      <CustomControls />
    </div>
  );
};

export default function CreateGroupComponents() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  const handleModelingTools = () => {
    console.log("Modeling Tools button clicked");
  };

  const handleCreateGroupComponent = () => {
    console.log("Create Group Component button clicked");
  };

  const handleCancel = () => {
    console.log("Cancel button clicked");
  };

  return (
    <Box className="create-group-components-container">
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
            Create Group Components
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
        <Paper elevation={3} className="create-group-components-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                CREATE COMPONENTS GROUP
              </Typography>
              <Typography variant="body1" className="header-subtitle">
                Here you can create a single-line diagram by combining several components together
              </Typography>
            </Box>
            
            <Box className="header-right">
              <ButtonPrimary 
                name="MODELING TOOLS"
                onClick={handleModelingTools}
              />
            </Box>
          </Box>
          
          <Divider className="header-divider" />
          
          {/* Content Section */}
          <Box className="card-content">
            {/* Main Content Card - Now with React Flow */}
            <Card className="main-content-card" elevation={2}>
              <CardContent className="main-content-card-content" style={{ padding: 0, height: '500px' }}>
                <ReactFlowProvider>
                  <ReactFlowComponent />
                </ReactFlowProvider>
              </CardContent>
            </Card>

            {/* Divider below main content card */}
            <Box className="section-spacing">
              <Divider className="content-divider" />
            </Box>

            {/* Action Buttons Section */}
            <Box className="action-buttons-section">
              <Box className="action-buttons-container">
                <ButtonPrimary 
                  name="CREATE GROUP COMPONENT"
                  onClick={handleCreateGroupComponent}
                  className="create-button"
                />
                <BtnCancel 
                  name="CANCEL"
                  onClick={handleCancel}
                  className="cancel-button"
                />
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}