import { useState } from "react";
import { Box, Typography, Card, CardContent, Divider, useTheme, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./ChangePassword.scss";
import logo from "../../../public/logo.png";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
import InputField from '../../components/InputFields/InputFieldPrimary';

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // Add your password reset API call here
      console.log("Password reset successful");
      alert("Password reset successfully!");
      // You can navigate to login page here if needed
      // navigate("/login");
    } catch (error) {
      alert("Failed to reset password. Please try again.");
    }
  };

  return (
    <Box className="change-password-page" sx={{
      backgroundImage: isMobile ? 'url(/background2.png)' : 'url(/background1.png)',
      backgroundSize: isMobile ? '80%' : '100%',
      backgroundPosition: 'left bottom',
      backgroundRepeat: 'no-repeat',
    }}>
      <Card className="change-password-card">
        <CardContent className="card-content">
          <Box className="card-header">
            <Box className="title-container">
              <Typography variant="h4" className="title">
                Change Password?
              </Typography>
            </Box>
            <img src={logo} alt="LECO Logo" className="logo" />
          </Box>
          
          <Box className="description-section">
            <Typography variant="body2" className="description-text">
              Please provide your new password
            </Typography>
            <Typography variant="body2" className="description-text">
              details according to the system rules.
            </Typography>
          </Box>

          <Divider className="top-divider" />

          <form onSubmit={handleResetPassword} className="change-password-form">
            <Box className="input-group">
              <Typography variant="body1" className="label">
                Password
              </Typography>
              <Box className="text-field-container">
                <InputField
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type your password"
                  required={true}
                  width="100%"
                />
              </Box>
            </Box>

            <Box className="input-group">
              <Typography variant="body1" className="label">
                Re - Enter Password
              </Typography>
              <Box className="text-field-container">
                <InputField
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re - Enter your password"
                  required={true}
                  width="100%"
                />
              </Box>
            </Box>

            <Divider className="bottom-divider" />

            <Box className="button-wrapper">
              <ButtonPrimary
                type="submit"
                name="RESET PASSWORD"
                onClick={handleResetPassword}
              />
            </Box>
          </form>
        </CardContent>
      </Card>

      <Typography variant="caption" className="footer">
        POWERED BY CELATATECH
      </Typography>
    </Box>
  );
};

export default ChangePassword;