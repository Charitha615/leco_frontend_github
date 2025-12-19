import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Collapse from '@mui/material/Collapse';
import Badge from '@mui/material/Badge';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import GridViewIcon from '@mui/icons-material/GridView';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MapIcon from '@mui/icons-material/Map';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ListIcon from '@mui/icons-material/List';
import AddIcon from '@mui/icons-material/Add';
import CategoryIcon from '@mui/icons-material/Category';
import PeopleIcon from '@mui/icons-material/People';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SecurityIcon from '@mui/icons-material/Security';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link, useLocation } from 'react-router-dom';

const drawerWidth = 280;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
  backgroundColor: '#ffffff',
  color: '#1e293b',
  borderRight: '1px solid #e2e8f0',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(8)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(9)} + 1px)`,
  },
  backgroundColor: '#ffffff',
  color: '#1e293b',
  borderRight: '1px solid #e2e8f0',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  backgroundColor: '#ffffff',
  color: '#1e293b',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  borderBottom: '1px solid #ffffffff',
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    '& .MuiDrawer-paper': {
      '&::-webkit-scrollbar': {
        display: 'none',
      },
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    },
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  }),
);

// Custom styled components for sidebar items
const SidebarListItemButton = styled(ListItemButton)(({ theme, selected }) => ({
  minHeight: 48,
  margin: '4px 8px',
  borderRadius: '8px',
  justifyContent: 'initial',
  px: 2.5,
  backgroundColor: selected ? '#3b82f6' : 'transparent',
  '&:hover': {
    backgroundColor: selected ? '#3b82f6' : '#ffffffff',
  },
  '& .MuiListItemIcon-root': {
    color: selected ? '#ffffff' : '#64748b',
    minWidth: 0,
    mr: 3,
    justifyContent: 'center',
  },
  '& .MuiListItemText-primary': {
    color: selected ? '#ffffff' : '#475569',
    fontWeight: selected ? 600 : 400,
  },
}));

const SubMenuListItemButton = styled(ListItemButton)(({ theme, selected }) => ({
  minHeight: 40,
  margin: '2px 8px',
  borderRadius: '6px',
  paddingLeft: '48px',
  backgroundColor: selected ? '#3b82f6' : 'transparent',
  '&:hover': {
    backgroundColor: selected ? '#3b82f6' : '#ffffffff',
  },
  '& .MuiListItemIcon-root': {
    color: selected ? '#ffffff' : '#64748b',
    minWidth: 0,
    mr: 2,
    justifyContent: 'center',
  },
  '& .MuiListItemText-primary': {
    color: selected ? '#ffffff' : '#475569',
    fontSize: '0.875rem',
  },
}));

export default function MiniDrawer({ children }) {
  const theme = useTheme();
  const location = useLocation();
  const [open, setOpen] = React.useState(true);
  const [expandedMenu, setExpandedMenu] = React.useState(null);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => {
    setOpen(false);
    setExpandedMenu(null);
  };

  const handleToggleSubMenu = (menu) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  // Check if current path matches menu item
  const isActive = (path) => location.pathname === path;

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 3,
              ...(open && { display: 'none' }),
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600, color: '#1e293b' }}>
            Leco
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <StorefrontIcon sx={{ color: '#64748b' }} />
              <Typography variant="subtitle1" noWrap sx={{ color: '#475569', fontWeight: 500 }}>
                Head Office
              </Typography>
            </Box>

            <Badge badgeContent={3} color="error">
              <IconButton color="inherit">
                <NotificationsIcon sx={{ color: '#64748b' }} />
              </IconButton>
            </Badge>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" open={open}>
        <DrawerHeader sx={{ justifyContent: 'space-between', px: 2, borderBottom: '1px solid #ffffffff' }}>
          {open && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
              <Avatar
                sx={{
                  width: 44,
                  height: 44,
                  bgcolor: '#3b82f6',
                  border: '2px solid #dbeafe'
                }}
              >
                JD
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" fontWeight={600} color="#1e293b">
                  John Doe
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Administrator
                </Typography>
              </Box>
            </Box>
          )}
          <IconButton onClick={handleDrawerClose} sx={{ color: '#64748b' }}>
            {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>

        <Box sx={{ overflow: 'hidden', '&:hover': { overflow: 'auto' } }}>
          <List sx={{ px: 1, py: 2 }}>
            {/* Dashboard */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/dashboard"
                selected={isActive('/dashboard')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <GridViewIcon />
                </ListItemIcon>
                <ListItemText primary="Dashboard" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Manage Components with Sub-menu */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                onClick={() => handleToggleSubMenu('components')}
                selected={expandedMenu === 'components' || location.pathname.includes('/components')}
                sx={{ gap: 1.3 }}
              >
                <ListItemIcon>
                  <SettingsIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Components" sx={{ opacity: open ? 1 : 0 }} />
                {open && (
                  <ExpandMoreIcon
                    sx={{
                      transform: expandedMenu === 'components' ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s',
                      color: expandedMenu === 'components' ? '#ffffff' : '#64748b'
                    }}
                  />
                )}
              </SidebarListItemButton>
              <Collapse in={expandedMenu === 'components' && open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  <SubMenuListItemButton
                    component={Link}
                    to="/components/createcomponents"
                    selected={isActive('/components/createcomponents')}
                  >
                    <ListItemIcon>
                      <AddIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Create components" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/components/componentslist"
                    selected={isActive('/components/componentslist')}
                  >
                    <ListItemIcon>
                      <ListIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Components list" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/components/creategroupcomponents"
                    selected={isActive('/components/creategroupcomponents')}
                  >
                    <ListItemIcon>
                      <CategoryIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Create group components" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/components/groupcomponentslist"
                    selected={isActive('/components/groupcomponentslist')}
                  >
                    <ListItemIcon>
                      <ListIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Group components list" />
                  </SubMenuListItemButton>
                </List>
              </Collapse>
            </ListItem>

            {/* Deviation Request */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/deviationrequest"
                selected={isActive('/deviationrequest')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <AltRouteIcon />
                </ListItemIcon>
                <ListItemText primary="Deviation Request" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Manage Users with Sub-menu */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                onClick={() => handleToggleSubMenu('users')}
                selected={expandedMenu === 'users' || location.pathname.includes('/users')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <GroupAddIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Users" sx={{ opacity: open ? 1 : 0 }} />
                {open && (
                  <ExpandMoreIcon
                    sx={{
                      transform: expandedMenu === 'users' ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s',
                      color: expandedMenu === 'users' ? '#ffffff' : '#64748b'
                    }}
                  />
                )}
              </SidebarListItemButton>
              <Collapse in={expandedMenu === 'users' && open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  <SubMenuListItemButton
                    component={Link}
                    to="/userregistration"
                    selected={isActive('/userregistration')}
                    sx={{ gap: 1.5 }}
                  >
                    <ListItemIcon>
                      <PeopleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="User Registration" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/userlist"
                    selected={isActive('/userlist')}
                    sx={{ gap: 1.5 }}
                  >
                    <ListItemIcon>
                      <AdminPanelSettingsIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="User List" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/createuserrole"
                    selected={isActive('/createuserrole')}
                    sx={{ gap: 1.5 }}
                  >
                    <ListItemIcon>
                      <SecurityIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Create User Roles" />
                  </SubMenuListItemButton>
                  <SubMenuListItemButton
                    component={Link}
                    to="/userrolelist"
                    selected={isActive('/userrolelist')}
                    sx={{ gap: 1.5 }}
                  >
                    <ListItemIcon>
                      <SecurityIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="User Role List" />
                  </SubMenuListItemButton>
                </List>
              </Collapse>
            </ListItem>

            {/* Manage Projects with Sub-menu */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/manage-projects"
                selected={isActive('/manage-projects')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <InsertDriveFileIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Projects" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Manage Customers */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/manage-customer"
                selected={isActive('/manage-customer')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <PeopleIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Customers" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Upload Geojson */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/upload-geojson"
                selected={isActive('/upload-geojson')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <UploadFileIcon />
                </ListItemIcon>
                <ListItemText primary="Upload Geojson" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Asset Report */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/asset-report"
                selected={isActive('/asset-report')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <AssessmentIcon />
                </ListItemIcon>
                <ListItemText primary="Asset Report" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Master Map */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/master-map"
                selected={isActive('/master-map')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <MapIcon />
                </ListItemIcon>
                <ListItemText primary="Master Map" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Master Diagram */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/master-diagram"
                selected={isActive('/master-diagram')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <AccountTreeIcon />
                </ListItemIcon>
                <ListItemText primary="Master Diagram" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>

            {/* Manage Logs */}
            <ListItem disablePadding sx={{ display: 'block', mb: 1 }}>
              <SidebarListItemButton
                component={Link}
                to="/manage-logs"
                selected={isActive('/manage-logs')}
                sx={{ gap: 1.5 }}
              >
                <ListItemIcon>
                  <WorkHistoryIcon />
                </ListItemIcon>
                <ListItemText primary="Manage Logs" sx={{ opacity: open ? 1 : 0 }} />
              </SidebarListItemButton>
            </ListItem>
          </List>

          {/* Logout Section */}
          <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
            <SidebarListItemButton sx={{ gap: 1.5 }}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" sx={{ opacity: open ? 1 : 0 }} />
            </SidebarListItemButton>
          </Box>
        </Box>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 0, backgroundColor: '#ffffffff' }}>
        <DrawerHeader />
        {children}
      </Box>
    </Box>
  );
}