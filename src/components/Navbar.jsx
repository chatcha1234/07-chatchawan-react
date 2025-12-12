import { Link } from "react-router-dom"; // เอา Link มาใช้แทน <a> จะได้เปลี่ยนหน้าแบบเนียนๆ

const Navbar = () => { // แถบเมนูด้านบน
  return (
    <nav
      style={{
        display: "flex", // จัดเรียงแบบยืดหยุ่น
        justifyContent: "flex-end", // ดันเมนูไปชิดขวา
        padding: "20px 40px", // เว้นขอบ บนล่าง 20, ซ้ายขวา 40
        borderBottom: "1px solid #000", // ขีดเส้นใต้สีดำสักหน่อย
        background: "E5E5E5", // สีพื้นหลังเทาๆ อ่อนๆ
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}> {/* กล่องรวมเมนู วางเรียงกัน ห่างกัน 20px */}
        <Link
          to="/" // กดแล้วกลับหน้าแรก
          style={{
            textDecoration: "none", // ไม่เอาเส้นใต้ตรงตัวหนังสือ
            color: "black", // ตัวหนังสือสีดำ
            fontWeight: "bold", // ตัวหนา
            fontSize: "20px", // ขนาด 20px
            fontFamily: "Inter, sans-serif", // ฟอนต์
          }}
        >
          Home
        </Link>

        <Link
          to="/owner" // กดแล้วไปดูหน้าเจ้าของ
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
export default Navbar; // ส่งออกไปใช้
