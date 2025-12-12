// Thinking Process:
// 1. Navbar คือเมนูแทบด้านบนที่ต้องมีทุกหน้า
// 2. ใช้ Link ของ react-router-dom เพื่อให้กดแล้วเปลี่ยนหน้าโดยไม่ต้องโหลดเว็บใหม่
// 3. จัดให้เมนูไปอยู่ด้านขวาสุด (flex-end) ตามดีไซน์มาตรฐาน

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    // แถบเมนูข้างบนสุด
    <nav
      style={{
        display: "flex",
        justifyContent: "flex-end", // จัดชิดขวา
        padding: "20px 40px",
        borderBottom: "1px solid #000",
        background: "E5E5E5",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        {/* ลิงก์ไปหน้าแรก */}
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "black",
            fontWeight: "bold",
            fontSize: "20px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Home
        </Link>

        {/* ลิงก์ไปหน้า Owner */}
        <Link
          to="/owner"
          style={{
            textDecoration: "none",
            color: "black",
            fontWeight: "bold",
            fontSize: "20px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Owner
        </Link>
      </div>
    </nav>
  );
};
export default Navbar;
