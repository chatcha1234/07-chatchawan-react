import { Outlet } from "react-router-dom"; // เครื่องมือที่คอยบอกว่าจะเอาเนื้อหาหน้าไหนมาแหย่ไว้ตรงกลาง
import Navbar from "./Navbar"; // แถบเมนูด้านบนที่ทำไว้

const Layout = () => { // โครงร่างหลักของหน้าเว็บ
  return (
    <div>
      <Navbar /> {/* แปะเมนูไว้ด้านบนก่อนเลย */}


      <div style={{ padding: '0' }}> {/* กล่องเนื้อหาหลัก */}
        <Outlet /> {/* เนื้อหาของแต่ละหน้า (User, Admin, Home) จะถูกเอามาแปะตรงนี้แหละ */}
      </div>
    </div>

  );
};
export default Layout; // ส่งออกไปให้คนอื่นใช้