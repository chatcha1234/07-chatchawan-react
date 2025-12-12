import { Link } from "react-router-dom"; // เอา Link มาใช้ไปหน้าอื่น

const User = ({ users }) => { // รับข้อมูล users มาจาก App.jsx
    const tableHeaderStyle = { // สไตล์หัวตาราง แยกออกมาเขียนตรงนี้จะได้แก้ที่เดียว
        padding: "10px",
        border: "1px solid #ccc", // เส้นขอบเทาๆ
        background: "#F5F5F5", // พื้นหลังหัวตารางสีเทาอ่อน
        fontWeight: "bold", // ตัวหนา
    };
    const tableCellStyle = { padding: "10px", border: "1px solid #ccc" }; // สไตล์ช่องในตาราง

    return (
        <div style={{ textAlign: "center", padding: "50px" }}> {/* จัดกลางทั้งหน้า เว้นขอบ 50px */}
            <h1>Generation Thailand</h1> {/* หัวข้อ */}
            <h1>Home - User Section</h1> {/* หัวข้อย่อยบอกว่านี่หน้า User นะ */}

            <div
                style={{
                    marginTop: "30px",
                    display: "flex", // วางเรียงแนวนอน
                    justifyContent: "center", // อยู่ตรงกลาง
                    gap: "50px", // ปุ่มห่างกัน
                }}
            >
                <Link to="/user"> {/* ปุ่มไปหน้า User (หน้าตัวเองนี่แหละ) */}
                    <button
                        style={{
                            padding: "20px 40px",
                            fontSize: "1.2rem",
                            fontWeight: "bold",
                            background: "white",
                            border: "none",
                            borderRadius: "10px", // มุมมน
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)", // เงา
                            cursor: "pointer", // เมาส์เป็นรูปมือ
                        }}
                    >
                        User Home View
                    </button>
                </Link>
                <Link to="/admin"> {/* ปุ่มไปหน้า Admin */}
                    <button
                        style={{
                            padding: "20px 40px",
                            fontSize: "1.2rem",
                            fontWeight: "bold",
                            background: "white",
                            border: "none",
                            borderRadius: "10px",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            cursor: "pointer",
                        }}
                    >
                        Admin Home View
                    </button>
                </Link>
            </div>

            <div
                style={{
                    marginTop: "50px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center", // จัดตารางให้อยู่ตรงกลาง
                }}
            >
                <p
                    style={{
                        width: "80%", // กว้างเกือบเต็ม
                        maxWidth: "800px", // แต่ม่าเกิน 800px
                        textAlign: "left", // ตัวหนังสือชิดซ้าย
                        marginBottom: "10px", // เว้นร่างจากตารางหน่อย
                        color: "#888", // สีเทาจางๆ
                        fontSize: "0.9rem",
                    }}
                >
                    Table 1
                </p>
                <table
                    style={{
                        width: "80%",
                        maxWidth: "800px",
                        borderCollapse: "collapse", // เส้นขอบตารางชิดกัน
                        background: "white",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                    }}
                >
                    <thead>
                        <tr>
                            <th style={tableHeaderStyle}>Name</th> {/* หัวข้อชื่อ */}
                            <th style={tableHeaderStyle}>Last Name</th> {/* หัวข้อนามสกุล */}
                            <th style={tableHeaderStyle}>Position</th> {/* หัวข้อตำแหน่ง */}
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? ( // เช็คว่ามีข้อมูล user ส่งมาไหม
                            // ถ้ายังไม่มี (หรือโหลดไม่เสร็จ) ก็โชว์ตารางเปล่าๆ ไปก่อน
                            <>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                            </>
                        ) : (
                            // ถ้ามีข้อมูลแล้ว ก็วนลูป (map) เอาข้อมูลออกมาแสดงทีละบรรทัด
                            users.map((user) => (
                                <tr key={user.id}> {/* ต้องมี key ให้ React รู้ว่าบรรทัดไหนเป็นบรรทัดไหน */}
                                    <td style={tableCellStyle}>{user.name}</td>
                                    <td style={tableCellStyle}>{user.lastname}</td>
                                    <td style={tableCellStyle}>{user.position}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default User; // ส่งออกไปใช้
