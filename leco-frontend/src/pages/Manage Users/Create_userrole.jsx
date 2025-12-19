import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import InputFieldWithIcon from "../../components/InputFields/InputFieldWithIcon";
import ButtonWithIcon from "../../components/Buttons/ButtonWithIcon";
import {
  Box,
  Typography,
  Paper,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  TextField,
  Toolbar,
  Divider,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import { ArrowLeftRounded, Warning } from "@mui/icons-material";
import ButtonPrimary from "../../components/Buttons/ButtonPrimary";

const drawerWidth = 240;
const collapsedWidth = 72;

function Create_userrole() {
  const [open, setOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("web");
  const [roleType, setRoleType] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = () => {
    console.log({
      category: selectedCategory,
      roleType,
      description,
    });
    // Add submission logic here
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar open={open} toggleDrawer={toggleDrawer} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${open ? drawerWidth : collapsedWidth}px`,
          transition: "margin-left 0.3s ease",
          bgcolor: "#fff",
          p: 3,
          minHeight: "100vh",
          boxSizing: "border-box",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          marginLeft: "0px",
        }}
      >
        <Toolbar sx={{ minHeight: "64px" }} />

        <Paper
          elevation={2}
          sx={{ p: 3, mb: 3, width: "100%", borderRadius: 7 }}
        >
          {/* Create User Role Section */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              width: "100%",
            }}
          >
            {/* Header Section */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              {/* Left Side - Title and Subtitle */}
              <Box>
                <Typography
                  sx={{
                    fontWeight: 550,
                    fontSize: "1.2rem",
                    mb: 0.5,
                    color: "#5a5a5a",
                    letterSpacing: "0.2px",
                    lineHeight: 1.2,
                  }}
                >
                  CREATE NEW USER ROLE
                </Typography>
                <Typography
                  sx={{
                    color: "#666",
                    fontSize: "1.1rem",
                    lineHeight: 1.4,
                  }}
                >
                  Define new user roles and permissions
                </Typography>
              </Box>

              {/* Right Side - Back Button */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    height: 40,
                    mx: 2,
                    borderColor: "#e0e0e0",
                  }}
                />
                <Button
                  onClick={handleBack}
                  startIcon={<ArrowLeftRounded />}
                  sx={{
                    textTransform: "none",
                    fontWeight: 550,
                    fontSize: "1.4rem",
                    color: "#5a5a5a",
                    padding: "6px 12px",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    border: "none",
                    minWidth: "auto",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                      boxShadow: "none",
                    },
                    "& .MuiButton-startIcon": {
                      marginRight: "4px",
                      display: "flex",
                      alignItems: "center",
                      "& .MuiSvgIcon-root": {
                        fontSize: "2.6rem",
                        color: "#5a5a5a",
                      },
                    },
                  }}
                >
                  BACK
                </Button>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Warning Section */}
            <Card
              sx={{
                mb: 4,
                backgroundColor: "#f8f9fa",
                border: "1px solid #e9ecef",
                boxShadow: "none",
              }}
            >
              <CardContent
                sx={{ display: "flex", alignItems: "flex-start", p: 3 }}
              >
                <Warning
                  sx={{
                    color: "#6c757d",
                    mr: 2,
                    mt: 0.5,
                    fontSize: "1.5rem",
                  }}
                />
                <Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: "medium",
                      color: "#495057",
                      mb: 1,
                    }}
                  >
                    User Roles Information
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6c757d",
                      lineHeight: 1.6,
                      textAlign: "left",
                    }}
                  >
                    User roles help to grant permissions & assign related
                    functions to users in the system. Define roles based on the
                    access level and responsibilities required for different
                    types of users.
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* Form Section */}
            <Box
              sx={{
                maxWidth: "900px",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              {/* User Category Selection */}
              <FormControl
                component="fieldset"
                sx={{ mb: 4, width: "100%", textAlign: "left" }}
              >
                <FormLabel
                  component="legend"
                  sx={{
                    mb: 2,
                    fontWeight: "bold",
                    color: "#5a5a5a",
                    fontSize: "1rem",
                    textAlign: "left",
                    display: "block",
                  }}
                >
                  Select User Category
                </FormLabel>
                <RadioGroup
                  row
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  sx={{ justifyContent: "flex-start", gap: 4 }}
                >
                  <FormControlLabel
                    value="web"
                    control={<Radio />}
                    label="Web User"
                    sx={{
                      "& .MuiFormControlLabel-label": {
                        fontSize: "0.95rem",
                        color: "#5a5a5a",
                      },
                    }}
                  />
                  <FormControlLabel
                    value="mobile"
                    control={<Radio />}
                    label="Mobile User"
                    sx={{
                      "& .MuiFormControlLabel-label": {
                        fontSize: "0.95rem",
                        color: "#5a5a5a",
                      },
                    }}
                  />
                </RadioGroup>
              </FormControl>

              {/* Role Type Input */}
              <Box sx={{ mb: 4, width: "100%", textAlign: "left" }}>
                <FormLabel
                  sx={{
                    display: "block",
                    mb: 1,
                    fontWeight: "bold",
                    color: "#5a5a5a",
                    fontSize: "1rem",
                  }}
                >
                  Role Type
                </FormLabel>
                <TextField
                  fullWidth
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value)}
                  placeholder="Enter role type (e.g., Administrator, Manager, Viewer)"
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                    },
                  }}
                />
              </Box>

              {/* Description Input */}
              <Box sx={{ mb: 4, width: "100%", textAlign: "left" }}>
                <FormLabel
                  sx={{
                    display: "block",
                    mb: 1,
                    fontWeight: "bold",
                    color: "#5a5a5a",
                    fontSize: "1rem",
                  }}
                >
                  Description
                </FormLabel>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the purpose and permissions of this role..."
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                    },
                  }}
                />
              </Box>

              {/* Action Buttons */}
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "flex-start",
                  mt: 4,
                  width: "100%",
                }}
              >
                <ButtonPrimary
                  name="CREATE NEW USER ROLE"
                  onClick={handleSubmit}
                  variant="contained"
                  sx={{
                    backgroundColor: "#1976d2",
                    "&:hover": {
                      backgroundColor: "#1565c0",
                    },
                  }}
                />
                <Button
                  onClick={handleCancel}
                  variant="outlined"
                  sx={{
                    backgroundColor: "#f5f5f5",
                    color: "#333",
                    border: "1px solid #ccc",
                    fontWeight: 500,
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    padding: "0.5rem 1.8rem",
                    borderRadius: "30px",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    textTransform: "none",
                    transition: "all 0.25s ease-in-out",
                    "&:hover": {
                      backgroundColor: "#e0e0e0",
                      border: "1px solid #999",
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
                    },
                  }}
                >
                  CANCEL
                </Button>
              </Box>
            </Box>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}

export default Create_userrole;
