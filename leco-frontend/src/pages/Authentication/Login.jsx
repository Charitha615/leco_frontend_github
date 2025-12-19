import { useState } from "react";
import { Box, Typography, Card, CardContent, Divider, Link, useTheme, useMediaQuery } from "@mui/material";
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import LockOpenRoundedIcon from '@mui/icons-material/LockOpenRounded';
import axiosInstance from "../../api/axiosInstance";
import "./Login.scss";
import logo from "../../../public/logo.png";
import { useNavigate } from "react-router-dom";
import InputFieldWithIcon from '../../components/InputFields/InputFieldPrimary';
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/auth/login", { email, password });
      console.log(response.data);
      navigate("/dashboard");
    } catch (error) {
      alert("Login failed. Check your credentials.");
    }
  };

  const handleSignInClick = () => {
    navigate("/dashboard");
  };

  return (
    <Box className="login-page" sx={{
      backgroundImage: isMobile ? 'url(/background2.png)' : 'url(/background1.png)',
      backgroundSize: isMobile ? '80%' : '100%',
      backgroundPosition: 'left bottom',
      backgroundRepeat: 'no-repeat',
    }}>
      <Card className="login-card">
        <CardContent className="card-content">
          <Box className="card-header">
            <Typography variant="h4" className="title">
              Sign In
            </Typography>
            <img src={logo} alt="LECO Logo" className="logo" />
          </Box>
          
          <form onSubmit={handleLogin} className="login-form">
            <Box className="input-group">
              <Typography variant="body1" className="label">
                Work Email
              </Typography>
              <Box className="text-field-container">
                <InputFieldWithIcon
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Type your work email"
                  required={true}
                  width="100%"
                  iconName="email"
                />
              </Box>
            </Box>

            <Box className="input-group">
              <Box className="password-label-container">
                <Typography variant="body1" className="label">
                  Password
                </Typography>
              </Box>
              
              <Box className="password-field-wrapper">
                <Box className="input-section">
                  <Box className="text-field-container">
                    <InputFieldWithIcon
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 08 characters"
                      required={true}
                      width="100%"
                      iconName="lock"
                      style={{ 
                        border: 'none',
                        boxShadow: 'none'
                      }}
                    />
                  </Box>
                </Box>

                <Box className="divider-line"></Box>

                <Box className="forgot-section">
                  <Link href="/forgot-password" className="forgot-link">
                    Forgot Password?
                  </Link>
                </Box>
              </Box>
            </Box>

            <Divider className="divider" />

            <Box className="button-wrapper">
              <ButtonPrimary
                type="submit"
                name="SIGN IN"
                onClick={handleSignInClick}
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

export default Login;