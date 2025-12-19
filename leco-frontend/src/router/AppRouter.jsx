import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Authentication/Login";
import ForgotPassword from "../pages/Authentication/ForgotPassword";
import OTPVerification from "../pages/Authentication/OTPVerification";
import ChangePassword from "../pages/Authentication/ChangePassword";
import Dashboard from "../pages/Dashboard/Dashboard";
import Test from "../pages/Testing/test"
import DeviationRequest from "../pages/Deviation_Request/DeviationRequest";
import AssetsReport from "../pages/Assets_Report/AssetsReport";
import LogsData from "../pages/Logs_Data/LogsData";
import User_registration from "../pages/Manage Users/User_registration";
import UserList from "../pages/Manage Users/User_list";
import View_user from "../pages/Manage Users/View_user";
import Update_user from "../pages/Manage Users/update_user";
import Reset_password from "../pages/Manage Users/reset_password";
import Create_userrole from "../pages/Manage Users/Create_userrole";
import UserRole_list from "../pages/Manage Users/UserRole_list";
import Edit_userrole from "../pages/Manage Users/edit_userrole";
import GeoDrawing from "../pages/geodrawing/geodrawing";
import GeoNodeSetup  from "../pages/geodrawing/GeoNodeSetup";
import CreateComponents from "../pages/Manage_Component/Create_components/CreateComponents";
import ComponentsList from "../pages/Manage_Component/Components_list/ComponentsList";
import CreateGroupComponents from "../pages/Manage_Component/Create_group_components/CreateGroupComponents";
import GroupComponentsList from "../pages/Manage_Component/Group_components_list/GroupComponentsList";
import MasterMap from "../pages/Master_Map/MasterMap";
import MasterDiagram from "../pages/Master_Diagram/MasterDiagram"
import SelectComponentsMap from "../pages/Select_Components_Map/SelectComponentsMap";
import ProcessMapArea from "../pages/Process_Map_area/ProcessMapArea"
import GeoDrawing2 from "../pages/Geodrawing/Geodrawing2";
import GeoNodeEdit from "../pages/Geo_Node_Edit/GeoNodeEdit";
import DiagramEdit from "../pages/DiagramEdit/DiagramEdit";
import MapEdit from "../pages/MapEdit/MapEdit";
import MasterMapMerge from "../pages/MasterMapMerge/MasterMapMerge";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/otp-verification" element={<OTPVerification />} />
                <Route path="/changepassword" element={<ChangePassword />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/test" element={<Test />} />
                <Route path="/deviationrequest" element={<DeviationRequest />} />
                <Route path="/asset-report" element={<AssetsReport />} />
                <Route path="/manage-logs" element={<LogsData />} />
                <Route path="/userregistration" element={<User_registration />} />
                <Route path="/userlist" element={<UserList />} />
                <Route path="/viewuser" element={<View_user />} />
                <Route path="/updateuser" element={<Update_user />} />
                <Route path="/resetpassword" element={<Reset_password />} />
                <Route path="/createuserrole" element={<Create_userrole />} />
                <Route path="/userrolelist" element={<UserRole_list/>}/>
                <Route path="/edituserrole" element={<Edit_userrole/>}/>
                <Route path="/geodrawing" element={<GeoDrawing/>}/>
                <Route path="/geo-node-setup" element={<GeoNodeSetup />}/>
                <Route path="/components/createcomponents" element={<CreateComponents />} />
                <Route path="/components/componentslist" element={<ComponentsList />} />
                <Route path="/components/creategroupcomponents" element={<CreateGroupComponents />} />
                <Route path="/components/groupcomponentslist" element={<GroupComponentsList />} />
                <Route path="/master-map" element={<MasterMap />} />
                <Route path="/master-diagram" element={<MasterDiagram />} />
                <Route path="/select-components-map" element={<SelectComponentsMap />} />
                <Route path="/process-map-area" element={<ProcessMapArea />} />
                <Route path="/geodrawing2" element={<GeoDrawing2/>}/>
                <Route path="/geo-node-edit" element={<GeoNodeEdit />} />
                <Route path="/diagram-edit" element={<DiagramEdit />} />
                <Route path="/map-edit" element={<MapEdit />} />
                <Route path="/master-map-merge" element={<MasterMapMerge />} />

            </Routes>
        </BrowserRouter>
    );
}