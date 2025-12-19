import { useState } from "react";
import { Box, Typography, Card, CardContent, Divider, Link, useTheme, useMediaQuery } from "@mui/material";
import { EmailOutlined } from "@mui/icons-material";
import axiosInstance from "../../api/axiosInstance";
import "./ForgotPassword.scss";
import logo from "../../../public/logo.png";
import { useNavigate } from "react-router-dom";
import InputFieldWithIcon from '../../components/InputFields/InputFieldPrimary';
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleSendOTP = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/auth/forgot-password", { email });
      console.log(response.data);
      alert("OTP sent to your email!");
      // Navigate to OTP verification page after successful OTP send
      navigate("/otp-verification");
    } catch (error) {
      alert("Failed to send OTP. Please check your email.");
    }
  };

  const handleSignIn = () => {
    navigate("/login");
  };

  return (
    <Box className="forgot-password-page" sx={{
      backgroundImage: isMobile ? 'url(/background2.png)' : 'url(/background1.png)',
      backgroundSize: isMobile ? '80%' : '100%',
      backgroundPosition: 'left bottom',
      backgroundRepeat: 'no-repeat',
    }}>
      <Card className="forgot-password-card">
        <CardContent className="card-content">
          <Box className="card-header">
            <Box className="title-container">
              <Typography variant="h4" className="title-line1">
                Forgot your
              </Typography>
              <Typography variant="h4" className="title-line2">
                password?
              </Typography>
            </Box>
            <img src={logo} alt="LECO Logo" className="logo" />
          </Box>
          
          <form onSubmit={handleSendOTP} className="forgot-password-form">
            <Box className="input-group">
              <Typography variant="body1" className="label">
                Email
              </Typography>
              <Box className="text-field-container">
                <InputFieldWithIcon
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required={true}
                  width="100%"
                  iconName="email"
                />
              </Box>
            </Box>

            <Box className="button-wrapper">
              <ButtonPrimary
                type="submit"
                name="SEND ME THE OTP"
                onClick={handleSendOTP}
              />
            </Box>

            <Divider className="divider-with-text">
              <Typography variant="body2" className="divider-text">
                OR
              </Typography>
            </Divider>

            <Box className="signin-section">
              <Typography variant="body2" className="signin-text">
                Already have an account?{" "}
                <Link component="button" type="button" className="signin-link" onClick={handleSignIn}>
                  SIGN IN
                </Link>
              </Typography>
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

export default ForgotPassword;