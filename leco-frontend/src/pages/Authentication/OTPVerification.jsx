import { useState, useEffect } from "react";
import { Box, Typography, Card, CardContent, Divider, Link, useTheme, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./OTPVerification.scss";
import logo from "../../../public/logo.png";
import ButtonPrimary from '../../components/Buttons/ButtonPrimary';
import ButtonSecondary from '../../components/Buttons/BtnCancel';

const OTPVerification = () => {
  const [timeLeft, setTimeLeft] = useState(59);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('OTP verification submitted');
    // Add your OTP verification logic here
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    
    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
      setActiveInput(index + 1);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleResend = () => {
    if (timeLeft === 0) {
      setTimeLeft(59);
      console.log('Resending OTP');
      // Add resend OTP logic here
    }
  };

  const handleBack = () => {
    navigate("/forgot-password");
  };

  return (
    <Box className="otp-verification-page" sx={{
      backgroundImage: isMobile ? 'url(/background2.png)' : 'url(/background1.png)',
      backgroundSize: isMobile ? '80%' : '100%',
      backgroundPosition: 'left bottom',
      backgroundRepeat: 'no-repeat',
    }}>
      <Card className="otp-verification-card">
        <CardContent className="card-content">
          <Box className="card-header">
            <Box className="title-container">
              <Typography variant="h4" className="title-line1">
                Enter OTP code
              </Typography>
            </Box>
            <img src={logo} alt="LECO Logo" className="logo" />
          </Box>
          
          <Box className="description-section">
            <Typography variant="body2" className="description-text">
              We have sent an OTP code to your email,{" "}
              <Link 
                href="mailto:gunawardhanalahiru21@gmail.com" 
                className="email-link"
              >
                gunawardhanalahiru21@gmail.com
              </Link>
              , for authentication.
            </Typography>
          </Box>

          <Divider className="top-divider" />

          <Box className="timer-section">
            <Typography variant="body2" className="timer-text">
              <Box component="span" className="timer-count">
                Try again in 00m {timeLeft.toString().padStart(2, '0')}s |
              </Box>{' '}
              Haven't received the email?
            </Typography>
            
            <Link
              component="button"
              type="button"
              onClick={handleResend}
              disabled={timeLeft > 0}
              className={`resend-link ${timeLeft > 0 ? 'disabled' : ''}`}
            >
              RESEND
            </Link>
          </Box>

          <form onSubmit={handleSubmit} className="otp-form">
            <Box className="otp-inputs-container">
              {[0, 1, 2, 3].map((index) => (
                <Box
                  key={index}
                  className={`otp-input-box ${otp[index] ? 'filled' : ''} ${activeInput === index ? 'active' : ''}`}
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength="1"
                    value={otp[index]}
                    onChange={e => handleOtpChange(e.target, index)}
                    onFocus={() => setActiveInput(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="otp-input"
                  />
                </Box>
              ))}
            </Box>

            <Divider className="bottom-divider" />

            <Box className="buttons-container">
              <Box className="button-wrapper">
                <ButtonPrimary
                  type="submit"
                  name="CONTINUE"
                  onClick={handleSubmit}
                />
              </Box>
              <Box className="button-wrapper">
                <ButtonSecondary
                  name="BACK"
                  onClick={handleBack}
                />
              </Box>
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

export default OTPVerification;