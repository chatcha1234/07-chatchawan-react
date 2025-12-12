// Thinking Process:
// 1. หน้า Admin มีหน้าที่ 2 อย่างคือ "เพิ่มคนใหม่" และ "ลบคนเก่า" และ "ดูรายชื่อ"
// 2. แต่ Admin ไม่ได้เก็บข้อมูลเอง Admin รับข้อมูล (users) และคำสั่ง (createUser, deleteUser) มาจากลูกพี่ใหญ่ (App.jsx) ผ่าน props
// 3. มีฟอร์มกรอกข้อมูล (Form) ก็ต้องมี state (name, lastname, position) ไว้จดจำค่าที่พิมพ์อยู่
// 4. พอกดปุ่ม Save ก็เช็คก่อนว่ากรอกครบไหม ถ้าครบก็เรียกคำสั่ง createUser ที่ลูกพี่ให้มา
// 5. ตารางแสดงผลก็แคบวนลูป (map) แสดงข้อมูลทีละแถว ถ้าไม่มีข้อมูลก็โชว์แถวว่างๆ ไปก่อน

import { Link } from "react-router-dom";
import { useState } from "react";

const Admin = (props) => {
    // สร้าง state สำหรับเก็บค่าใน input ทั้ง 3 ช่อง
    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("");
    const [position, setPosition] = useState("");

    // ฟังก์ชันทำงานเมื่อกดปุ่ม Save
    const handleSave = () => {
        // ตรวจสอบว่ากรอกข้อมูลครบทุกช่องหรือไม่
        if (name && lastname && position) {
            // เรียกใช้ฟังก์ชัน createUser ที่ส่งมาจาก props เพื่อสร้าง user ใหม่
            props.createUser({ name, lastname, position });

            // ล้างค่าใน input ให้ว่างหลังจากบันทึกเสร็จ
            setName("");
            setLastname("");
            setPosition("");
        }
    };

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
            <h1>Home - Admin Section</h1>

            <div
                style={{
                    marginTop: "30px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "50px",
                }}
            >
                {/* ลิงก์ไปหน้า User */}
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

                {/* ลิงก์ไปหน้า Admin (หน้าปัจจุบัน) */}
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
                    textAlign: "left",
                    maxWidth: "800px",
                    margin: "50px auto",
                }}
            >
                <h3>Create User Here</h3>
                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "center",
                        marginTop: "20px",
                    }}
                >
                    {/* ช่องกรอกชื่อ */}
                    <input
                        type="text"
                        placeholder="Name"
                        value={name} // ผูกค่ากับ state name
                        onChange={(e) => setName(e.target.value)} // อัปเดต state เมื่อพิมพ์
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1,
                        }}
                    />
                    {/* ช่องกรอกนามสกุล */}
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastname} // ผูกค่ากับ state lastname
                        onChange={(e) => setLastname(e.target.value)} // อัปเดต state เมื่อพิมพ์
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1,
                        }}
                    />
                    {/* ช่องกรอกตำแหน่ง */}
                    <input
                        type="text"
                        placeholder="Position"
                        value={position} // ผูกค่ากับ state position
                        onChange={(e) => setPosition(e.target.value)} // อัปเดต state เมื่อพิมพ์
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1,
                        }}
                    />
                    {/* ปุ่ม Save */}
                    <button
                        onClick={handleSave} // กดแล้วไปทำงานที่ handleSave
                        style={{
                            padding: "10px 30px",
                            background: "#646cff",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            fontWeight: "bold",
                        }}
                    >
                        Save
                    </button>
                </div>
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
                            <th style={tableHeaderStyle}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.users.length === 0 ? (
                            // ถ้าไม่มีข้อมูล user แสดงแถวว่างๆ
                            <>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                    <td style={tableCellStyle}>&nbsp;</td>
                                </tr>
                            </>
                        ) : (
                            // ถ้ามี user ให้วนลูปแสดงทีละแถว
                            props.users.map((user) => (
                                <tr key={user.id}>
                                    <td style={tableCellStyle}>{user.name}</td>
                                    <td style={tableCellStyle}>{user.lastname}</td>
                                    <td style={tableCellStyle}>{user.position}</td>
                                    <td style={tableCellStyle}>
                                        {/* ปุ่ม Delete เรียก props.deleteUser เมื่อกด */}
                                        <span
                                            onClick={() => props.deleteUser(user.id)}
                                            style={{
                                                color: "red",
                                                cursor: "pointer",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            Delete
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Admin;
