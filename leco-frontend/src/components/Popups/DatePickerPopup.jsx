import { useState } from 'react';
import dayjs from 'dayjs';
import { Box, Typography, Button, IconButton, ClickAwayListener } from '@mui/material';
import { ChevronLeft, ChevronRight, Edit } from '@mui/icons-material';

export default function DatePickerPopup({ value, onChange, onClose }) {
  const [startDate, setStartDate] = useState(value?.[0] || null);
  const [endDate, setEndDate] = useState(value?.[1] || null);
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectingEnd, setSelectingEnd] = useState(false);
  const [hoverDate, setHoverDate] = useState(null);

  // Get all days in the current month view
  const getDaysInMonth = () => {
    const startOfMonth = currentMonth.startOf('month');
    const endOfMonth = currentMonth.endOf('month');
    const days = [];
    
    // Add days from previous month to fill the first week
    const startDay = startOfMonth.day();
    for (let i = startDay - 1; i >= 0; i--) {
      days.push(startOfMonth.subtract(i + 1, 'day'));
    }
    
    // Add days of current month
    for (let i = 0; i < endOfMonth.date(); i++) {
      days.push(startOfMonth.add(i, 'day'));
    }
    
    // Add days from next month to fill the last week
    const totalCells = 42; // 6 weeks * 7 days
    while (days.length < totalCells) {
      days.push(days[days.length - 1].add(1, 'day'));
    }
    
    return days;
  };

  const handleDateClick = (date) => {
    if (!startDate || (startDate && endDate)) {
      // Start new selection
      setStartDate(date);
      setEndDate(null);
      setSelectingEnd(true);
      setHoverDate(null);
    } else if (selectingEnd) {
      // Complete the selection
      if (date.isBefore(startDate)) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setSelectingEnd(false);
      setHoverDate(null);
    }
  };

  const handleDateHover = (date) => {
    if (selectingEnd && startDate) {
      setHoverDate(date);
    }
  };

  const handleMouseLeave = () => {
    if (selectingEnd) {
      setHoverDate(null);
    }
  };

  const handleAccept = () => {
    if (startDate && endDate && onChange) {
      onChange([startDate, endDate]);
      if (onClose) onClose();
    }
  };

  const handleCancel = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectingEnd(false);
    setHoverDate(null);
    if (onClose) onClose();
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(currentMonth.add(direction, 'month'));
  };

  const isDateInRange = (date) => {
    if (!startDate || !endDate) return false;
    return (date.isAfter(startDate) && date.isBefore(endDate)) || date.isSame(startDate) || date.isSame(endDate);
  };

  const isDateInHoverRange = (date) => {
    if (!startDate || !hoverDate || !selectingEnd) return false;
    const sortedStart = startDate.isBefore(hoverDate) ? startDate : hoverDate;
    const sortedEnd = startDate.isBefore(hoverDate) ? hoverDate : startDate;
    return (date.isAfter(sortedStart) && date.isBefore(sortedEnd)) || date.isSame(sortedStart) || date.isSame(sortedEnd);
  };

  const isStartDate = (date) => {
    return startDate && date.isSame(startDate, 'day');
  };

  const isEndDate = (date) => {
    return endDate && date.isSame(endDate, 'day');
  };

  const isCurrentMonth = (date) => {
    return date.month() === currentMonth.month();
  };

  const getRangeText = () => {
    if (!startDate) return 'Start – End';
    if (!endDate && !hoverDate) return `${startDate.format('MMM D')} – Select end date`;
    if (!endDate && hoverDate) return `${startDate.format('MMM D')} – ${hoverDate.format('MMM D')}`;
    return `${startDate.format('MMM D')} – ${endDate.format('MMM D')}`;
  };

  const getDayPosition = (date, index) => {
    const weekIndex = Math.floor(index / 7);
    const dayIndex = index % 7;
    return { weekIndex, dayIndex };
  };

  const getRangePathStyle = (date, index) => {
    if (!startDate || !endDate) return {};
    
    const dateIndex = days.findIndex(d => d.isSame(date, 'day'));
    const startIndex = days.findIndex(d => d.isSame(startDate, 'day'));
    const endIndex = days.findIndex(d => d.isSame(endDate, 'day'));
    
    const sortedStartIndex = Math.min(startIndex, endIndex);
    const sortedEndIndex = Math.max(startIndex, endIndex);
    
    if (dateIndex < sortedStartIndex || dateIndex > sortedEndIndex) {
      return {};
    }

    const { weekIndex: currentWeek, dayIndex: currentDay } = getDayPosition(date, dateIndex);
    const { weekIndex: startWeek, dayIndex: startDay } = getDayPosition(startDate, sortedStartIndex);
    const { weekIndex: endWeek, dayIndex: endDay } = getDayPosition(endDate, sortedEndIndex);

    const minWeek = Math.min(startWeek, endWeek);
    const maxWeek = Math.max(startWeek, endWeek);
    const minDay = Math.min(startDay, endDay);
    const maxDay = Math.max(startDay, endDay);

    // Continuous coloring without gaps - using EFEFEF
    let pathStyle = {
      position: 'absolute',
      top: '1px',
      bottom: '1px',
      left: '0px',
      right: '0px',
      backgroundColor: '#EFEFEF',
      zIndex: 1,
    };

    // First row
    if (currentWeek === minWeek) {
      if (currentDay === minDay) {
        pathStyle.borderTopLeftRadius = '14px';
        pathStyle.borderBottomLeftRadius = currentWeek === maxWeek ? '14px' : '0px';
      }
      if (currentDay === maxDay && currentWeek === maxWeek) {
        pathStyle.borderTopRightRadius = '14px';
        pathStyle.borderBottomRightRadius = '14px';
      }
    }
    
    // Last row
    if (currentWeek === maxWeek && currentWeek !== minWeek) {
      if (currentDay === minDay) {
        pathStyle.borderTopLeftRadius = '0px';
        pathStyle.borderBottomLeftRadius = '14px';
      }
      if (currentDay === maxDay) {
        pathStyle.borderTopRightRadius = '0px';
        pathStyle.borderBottomRightRadius = '14px';
      }
    }

    return pathStyle;
  };

  const getHoverPathStyle = (date, index) => {
    if (!startDate || !hoverDate || !selectingEnd) return {};
    
    const dateIndex = days.findIndex(d => d.isSame(date, 'day'));
    const startIndex = days.findIndex(d => d.isSame(startDate, 'day'));
    const hoverIndex = days.findIndex(d => d.isSame(hoverDate, 'day'));
    
    const sortedStartIndex = Math.min(startIndex, hoverIndex);
    const sortedEndIndex = Math.max(startIndex, hoverIndex);
    
    if (dateIndex < sortedStartIndex || dateIndex > sortedEndIndex) {
      return {};
    }

    const { weekIndex: currentWeek, dayIndex: currentDay } = getDayPosition(date, dateIndex);
    const { weekIndex: startWeek, dayIndex: startDay } = getDayPosition(startDate, sortedStartIndex);
    const { weekIndex: endWeek, dayIndex: endDay } = getDayPosition(hoverDate, sortedEndIndex);

    const minWeek = Math.min(startWeek, endWeek);
    const maxWeek = Math.max(startWeek, endWeek);
    const minDay = Math.min(startDay, endDay);
    const maxDay = Math.max(startDay, endDay);

    // Dotted trail for hover - using EFEFEF
    let pathStyle = {
      position: 'absolute',
      top: '0px',
      bottom: '0px',
      left: '0px',
      right: '0px',
      background: `
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          #EFEFEF 2px,
          #EFEFEF 4px
        )
      `,
      zIndex: 1,
      borderRadius: '0px',
    };

    // First row
    if (currentWeek === minWeek) {
      if (currentDay === minDay) {
        pathStyle.borderTopLeftRadius = '16px';
        pathStyle.borderBottomLeftRadius = currentWeek === maxWeek ? '16px' : '0px';
      }
      if (currentDay === maxDay && currentWeek === maxWeek) {
        pathStyle.borderTopRightRadius = '16px';
        pathStyle.borderBottomRightRadius = '16px';
      }
    }
    
    // Last row
    if (currentWeek === maxWeek && currentWeek !== minWeek) {
      if (currentDay === minDay) {
        pathStyle.borderTopLeftRadius = '0px';
        pathStyle.borderBottomLeftRadius = '16px';
      }
      if (currentDay === maxDay) {
        pathStyle.borderTopRightRadius = '0px';
        pathStyle.borderBottomRightRadius = '16px';
      }
    }

    return pathStyle;
  };

  const days = getDaysInMonth();
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <ClickAwayListener onClickAway={onClose}>
      <Box>
        <Box
          sx={{
            width: '320px',
            backgroundColor: 'white',
            fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Header Section - Yellow Background */}
          <Box sx={{ 
            p: 3, 
            position: 'relative',
            backgroundColor: '#FFC801',
          }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: '#000000',
                textAlign: 'left',
                fontSize: '0.875rem',
                marginBottom: 1,
              }}
            >
              SELECT DATE RANGE
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 500,
                  color: '#000000',
                  textAlign: 'left',
                  fontSize: '1.5rem',
                  flex: 1,
                }}
              >
                {getRangeText()}
              </Typography>
              {(endDate || hoverDate) && (
                <IconButton
                  size="small"
                  sx={{
                    color: '#000000',
                    marginLeft: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.1)',
                    }
                  }}
                >
                  <Edit fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Box>

          {/* Month Navigation - White Background */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 2,
              gap: 2,
              backgroundColor: 'white',
            }}
          >
            <IconButton
              size="small"
              onClick={() => navigateMonth(-1)}
              sx={{ 
                color: '#000000',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }
              }}
            >
              <ChevronLeft />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                fontSize: '1rem',
                minWidth: '140px',
                textAlign: 'center',
                color: '#000000',
              }}
            >
              {currentMonth.format('MMMM YYYY')}
            </Typography>
            <IconButton
              size="small"
              onClick={() => navigateMonth(1)}
              sx={{ 
                color: '#000000',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }
              }}
            >
              <ChevronRight />
            </IconButton>
          </Box>

          {/* Calendar Grid - White Background */}
          <Box 
            sx={{ 
              p: 3, 
              pt: 0,
              backgroundColor: 'white',
            }}
            onMouseLeave={handleMouseLeave}
          >
            {/* Week day headers */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '4px',
                marginBottom: 2,
              }}
            >
              {weekDays.map((day) => (
                <Typography
                  key={day}
                  sx={{
                    textAlign: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#000000',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {day}
                </Typography>
              ))}
            </Box>

            {/* Calendar days */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '4px',
                position: 'relative',
              }}
            >
              {days.map((date, index) => {
                const isStart = isStartDate(date);
                const isEnd = isEndDate(date);
                const isCurrentMonthDay = isCurrentMonth(date);
                const inRange = isDateInRange(date);
                const inHoverRange = isDateInHoverRange(date);
                const isHoverEnd = hoverDate && date.isSame(hoverDate, 'day');

                return (
                  <Box
                    key={index}
                    onClick={() => handleDateClick(date)}
                    onMouseEnter={() => handleDateHover(date)}
                    sx={{
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      cursor: 'pointer',
                      '&:hover .date-circle': {
                        backgroundColor: inRange || inHoverRange ? 'rgba(239, 239, 239, 0.8)' : 'rgba(239, 239, 239, 0.4)',
                      },
                    }}
                  >
                    {/* Dotted hover trail */}
                    {inHoverRange && !isStart && !isHoverEnd && (
                      <Box sx={getHoverPathStyle(date, index)} />
                    )}

                    {/* Solid range path */}
                    {inRange && !isStart && !isEnd && (
                      <Box sx={getRangePathStyle(date, index)} />
                    )}

                    {/* Date number */}
                    <Box
                      className="date-circle"
                      sx={{
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        fontWeight: isStart || isEnd || isHoverEnd ? 600 : 400,
                        fontSize: isStart || isEnd || isHoverEnd ? '0.95rem' : '0.875rem',
                        backgroundColor: isStart || isEnd ? '#FFC801' : 
                                       isHoverEnd ? 'rgba(255, 200, 1, 0.4)' :
                                       inRange ? '#EFEFEF' : 
                                       'transparent',
                        color: (isStart || isEnd) ? '#000000' : 
                              isHoverEnd ? '#000000' :
                              (isCurrentMonthDay ? '#000000' : '#666666'),
                        position: 'relative',
                        zIndex: 2,
                        '&:hover': {
                          backgroundColor: (isStart || isEnd) ? '#FFC801' : 
                                         isHoverEnd ? 'rgba(255, 200, 1, 0.6)' :
                                         (inRange || inHoverRange) ? 'rgba(239, 239, 239, 0.8)' : 
                                         'rgba(239, 239, 239, 0.4)',
                        },
                        transition: 'all 0.2s ease',
                        border: (inHoverRange && !isStart && !isHoverEnd) ? '1px solid #EFEFEF' : 'none',
                      }}
                    >
                      {date.date()}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Action Buttons - White Background */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 3,
              backgroundColor: 'white',
            }}
          >
            <Button
              onClick={handleCancel}
              size="small"
              sx={{
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.875rem',
                color: '#000000',
                minWidth: 'auto',
                padding: '4px 8px',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                  borderRadius: '4px',
                },
              }}
            >
              CANCEL
            </Button>
            <Button
              onClick={handleAccept}
              size="small"
              disabled={!startDate || !endDate}
              sx={{
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.875rem',
                color: !startDate || !endDate ? '#666666' : '#FFC801',
                minWidth: 'auto',
                padding: '4px 8px',
                '&:hover': {
                  backgroundColor: 'rgba(255, 200, 1, 0.1)',
                  borderRadius: '4px',
                },
                '&.Mui-disabled': {
                  color: '#666666',
                },
              }}
            >
              OK
            </Button>
          </Box>
        </Box>
      </Box>
    </ClickAwayListener>
  );
}