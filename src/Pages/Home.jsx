import { Link } from "react-router-dom"; // นำเข้า Link component สำหรับการทำ routing

const Home = () => { // สร้าง Home component
    return ( // ส่งคืน JSX
        <div style={{ textAlign: "center", padding: "50px" }}> {/* Container หลัก จัดกึ่งกลางและเพิ่ม padding */}
            <h1
                style={{
                    color: "black", // สีตัวอักษรดำ
                    fontWeight: "bold", // ตัวหนา
                    fontSize: "48px", // ขนาด 48px
                }}
            >
                Generation Thailand {/* หัวข้อแรก */}
            </h1>
            <h1
                style={{
                    color: "black", // สีตัวอักษรดำ
                    fontWeight: "bold", // ตัวหนา
                    fontSize: "48px", // ขนาด 48px
                }}
            >
                React - Assessment {/* หัวข้อที่สอง */}
            </h1>
            <div
                style={{
                    marginTop: "50px", // ระยะห่างด้านบน
                    display: "flex", // ใช้ Flexbox
                    justifyContent: "center", // จัดกึ่งกลางแนวนอน
                    gap: "50px", // ระยะห่างระหว่างปุ่ม
                }}
            >
                <Link to="/user"> {/* ลิงก์ไปหน้า user */}
                    <button
                        style={{
                            background: "white", // พื้นหลังขาว
                            borderRadius: "10px", // มุมโค้งมน
                            width: "178px", // ความกว้าง
                            height: "56px", // ความสูง
                            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)", // เงา
                            fontSize: "16px", // ขนาดตัวอักษร
                            fontWeight: "bold", // ตัวหนา
                            border: "none", // ไม่มีเส้นขอบ
                            cursor: "pointer", // เปลี่ยน cursor เป็นรูปมือ
                            fontFamily: "Inter, sans-serif", // ฟอนต์
                        }}
                    >
                        User Home View {/* ข้อความบนปุ่ม */}
                    </button>
                </Link>
                <Link to="/admin"> {/* ลิงก์ไปหน้า admin */}
                    <button
                        style={{
                            background: "white", // พื้นหลังขาว
                            borderRadius: "10px", // มุมโค้งมน
                            width: "178px", // ความกว้าง
                            height: "56px", // ความสูง
                            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)", // เงา
                            fontSize: "16px", // ขนาดตัวอักษร
                            fontWeight: "bold", // ตัวหนา
                            border: "none", // ไม่มีเส้นขอบ
                            cursor: "pointer", // เปลี่ยน cursor เป็นรูปมือ
                            fontFamily: "Inter, sans-serif", // ฟอนต์
                        }}
                    >
                        Admin Home View {/* ข้อความบนปุ่ม */}
                    </button>
                </Link>
            </div>
        </div>
    );
};
export default Home; // ส่งออก Home component
