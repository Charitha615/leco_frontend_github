import React, { useState, useRef } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
import FilterField from '../../components/FilterField/FilterField';
import InputFieldWithIcon from '../../components/InputFields/InputFieldWithIcon';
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
    useTheme
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import "./MasterMap.scss";

const drawerWidth = 240;

export default function MasterMap() {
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
    const [searchFilter, setSearchFilter] = useState("");

    // Handler for filter changes
    const handleFilterChange = (setter) => (e) => {
        console.log('Filter changed:', e.target.value);
        setter(e.target.value);
    };

    // Handler for search input change
    const handleSearchChange = (e) => {
        console.log('Search changed:', e.target.value);
        setSearchFilter(e.target.value);
    };

    const handleBack = () => {
        console.log("Back button clicked");
    };


    const handleDownload = () => {
        console.log("Download button clicked");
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
        <Box className="master-map-container">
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
                        Master Map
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
                <Paper elevation={3} className="master-map-card">
                    {/* Header Section */}
                    <Box className="card-header">
                        <Box className="header-left">
                            <Typography variant="h4" className="header-topic">
                                MASTER MAP
                            </Typography>
                            <Typography variant="body1" className="header-subtitle">
                                Comprehensive overview of all system components and their relationships.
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

                        {/* First Row of Filter Fields and Download Button */}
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
                                <Box className="download-button-item">
                                    <ButtonWithIcon
                                        name="DOWNLOAD"
                                        onClick={handleDownload}
                                        icon={<FileDownloadOutlinedIcon />}
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Second Divider below first filter row */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* Second Row of Filter Fields and Search */}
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
                                <Box className="search-input-item">
                                    <InputFieldWithIcon
                                        label="Search"
                                        value={searchFilter}
                                        onChange={handleSearchChange}
                                        placeholder="Search sub session"
                                        iconName="search"
                                        width="100%"
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* Third Divider below second filter row */}
                        <Box className="section-spacing">
                            <Divider className="content-divider" />
                        </Box>

                        {/* Blank space below the divider (as requested) */}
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