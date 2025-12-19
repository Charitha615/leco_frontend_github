import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
import BtnCancel from '../../components/Buttons/BtnCancel';
import ButtonWithIcon from '../../components/Buttons/ButtonWithIcon';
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
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import "./MasterMapMerge.scss";

const drawerWidth = 240;

export default function MasterMapMerge() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    const handleBack = () => {
        console.log("Back button clicked");
        // Navigate back
    };

    const handleDownloadPDF = () => {
        console.log("Download PDF button clicked");
        // Handle PDF download
    };

    const handleMerge = () => {
        console.log("Merge button clicked");
        // Handle merge functionality
    };

    const handleCancelMerge = () => {
        console.log("Cancel merge button clicked");
        // Navigate back or cancel
    };

    return (
        <Box className="master-map-merge-container">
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
                        Master Map Merge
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
                <Paper elevation={3} className="master-map-merge-card">
                    {/* Header Section with Back/Download buttons and Right-aligned Labels */}
                    <Box className="card-header">
                        <Box className="header-left">
                            <Box className="header-buttons">
                                <BtnCancel
                                    name="BACK"
                                    onClick={handleBack}
                                    startIcon={<ArrowLeftRoundedIcon />}
                                    className="header-button"
                                />
                                <ButtonWithIcon
                                    name="DOWNLOAD PDF"
                                    onClick={handleDownloadPDF}
                                    icon={<PictureAsPdfIcon />}
                                    className="header-button"
                                    sx={{
                                        marginLeft: '16px',
                                        backgroundColor: '#f44336',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: '#d32f2f',
                                        }
                                    }}
                                />
                            </Box>
                        </Box>

                        {/* Right-aligned Labels */}
                        <Box className="header-labels-right">
                            <Box className="label-item">
                                <Typography variant="body2" className="label-text">
                                    Branch
                                </Typography>
                                <Divider orientation="vertical" className="label-divider" flexItem />
                                <Typography variant="body2" className="value-text">
                                    Galle
                                </Typography>
                            </Box>

                            <Box className="label-item">
                                <Typography variant="body2" className="label-text">
                                    CSC
                                </Typography>
                                <Divider orientation="vertical" className="label-divider" flexItem />
                                <Typography variant="body2" className="value-text">
                                    Galle Central
                                </Typography>
                            </Box>

                            <Box className="label-item">
                                <Typography variant="body2" className="label-text">
                                    Project
                                </Typography>
                                <Divider orientation="vertical" className="label-divider" flexItem />
                                <Typography variant="body2" className="value-text">
                                    Project Alpha
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Divider className="header-divider" />

                    {/* Main Content - Blank Map Area */}
                    <Box className="main-map-area">
                        {/* Blank Map Card */}
                        <Card className="merge-map-card" elevation={2}>
                        </Card>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}