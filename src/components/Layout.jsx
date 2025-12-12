import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div>
      <Navbar />

      
      <div style={{padding:'0'}}>
        <Outlet/>
      </div>
    </div>
  
  );
};
export default Layout;