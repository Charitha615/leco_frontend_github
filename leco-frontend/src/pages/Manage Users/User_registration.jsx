import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  Divider,
  Toolbar,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Autocomplete,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Alert,
  IconButton,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BusinessIcon from "@mui/icons-material/Business";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockIcon from "@mui/icons-material/Lock";
import DeleteIcon from "@mui/icons-material/Delete"; // Added DeleteIcon import

const drawerWidth = 240;
const collapsedWidth = 72;

// User Roles
const userRoles = [
  { value: "admin", label: "Administrator" },
  { value: "manager", label: "Project Manager" },
  { value: "developer", label: "Developer" },
  { value: "designer", label: "Designer" },
  { value: "viewer", label: "Viewer" },
];

const branches = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const cscAreas = [
  { value: "colombo", label: "Colombo" },
  { value: "kandy", label: "Kandy" },
  { value: "galle", label: "Galle" },
  { value: "jaffna", label: "Jaffna" },
  { value: "matara", label: "Matara" },
];

const userRolesTypes = [
  { value: "branch_manager_colombo", label: "Branch Manager - Colombo" },
  { value: "branch_manager_kandy", label: "Branch Manager - Kandy" },
  { value: "branch_manager_galle", label: "Branch Manager - Galle" },
  { value: "branch_manager_jaffna", label: "Branch Manager - Jaffna" },
];

// User Category
const userCategories = [
  { value: "web", label: "Web User" },
  { value: "mobile", label: "Mobile User" },
];

export default function Dashboard() {
  const [open, setOpen] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [showPhoneInput, setShowPhoneInput] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [phoneList, setPhoneList] = useState([]);

  // Form state
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    UserName: "",
    email: "",
    phone: "",
    department: "",
    Address: "",
    employeeId: "",
    branch: "",
    cscArea: "",
    userCategory: "",

    // Account Details
    username: "",
    password: "",
    confirmPassword: "",
    userRole: "",

    // Terms
    agreeToTerms: false,
    receiveNotifications: true,
  });

  const [errors, setErrors] = useState({});

  const toggleDrawer = () => setOpen(!open);

  const handleInputChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = () => {
    const newErrors = {};

    // Validation
    if (!formData.fullName.trim())
      newErrors.fullName = "First name is required";
    if (!formData.UserName.trim()) newErrors.UserName = "User Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.Address.trim()) newErrors.Address = "Job title is required";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.userRole) newErrors.userRole = "User role is required";
    if (!formData.agreeToTerms)
      newErrors.agreeToTerms = "You must agree to the terms and conditions";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Include phone numbers in form data
      const submissionData = {
        ...formData,
        phoneNumbers: phoneList,
      };

      // Here you would typically send the data to your backend
      console.log("Registration data:", submissionData);
      setRegistrationSuccess(true);

      // Reset form after successful registration
      setTimeout(() => {
        setRegistrationSuccess(false);
        setFormData({
          fullName: "",
          UserName: "",
          email: "",
          phone: "",
          department: "",
          Address: "",
          employeeId: "",
          branch: "",
          cscArea: "",
          userCategory: "",
          username: "",
          password: "",
          confirmPassword: "",
          userRole: "",
          agreeToTerms: false,
          receiveNotifications: true,
        });
        setPhoneList([]);
        setShowPhoneInput(false);
        setPhoneInput("");
      }, 3000);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  // Function to add a phone number
  const addPhoneNumber = () => {
    if (phoneInput.trim() !== "" && phoneList.length < 5) {
      setPhoneList([...phoneList, phoneInput]);
      setPhoneInput("");
    }
  };

  // Function to delete a phone number
  const deletePhoneNumber = (index) => {
    setPhoneList(phoneList.filter((_, i) => i !== index));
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
          {/* Registration Section */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              width: "100%",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box>
                <Typography variant="h6" gutterBottom>
                  User Registration
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {registrationSuccess && (
              <Alert severity="success" sx={{ mb: 3 }}>
                User registered successfully! The new user account has been
                created.
              </Alert>
            )}

            {/* Input Fields Section */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {/* Personal Information Section */}
              <Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                  {/* Full Name */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <TextField
                      fullWidth
                      label="Full Name*"
                      value={formData.fullName}
                      onChange={handleInputChange("fullName")}
                      error={!!errors.fullName}
                      helperText={errors.fullName}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  {/* Branch */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <FormControl fullWidth error={!!errors.branch}>
                      <InputLabel id="branch-label">Branch*</InputLabel>
                      <Select
                        labelId="branch-label"
                        value={formData.branch || ""}
                        onChange={handleInputChange("branch")}
                        label="Branch"
                      >
                        {branches.map((branch) => (
                          <MenuItem key={branch.value} value={branch.value}>
                            {branch.label}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.branch && (
                        <p
                          style={{
                            color: "#d32f2f",
                            fontSize: "0.75rem",
                            marginTop: 3,
                          }}
                        >
                          {errors.branch}
                        </p>
                      )}
                    </FormControl>
                  </Box>

                  {/* User Name */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <TextField
                      fullWidth
                      label="User Name*"
                      value={formData.UserName}
                      onChange={handleInputChange("UserName")}
                      error={!!errors.UserName}
                      helperText={errors.UserName}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  {/* CSC Area */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <FormControl fullWidth error={!!errors.cscArea}>
                      <InputLabel id="csc-area-label">CSC Area*</InputLabel>
                      <Select
                        labelId="csc-area-label"
                        value={formData.cscArea || ""}
                        onChange={handleInputChange("cscArea")}
                        startAdornment={
                          <InputAdornment position="start">
                            <LocationCityIcon color="action" />
                          </InputAdornment>
                        }
                        label="CSC Area"
                      >
                        {cscAreas.map((area) => (
                          <MenuItem key={area.value} value={area.value}>
                            {area.label}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.cscArea && (
                        <p
                          style={{
                            color: "#d32f2f",
                            fontSize: "0.75rem",
                            marginTop: 3,
                          }}
                        >
                          {errors.cscArea}
                        </p>
                      )}
                    </FormControl>
                  </Box>

                  {/* User Category */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <FormControl fullWidth error={!!errors.userCategory}>
                      <InputLabel id="user-category-label">
                        User Category
                      </InputLabel>
                      <Select
                        labelId="user-category-label"
                        value={formData.userCategory || ""}
                        onChange={handleInputChange("userCategory")}
                        label="User Category"
                      >
                        {userCategories.map((category) => (
                          <MenuItem key={category.value} value={category.value}>
                            {category.label}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.userCategory && (
                        <p
                          style={{
                            color: "#d32f2f",
                            fontSize: "0.75rem",
                            marginTop: 3,
                          }}
                        >
                          {errors.userCategory}
                        </p>
                      )}
                    </FormControl>
                  </Box>

                  {/* Address */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <TextField
                      fullWidth
                      label="Address*"
                      value={formData.Address}
                      onChange={handleInputChange("Address")}
                      error={!!errors.Address}
                      helperText={errors.Address}
                    />
                  </Box>

                  {/* User Role types */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <Autocomplete
                      options={userRoles}
                      getOptionLabel={(option) => option.label}
                      value={
                        userRoles.find(
                          (role) => role.value === formData.userRole
                        ) || null
                      }
                      onChange={(event, newValue) =>
                        handleInputChange("userRole")({
                          target: { value: newValue?.value || "" },
                        })
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="User Role Type"
                          placeholder="Search or select a role"
                          error={!!errors.userRole}
                        />
                      )}
                      isOptionEqualToValue={(option, value) =>
                        option.value === value.value
                      }
                    />

                    {/* Hint section */}
                    <Typography
                      variant="caption"
                      color="textSecondary"
                      sx={{
                        mt: 0.5,
                        display: "block",
                        whiteSpace: "pre-line",
                        color: "blue",
                      }}
                    >
                      {`Hint: In that section, you can configure the appropriate permissions for user roles by choosing the desired role type from the dropdown menu.\n
• STEP - 1 : Open dropdown menu.\n
• STEP - 2 : Choose your preferred role from the dropdown list.\n
• STEP - 3 : Access the permissions dialog.\n
• STEP - 4 : Set up the necessary permissions.`}
                    </Typography>

                    {errors.userRole && (
                      <Typography
                        color="error"
                        variant="caption"
                        sx={{ mt: 0.5 }}
                      >
                        {errors.userRole}
                      </Typography>
                    )}
                  </Box>

                  {/* Phone Number Section */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    {/* Add Mobile Phone Button */}
                    {!showPhoneInput && phoneList.length === 0 && (
                      <Button
                        variant="contained"
                        onClick={() => setShowPhoneInput(true)}
                        sx={{ minWidth: "200px", borderRadius: 2 }}
                      >
                        Add Mobile Phone
                      </Button>
                    )}

                    {/* Phone Input Field (appears after clicking button) */}
                    {showPhoneInput && phoneList.length < 5 && (
                      <TextField
                        fullWidth
                        label="Phone Number"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && phoneInput.trim() !== "") {
                            addPhoneNumber();
                          }
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <PhoneIcon color="action" />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={addPhoneNumber}
                                disabled={phoneInput.trim() === ""}
                                edge="end"
                              >
                                <Typography
                                  variant="caption"
                                  color={
                                    phoneInput.trim() === ""
                                      ? "text.disabled"
                                      : "primary"
                                  }
                                >
                                  Add
                                </Typography>
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{ mt: 2 }}
                        helperText="Enter phone number and press Add or Enter"
                      />
                    )}

                    {/* Display added phone numbers */}
                    {phoneList.length > 0 && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          Added Phone Numbers:
                        </Typography>
                        {phoneList.map((phone, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              p: 1,
                              border: "1px solid #e0e0e0",
                              borderRadius: 1,
                              mt: 1,
                              bgcolor: "#f9f9f9",
                            }}
                          >
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <PhoneIcon
                                sx={{
                                  mr: 1,
                                  color: "action.active",
                                  fontSize: 20,
                                }}
                              />
                              <Typography variant="body2">{phone}</Typography>
                            </Box>
                            <IconButton
                              size="small"
                              sx={{ color: "error.main" }}
                              onClick={() => deletePhoneNumber(index)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        ))}

                        {/* Show Add More button if less than 5 numbers */}
                        {phoneList.length < 5 && (
                          <Button
                            variant="outlined"
                            onClick={() => setShowPhoneInput(true)}
                            sx={{ mt: 1 }}
                            size="small"
                          >
                            Add Another Phone Number
                          </Button>
                        )}
                      </Box>
                    )}

                    {/* Max number warning */}
                    {phoneList.length >= 5 && (
                      <Typography
                        variant="caption"
                        color="error"
                        sx={{ mt: 0.5, display: "block" }}
                      >
                        Maximum 5 phone numbers allowed
                      </Typography>
                    )}
                  </Box>
                  {/* Email Field */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <TextField
                      fullWidth
                      label="Email*"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange("email")}
                      error={!!errors.email}
                      helperText={errors.email}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>

                  {/* Gender Selection */}
                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <FormControl fullWidth error={!!errors.gender}>
                      <InputLabel id="gender-label">Gender*</InputLabel>
                      <Select
                        labelId="gender-label"
                        value={formData.gender || ""}
                        onChange={handleInputChange("gender")}
                        label="Gender"
                      >
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                      {errors.gender && (
                        <Typography
                          variant="caption"
                          color="error"
                          sx={{ mt: 0.5, display: "block" }}
                        >
                          {errors.gender}
                        </Typography>
                      )}
                    </FormControl>
                  </Box>

                  <Box sx={{ flex: "1 1 calc(50% - 12px)", minWidth: 250 }}>
                    <TextField
                      fullWidth
                      label="NIC*"
                      value={formData.nic}
                      onChange={handleInputChange("nic")}
                      error={!!errors.nic}
                      helperText={errors.nic}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      flex: "1 1 calc(50% - 12px)",
                      minWidth: 250,
                      border: "2px dashed #ccc",
                      borderRadius: 2,
                      p: 2,
                      textAlign: "center",
                      cursor: "pointer",
                      height: 200, // Increased height
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      "&:hover": { borderColor: "#1976d2" },
                    }}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      id="upload-image"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFormData((prev) => ({
                            ...prev,
                            image: e.target.files[0],
                          }));
                        }
                      }}
                    />
                    <label
                      htmlFor="upload-image"
                      style={{ cursor: "pointer", width: "100%" }}
                    >
                      {formData.image ? (
                        <img
                          src={URL.createObjectURL(formData.image)}
                          alt="Preview"
                          style={{
                            maxWidth: "100%",
                            maxHeight: 180,
                            borderRadius: 8,
                          }}
                        />
                      ) : (
                        <>
                          <CloudUploadIcon
                            sx={{ fontSize: 50, color: "#1976d2" }}
                          />
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            sx={{ mt: 1 }}
                          >
                            Drag & drop image here or click to upload
                          </Typography>
                        </>
                      )}
                    </label>
                  </Box>
                </Box>
              </Box>

              <Divider />
            </Box>

            {/* Submit Button */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                mt: 4,
                gap: 2,
              }}
            >
              <Button
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  minWidth: 200,
                  borderRadius: 10,
                  backgroundColor: "#ff9800",
                  "&:hover": {
                    backgroundColor: "#e68900",
                  },
                }}
              >
                Register User
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  // Reset form data
                  setFormData({
                    fullName: "",
                    UserName: "",
                    email: "",
                    phone: "",
                    department: "",
                    Address: "",
                    employeeId: "",
                    branch: "",
                    cscArea: "",
                    userCategory: "",
                    gender: "",
                    nic: "",
                    image: null,
                    username: "",
                    password: "",
                    confirmPassword: "",
                    userRole: "",
                    agreeToTerms: false,
                    receiveNotifications: true,
                  });
                  setPhoneList([]);
                  setShowPhoneInput(false);
                  setPhoneInput("");
                  setErrors({});
                }}
                sx={{
                  minWidth: 120,
                  borderRadius: 10,
                  border: "1px solid #9e9e9e",
                  backgroundColor: "#f5f5f5",
                  color: "#424242",
                  "&:hover": {
                    backgroundColor: "#e0e0e0",
                    border: "1px solid #757575",
                  },
                }}
              >
                Cancel
              </Button>
            </Box>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}
