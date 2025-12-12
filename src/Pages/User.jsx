// Thinking Process:
// 1. หน้า User มีหน้าที่ดูข้อมูลอย่างเดียว ไม่ต้องแก้ไขอะไร
// 2. รับข้อมูลรายชื่อ (users) มาจาก App.jsx ผ่าน props เหมือนกัน
// 3. แสดงผลเป็นตาราง (Table) เหมือนหน้า Admin แต่ไม่มีปุ่มลบ
// 4. มีปุ่มกดสลับไปมาระหว่างหน้า User กับ Admin เพื่อความสะดวก

import { Link } from "react-router-dom";

const User = (props) => {
    // กำหนด style สำหรับหัวตาราง
    const tableHeaderStyle = {
        padding: "10px",
        border: "1px solid #ccc",
        background: "#F5F5F5",
        fontWeight: "bold",
    };

    // กำหนด style สำหรับช่องตาราง
    const tableCellStyle = { padding: "10px", border: "1px solid #ccc" };

    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            <h1>Generation Thailand</h1>
            <h1>Home - User Section</h1>

            <div
                style={{
                    marginTop: "30px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "50px",
                }}
            >
                {/* ลิงก์ไปหน้า User (หน้าปัจจุบัน) */}
                <Link to="/user">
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
                        User Home View
                    </button>
                </Link>

                {/* ลิงก์ไปหน้า Admin */}
                <Link to="/admin">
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
                    alignItems: "center",
                }}
            >
                <p
                    style={{
                        width: "80%",
                        maxWidth: "800px",
                        textAlign: "left",
                        marginBottom: "10px",
                        color: "#888",
                        fontSize: "0.9rem",
                    }}
                >
                    Table 1
                </p>
                <table
                    style={{
                        width: "80%",
                        maxWidth: "800px",
                        borderCollapse: "collapse",
                        background: "white",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                    }}
                >
                    <thead>
                        <tr>
                            <th style={tableHeaderStyle}>Name</th>
                            <th style={tableHeaderStyle}>Last Name</th>
                            <th style={tableHeaderStyle}>Position</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.users.length === 0 ? (
                            // ถ้าไม่มี user ให้แสดงแถวว่างๆ ไว้ก่อน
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
                            // ใช้ map วนลูปข้อมูล users ที่ได้มาจาก props เพื่อแสดงผลทีละแถว
                            props.users.map((user) => (
                                <tr key={user.id}>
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

export default User;
