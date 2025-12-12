// Thinking Process:
// 1. Layout คือโครงร่างหลักของเว็บไซต์ เปรียบเสมือนแม่พิมพ์
// 2. ทุกหน้าต้องมี Navbar อยู่ข้างบนเสมอ เลยเอา Navbar มาใส่ไว้ที่นี่
// 3. ส่วนเนื้อหาข้างล่างจะเปลี่ยนไปเรื่อยๆ ตามหน้า (Home, User, Admin) เลยใช้ <Outlet /> เป็นตัวแทน (Placeholder)

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div>
      {/* ใส่ Navbar ไว้ข้างบนทุกหน้า */}
      <Navbar />


      <div style={{ padding: '0' }}>
        {/* Outlet เป็นช่องว่างที่จะเอาหน้าอื่นๆ (Home, User, Admin) มาแสดง */}
        <Outlet />
      </div>
    </div>

  );
};
export default Layout;