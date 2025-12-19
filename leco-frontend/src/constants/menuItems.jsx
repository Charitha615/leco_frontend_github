import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import FolderIcon from "@mui/icons-material/Folder";
import UploadIcon from "@mui/icons-material/UploadFile";
import MapIcon from "@mui/icons-material/Map";
import SettingsIcon from "@mui/icons-material/Settings";

const menuItems = [
  { title: "Dashboard", icon: <DashboardIcon />, path: "overview" },
  {
    title: "Manage Users",
    icon: <PeopleIcon />,
    subItems: [
      { name: "User List", path: "users" },
      { name: "User Roles", path: "roles" },
    ],
  },
  {
    title: "Manage Projects",
    icon: <FolderIcon />,
    subItems: [
      { name: "Project List", path: "projects" },
      { name: "Create Project", path: "create-project" },
    ],
  },
  {
    title: "Upload GeoJson",
    icon: <UploadIcon />,
    path: "geojson",
  },
  {
    title: "Master Map",
    icon: <MapIcon />,
    path: "master-map",
  },
  {
    title: "Settings",
    icon: <SettingsIcon />,
    path: "settings",
  },
];

export default menuItems;
