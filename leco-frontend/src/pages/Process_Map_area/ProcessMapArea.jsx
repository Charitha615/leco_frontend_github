import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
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
    Divider
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import "./ProcessMapArea.scss";

const drawerWidth = 240;

export default function SelectComponentsMap() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    // State for filter fields
    const [branchFilter, setBranchFilter] = useState([]);
    const [cscAreaFilter, setCscAreaFilter] = useState([]);
    const [projectFilter, setProjectFilter] = useState([]);
    const [startNode, setStartNode] = useState("");
    const [endNode, setEndNode] = useState("");

    // Handler for filter changes
    const handleFilterChange = (setter) => (e) => {
        console.log('Filter changed:', e.target.value);
        setter(e.target.value);
    };

    const navigate = useNavigate();

    const handleProcess = () => {
        console.log("Process button clicked");
        console.log("Start Node:", startNode);
        console.log("End Node:", endNode);

        // Navigate to the new route with state data
        navigate("/geodrawing2", {
            state: {
                branch: branchFilter,
                csc: cscAreaFilter,
                project: projectFilter,
                startNode: startNode,
                endNode: endNode
            }
        });
    };

    const handleStartNodeChange = (e) => {
        console.log('Start Node changed:', e.target.value);
        setStartNode(e.target.value);
    };

    const handleEndNodeChange = (e) => {
        console.log('End Node changed:', e.target.value);
        setEndNode(e.target.value);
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

    return (
        <Box className="select-components-map-container">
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
                        Select Components in Map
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
                {/* Main Card Container - No header section */}
                <Paper elevation={3} className="select-components-map-card">
                    {/* Content Section - Starts directly with filters */}
                    <Box className="card-content">
                        {/* First Row: Filter Fields */}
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

                        {/* First Divider line */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* Second Row: Start Node, End Node, Process Button */}
                        <Box className="node-section">
                            <Box className="node-fields-row">
                                <Box className="node-field-item">
                                    <InputFieldWithIcon
                                        label="Start Node"
                                        value={startNode}
                                        onChange={handleStartNodeChange}
                                        placeholder="Enter start node"
                                        width="100%"
                                    />
                                </Box>
                                <Box className="node-field-item">
                                    <InputFieldWithIcon
                                        label="End Node"
                                        value={endNode}
                                        onChange={handleEndNodeChange}
                                        placeholder="Enter end node"
                                        width="100%"
                                    />
                                </Box>
                                <Box className="process-button-item">
                                    <ButtonPrimary
                                        name="TAKE ME TO THE DIAGRAM"
                                        onClick={handleProcess}
                                        sx={{
                                            backgroundColor: '#FFD700', // Yellow color
                                            color: '#000',
                                            '&:hover': {
                                                backgroundColor: '#FFC800',
                                            }
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Second Divider line */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* Blank space - rest of the page */}
                        <Box className="blank-section">
                            {/* This section is intentionally left blank */}
                            {/* You can add map visualization or other content here later */}
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}