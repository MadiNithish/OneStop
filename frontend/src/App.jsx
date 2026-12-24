import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Careers from "./pages/Careers";
import Colleges from "./pages/Colleges";
import HigherStudies from "./pages/HigherStudies";
import LearningPaths from "./pages/LearningPaths";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
const secured = (element) => <ProtectedRoute>{element}</ProtectedRoute>;
function App() {
 return <BrowserRouter><Routes>
  <Route path="/" element={<Home/>}/><Route path="/register" element={<Register/>}/><Route path="/login" element={<Login/>}/>
  <Route path="/dashboard" element={secured(<Dashboard/>)}/><Route path="/profile" element={secured(<Profile/>)}/><Route path="/careers" element={secured(<Careers/>)}/><Route path="/colleges" element={secured(<Colleges/>)}/><Route path="/higher-studies" element={secured(<HigherStudies/>)}/><Route path="/learning-paths" element={secured(<LearningPaths/>)}/>
  <Route path="/admin" element={<ProtectedRoute admin><AdminDashboard/></ProtectedRoute>}/><Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes></BrowserRouter>;
}
export default App;
