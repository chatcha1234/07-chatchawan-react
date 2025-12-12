// Thinking Process:
// 1. หน้าแรก (Home) เอาไว้ต้อนรับ
// 2. เน้นตัวหนังสือใหญ่ๆ ให้รู้ว่านี่คือโปรแกรมอะไร
// 3. มีปุ่มกดแยกไป 2 ทาง คือ "ไปหน้า User" หรือ "ไปหน้า Admin"
// 4. ไม่มีความซับซ้อน เน้นสวยงามและใช้งานง่าย

import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            {/* หัวข้อหลัก */}
            <h1
                style={{
                    color: "black",
                    fontWeight: "bold",
                    fontSize: "48px",
                }}
            >
                Generation Thailand
            </h1>
            {/* หัวข้อรอง */}
            <h1
                style={{
                    color: "black",
                    fontWeight: "bold",
                    fontSize: "48px",
                }}
            >
                React - Assessment
            </h1>
            <div
                style={{
                    marginTop: "50px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "50px",
                }}
            >
                {/* ปุ่มไปหน้า User */}
                <Link to="/user">
                    <button
                        style={{
                            background: "white",
                            borderRadius: "10px",
                            width: "178px",
                            height: "56px",
                            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
                            fontSize: "16px",
                            fontWeight: "bold",
                            border: "none",
                            cursor: "pointer",
                            fontFamily: "Inter, sans-serif",
                        }}
                    >
                        User Home View
                    </button>
                </Link>

                {/* ปุ่มไปหน้า Admin */}
                <Link to="/admin">
                    <button
                        style={{
                            background: "white",
                            borderRadius: "10px",
                            width: "178px",
                            height: "56px",
                            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
                            fontSize: "16px",
                            fontWeight: "bold",
                            border: "none",
                            cursor: "pointer",
                            fontFamily: "Inter, sans-serif",
                        }}
                    >
                        Admin Home View
                    </button>
                </Link>
            </div>
        </div>
    );
};
export default Home;
