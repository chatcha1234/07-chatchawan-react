import { Link } from "react-router-dom"; // นำเข้าเครื่องมือสำหหรับสร้าง link

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "flex-end",
        padding: "20px 40px",
        borderBottom: "1px solid #000", // กำหนดเส้นแบ่ง
        background: "E5E5E5",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <Link
          to="/"
          style={{ color: "black", fontWeight: "bold", fontSize: "20px" }}
        >
          Home
        </Link>

        <Link
          to="/owner"
          style={{ color: "black", fontWeight: "bold", fontSize: "20px" }}
        >
          Owner
        </Link>
      </div>
    </nav>
  );
};
export default Navbar;