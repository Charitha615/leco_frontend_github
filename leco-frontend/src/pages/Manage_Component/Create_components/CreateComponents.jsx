import React, { useState } from "react";
import Sidebar from "../../../components/Sidebar/Sidebar";
import InputField from '../../../components/InputFields/InputField';
import FilterField from '../../../components/FilterField/FilterField';
import ButtonWithIcon from '../../../components/Buttons/ButtonWithIcon';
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
  InputAdornment,
  FormControl,
  InputLabel,
  OutlinedInput,
  TextField
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import "./CreateComponents.scss";

const drawerWidth = 240;

export default function CreateComponents() {
  const [open, setOpen] = useState(true);
  const toggleDrawer = () => setOpen(!open);

  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileOpen = (e) => setAnchorEl(e.currentTarget);
  const handleProfileClose = () => setAnchorEl(null);

  // State for form fields
  const [componentName, setComponentName] = useState("");
  const [shortenName, setShortenName] = useState("");
  const [ruleName, setRuleName] = useState("");
  const [ruleNumber, setRuleNumber] = useState("");
  const [direction, setDirection] = useState("");
  const [noOfNodes, setNoOfNodes] = useState("");
  const [voltage, setVoltage] = useState("");
  const [description, setDescription] = useState("");

  const handleAddItems = () => {
    console.log("Add Items button clicked");
  };

  const handleDelete = () => {
    console.log("Delete button clicked");
  };

  const handleIncrement = () => {
    setNoOfNodes(prev => {
      const current = parseInt(prev) || 0;
      return (current + 1).toString();
    });
  };

  const handleDecrement = () => {
    setNoOfNodes(prev => {
      const current = parseInt(prev) || 0;
      return current > 0 ? (current - 1).toString() : "0";
    });
  };

  const handleNodesChange = (e) => {
    const value = e.target.value;
    // Allow only numbers
    if (value === "" || /^\d+$/.test(value)) {
      setNoOfNodes(value);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("File selected:", file);
      // Handle file upload logic here
    }
  };

  // Sample options for filter fields
  const directionOptions = [
    { value: 'north', label: 'North' },
    { value: 'south', label: 'South' },
    { value: 'east', label: 'East' },
    { value: 'west', label: 'West' }
  ];

  const voltageOptions = [
    { value: '11kv', label: '11KV' },
    { value: '33kv', label: '33KV' },
    { value: '66kv', label: '66KV' },
    { value: '132kv', label: '132KV' }
  ];

  return (
    <Box className="create-components-container">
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
            Create Components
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
        <Paper elevation={3} className="create-components-card">
          {/* Header Section */}
          <Box className="card-header">
            <Box className="header-left">
              <Typography variant="h4" className="header-topic">
                CREATE COMPONENTS
              </Typography>
            </Box>
          </Box>

          <Divider className="header-divider" />

          {/* Content Section */}
          <Box className="card-content">
            {/* Two Column Layout */}
            <Box className="two-column-layout">
              {/* Left Column - 50% */}
              <Box className="left-column">
                <Box className="form-section">
                  <Box className="input-field-item">
                    <InputField
                      label="Component name*"
                      value={componentName}
                      onChange={(e) => setComponentName(e.target.value)}
                      placeholder="Type component name here"
                      width="100%"
                    />
                  </Box>

                  <Box className="input-field-item">
                    <InputField
                      label="Shorten name*"
                      value={shortenName}
                      onChange={(e) => setShortenName(e.target.value)}
                      placeholder="Type shorten representation name here"
                      width="100%"
                    />
                  </Box>

                  <Box className="button-item">
                    <ButtonWithIcon
                      name="ADD ITEMS"
                      onClick={handleAddItems}
                      icon={<AddIcon />}
                      customStyles={{
                        color: '#838383',
                        backgroundColor: '#FAFBFC',
                        borderColor: '#D6D9DE',
                        fontWeight: 500,
                        fontSize: '1rem',
                        padding: '0.75rem 1.8rem',
                        minHeight: '44px',
                        borderRadius: '20px',
                        '&:hover': {
                          backgroundColor: '#f0f0f0',
                          borderColor: '#D6D9DE'
                        }
                      }}
                    />
                  </Box>

                  <Divider className="column-divider" />

                  {/* New Section Below Divider */}
                  <Box className="filter-row">
                    <Box className="filter-field-item">
                      <FilterField
                        label="Direction"
                        value={direction}
                        onChange={(e) => setDirection(e.target.value)}
                        options={directionOptions}
                        placeholder="Select direction"
                      />
                    </Box>

                    <Box className="nodes-field-item">
                      <FormControl
                        fullWidth
                        variant="outlined"
                        size="small"
                        sx={{
                          marginTop: '-20px',
                        }}
                      >
                        <InputLabel
                          shrink={true}
                          sx={{
                            backgroundColor: 'white',
                            padding: '0 8px',
                            marginLeft: '-4px',
                            color: '#3C4043',
                            fontWeight: 500,
                            fontSize: '1.3rem',
                            '&.Mui-focused': {
                              color: '#3C4043',
                            }
                          }}
                        >
                          No of Nodes
                        </InputLabel>
                        <OutlinedInput
                          value={noOfNodes}
                          onChange={handleNodesChange}
                          placeholder="Node count"
                          endAdornment={
                            <InputAdornment position="end">
                              <Box className="number-controls">
                                <IconButton
                                  size="small"
                                  onClick={handleIncrement}
                                  className="number-control-button"
                                >
                                  <ArrowDropUpIcon />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={handleDecrement}
                                  className="number-control-button"
                                >
                                  <ArrowDropDownIcon />
                                </IconButton>
                              </Box>
                            </InputAdornment>
                          }
                          sx={{
                            borderRadius: '5px',
                            height: '50px',
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#B9BEC7',
                              borderWidth: '1.5px',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#999',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#999',
                            },
                            '& .MuiOutlinedInput-input': {
                              color: noOfNodes === '' ? '#87909E' : '#222',
                              fontStyle: noOfNodes === '' ? 'italic' : 'normal',
                              fontSize: noOfNodes === '' ? '0.85rem' : '1rem',
                              padding: '1rem 1.1rem',
                              fontFamily: 'inherit',
                            }
                          }}
                        />
                      </FormControl>
                    </Box>

                    <Box className="filter-field-item">
                      <FilterField
                        label="Voltage"
                        value={voltage}
                        onChange={(e) => setVoltage(e.target.value)}
                        options={voltageOptions}
                        placeholder="Select voltage level"
                      />
                    </Box>

                    <Box className="delete-button-item">
                      <IconButton
                        className="delete-button"
                        onClick={handleDelete}
                        size="medium"
                        sx={{
                          marginTop: '-20px',
                        }}
                      >
                        <DeleteOutlinedIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Component Icon Upload Section */}
                  <Box className="upload-section">
                    <Typography variant="body2" className="field-label">
                      Component Icon*
                    </Typography>
                    <Box className="upload-area">
                      <input
                        type="file"
                        id="component-icon-upload"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="file-input"
                      />
                      <label htmlFor="component-icon-upload" className="upload-label">
                        <AddPhotoAlternateOutlinedIcon className="upload-icon" />
                        <Typography variant="body2" className="upload-text">
                          Drag your photo here OR Browse from device
                        </Typography>
                      </label>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Right Column - 50% */}
              <Box className="right-column">
                <Box className="form-section">
                  <Box className="input-field-item">
                    <InputField
                      label="Rule name*"
                      value={ruleName}
                      onChange={(e) => setRuleName(e.target.value)}
                      placeholder="Type rule name here"
                      width="100%"
                    />
                  </Box>

                  <Box className="input-field-item">
                    <InputField
                      label="Rule number*"
                      value={ruleNumber}
                      onChange={(e) => setRuleNumber(e.target.value)}
                      placeholder="Type rule number here"
                      width="100%"
                    />
                  </Box>

                  {/* Editor Toolbar */}
                  <Box className="editor-toolbar">
                    <Box className="toolbar-group">
                      <IconButton size="small" className="toolbar-button">
                        <UndoIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <RedoIcon fontSize="small" />
                      </IconButton>
                      <Divider orientation="vertical" flexItem className="toolbar-divider" />
                      <IconButton size="small" className="toolbar-button">
                        <FormatBoldIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <FormatItalicIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <FormatUnderlinedIcon fontSize="small" />
                      </IconButton>
                      <Divider orientation="vertical" flexItem className="toolbar-divider" />
                      <IconButton size="small" className="toolbar-button">
                        <FormatListBulletedIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <FormatListNumberedIcon fontSize="small" />
                      </IconButton>
                      <Divider orientation="vertical" flexItem className="toolbar-divider" />
                      <IconButton size="small" className="toolbar-button">
                        <FormatAlignLeftIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <FormatAlignCenterIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <FormatAlignRightIcon fontSize="small" />
                      </IconButton>
                      <Divider orientation="vertical" flexItem className="toolbar-divider" />
                      <IconButton size="small" className="toolbar-button">
                        <InsertLinkIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" className="toolbar-button">
                        <InsertPhotoIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Divider className="toolbar-divider-line" />

                  {/* Description Field */}
                  <Box className="input-field-item">
                    <InputField
                      label="Description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Please type your text here"
                      width="100%"
                      multiline
                      rows={5}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          minHeight: '120px',
                          alignItems: 'flex-start',
                        }
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}