import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
import BtnCancel from '../../components/Buttons/BtnCancel';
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
    Dialog,
    DialogContent,
    DialogActions,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    TextField,
    InputAdornment,
    Tooltip,
    Tabs,
    Tab
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ArrowLeftRoundedIcon from '@mui/icons-material/ArrowLeftRounded';
import ArrowRightRoundedIcon from '@mui/icons-material/ArrowRightRounded';
import InfoIcon from '@mui/icons-material/Info';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import LinkIcon from '@mui/icons-material/Link';
import "./MapEdit.scss";

const drawerWidth = 240;

export default function MapEdit() {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => setOpen(!open);

    const [anchorEl, setAnchorEl] = useState(null);
    const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
    const handleProfileClose = () => setAnchorEl(null);

    // State for approval popup
    const [approvalPopupOpen, setApprovalPopupOpen] = useState(false);
    const [approvalStatus, setApprovalStatus] = useState("approved");
    const [approvalTab, setApprovalTab] = useState(0);
    const [description, setDescription] = useState("");

    const handleBack = () => {
        console.log("Back button clicked");
    };

    const handleNext = () => {
        console.log("Next button clicked");
    };

    const handleYesIWantToEdit = () => {
        console.log("Yes, I want to edit button clicked");
    };

    const handleSendToApproval = () => {
        console.log("Send to approval button clicked");
        setApprovalPopupOpen(true);
    };

    const handleApprovalConfirm = () => {
        console.log("Approval confirmed");
        console.log("Status:", approvalStatus);
        console.log("Description:", description);
        setApprovalPopupOpen(false);
        // Reset form
        setApprovalStatus("approved");
        setDescription("");
        navigate("/master-map-merge");
    };

    const handleApprovalCancel = () => {
        console.log("Approval cancelled");
        setApprovalPopupOpen(false);
        // Reset form
        setApprovalStatus("approved");
        setDescription("");
    };

    const handleTabChange = (event, newValue) => {
        setApprovalTab(newValue);
    };

    const handleDescriptionChange = (event) => {
        setDescription(event.target.value);
    };

    // Tool palette buttons
    const handleToolClick = (tool) => {
        console.log(`${tool} tool clicked`);
        // Implement tool functionality here
    };

    const navigate = useNavigate();

    return (
        <Box className="map-edit-container">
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
                        Map Edit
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
                <Paper elevation={3} className="map-edit-card">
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
                        {/* Left Column - Master Map */}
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
                                        MASTER MAP
                                    </Typography>
                                    <Typography variant="body1" className="highlighted-text">
                                        You cannot edit this, to make edits, please modify the map on the right.
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Blank Map Area */}
                            <Card className="map-card" elevation={2}>
                                <CardContent className="map-card-content">
                                    <Box className="map-placeholder">
                                        <Typography variant="h6" color="textSecondary" align="center">
                                            Master Map Area
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" align="center">
                                            (Master map visualization would appear here)
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>

                        {/* Right Column - Temporary Map */}
                        <Box className="column right-column">
                            {/* Blank Map Area */}
                            <Card className="map-card" elevation={2}>
                                <CardContent className="map-card-content">
                                    <Box className="map-placeholder">
                                        <Typography variant="h6" color="textSecondary" align="center">
                                            Temporary Map Area
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" align="center">
                                            (Temporary map for editing would appear here)
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>

                            {/* Action Buttons Row */}
                            <Box className="action-buttons-row">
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
                                <ButtonPrimary
                                    name="SEND TO APPROVAL"
                                    onClick={handleSendToApproval}
                                    sx={{
                                        marginLeft: '16px',
                                        backgroundColor: '#2196f3',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: '#1976d2',
                                        }
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>
                </Paper>
            </Box>

            {/* Approval Popup Dialog */}
            <Dialog
                open={approvalPopupOpen}
                onClose={handleApprovalCancel}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: '12px',
                        maxWidth: '700px',
                    }
                }}
            >
                <DialogContent sx={{ p: 0 }}>
                    {/* Highlighted Label */}
                    <Box sx={{
                        backgroundColor: '#FFD88D',
                        border: '2px solid #FF8400',
                        borderTopLeftRadius: '12px',
                        borderTopRightRadius: '12px',
                        p: 2,
                        textAlign: 'center'
                    }}>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
                            GIVE AN APPROVAL
                        </Typography>
                    </Box>

                    {/* First Divider */}
                    <Divider sx={{ borderWidth: '1px', borderColor: '#e0e0e0' }} />

                    {/* Tab Section for SET APPROVAL and PREVIOUS FEEDBACK */}
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs
                            value={approvalTab}
                            onChange={handleTabChange}
                            centered
                            sx={{
                                '& .MuiTab-root': {
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    minHeight: '48px',
                                },
                                '& .Mui-selected': {
                                    color: '#2196f3',
                                }
                            }}
                        >
                            <Tab label="SET APPROVAL" />
                            <Tab label="PREVIOUS FEEDBACK" />
                        </Tabs>
                    </Box>

                    {/* Second Divider */}
                    <Divider sx={{ borderWidth: '1px', borderColor: '#e0e0e0' }} />

                    {/* Message Box */}
                    <Box sx={{
                        p: 2,
                        backgroundColor: '#e3f2fd',
                        borderLeft: '4px solid #2196f3',
                        margin: 2,
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1
                    }}>
                        <InfoIcon sx={{ color: '#2196f3', mt: 0.5 }} />
                        <Typography variant="body2" sx={{ color: '#1565c0' }}>
                            Here, indicate whether or not you will give approval for the draft.
                        </Typography>
                    </Box>

                    {/* Status Section */}
                    <Box sx={{ p: 3, pt: 2 }}>
                        {/* STATUS label and Radio buttons in one row */}
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mb: 2
                        }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#333' }}>
                                STATUS
                            </Typography>

                            <FormControl component="fieldset">
                                <RadioGroup
                                    row
                                    value={approvalStatus}
                                    onChange={(e) => setApprovalStatus(e.target.value)}
                                    sx={{ gap: 3 }}
                                >
                                    <FormControlLabel
                                        value="approved"
                                        control={
                                            <Radio
                                                size="small"
                                                sx={{
                                                    color: '#4caf50',
                                                    '&.Mui-checked': {
                                                        color: '#4caf50',
                                                    },
                                                }}
                                            />
                                        }
                                        label={
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    APPROVED
                                                </Typography>
                                            </Box>
                                        }
                                    />
                                    <FormControlLabel
                                        value="not_approved"
                                        control={
                                            <Radio
                                                size="small"
                                                sx={{
                                                    color: '#f44336',
                                                    '&.Mui-checked': {
                                                        color: '#f44336',
                                                    },
                                                }}
                                            />
                                        }
                                        label={
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    NOT APPROVED
                                                </Typography>
                                            </Box>
                                        }
                                    />
                                </RadioGroup>
                            </FormControl>
                        </Box>

                        {/* Tool Palette */}
                        <Box sx={{
                            display: 'flex',
                            gap: 1,
                            mb: 2,
                            p: 1,
                            backgroundColor: '#f5f5f5',
                            borderRadius: '4px',
                            border: '1px solid #e0e0e0'
                        }}>
                            <Tooltip title="Undo">
                                <IconButton size="small" onClick={() => handleToolClick('undo')}>
                                    <UndoIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Redo">
                                <IconButton size="small" onClick={() => handleToolClick('redo')}>
                                    <RedoIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Divider orientation="vertical" flexItem />
                            <Tooltip title="Bold">
                                <IconButton size="small" onClick={() => handleToolClick('bold')}>
                                    <FormatBoldIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Italic">
                                <IconButton size="small" onClick={() => handleToolClick('italic')}>
                                    <FormatItalicIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Underline">
                                <IconButton size="small" onClick={() => handleToolClick('underline')}>
                                    <FormatUnderlinedIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Divider orientation="vertical" flexItem />
                            <Tooltip title="Bulleted List">
                                <IconButton size="small" onClick={() => handleToolClick('bullet-list')}>
                                    <FormatListBulletedIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Numbered List">
                                <IconButton size="small" onClick={() => handleToolClick('number-list')}>
                                    <FormatListNumberedIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Divider orientation="vertical" flexItem />
                            <Tooltip title="Attach File">
                                <IconButton size="small" onClick={() => handleToolClick('attach')}>
                                    <AttachFileIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Insert Link">
                                <IconButton size="small" onClick={() => handleToolClick('link')}>
                                    <LinkIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </Box>

                        {/* Third Divider */}
                        <Divider sx={{ borderWidth: '1px', borderColor: '#e0e0e0', mb: 2 }} />

                        {/* Description Field */}
                        <TextField
                            label="Description*"
                            multiline
                            rows={4}
                            value={description}
                            onChange={handleDescriptionChange}
                            fullWidth
                            variant="outlined"
                            InputProps={{
                                sx: {
                                    borderRadius: '8px',
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#e0e0e0',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#2196f3',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#2196f3',
                                        borderWidth: '2px',
                                    },
                                }
                            }}
                            InputLabelProps={{
                                sx: {
                                    color: '#666',
                                    '&.Mui-focused': {
                                        color: '#2196f3',
                                    },
                                }
                            }}
                            placeholder="Enter your comments or feedback here..."
                        />
                    </Box>
                </DialogContent>

                {/* Confirm and Cancel Buttons */}
                <DialogActions sx={{
                    justifyContent: 'flex-end',
                    p: 2,
                    pt: 1,
                    gap: 1
                }}>
                    <BtnCancel
                        name="CANCEL"
                        onClick={handleApprovalCancel}
                        sx={{
                            minWidth: '100px',
                            backgroundColor: '#f5f5f5',
                            color: '#666',
                            '&:hover': {
                                backgroundColor: '#e0e0e0',
                            }
                        }}
                    />
                    <ButtonPrimary
                        name="CONFIRM"
                        onClick={handleApprovalConfirm}
                        sx={{
                            minWidth: '100px',
                            backgroundColor: '#2196f3',
                            color: 'white',
                            '&:hover': {
                                backgroundColor: '#1976d2',
                            }
                        }}
                    />
                </DialogActions>
            </Dialog>
        </Box>
    );
}