import { Link } from "react-router-dom"; // เอา Link มาใช้
import { useState } from "react"; // เอา useState มาใช้จำค่าที่พิมพ์ในช่อง

const Admin = ({ users, createUser, deleteUser }) => { // Component Admin รับ: รายชื่อ(users), ฟังก์ชันเพิ่ม(createUser), ฟังก์ชันลบ(deleteUser)
    const [name, setName] = useState(""); // ตัวจำค่าชื่อที่พิมพ์อยู่
    const [lastname, setLastname] = useState(""); // ตัวจำค่านามสกุลที่พิมพ์อยู่
    const [position, setPosition] = useState(""); // ตัวจำค่าตำแหน่งที่พิมพ์อยู่

    const handleSave = () => { // ฟังก์ชันเวลากดปุ่ม Save
        if (name && lastname && position) { // เช็คก่อนว่าพิมพ์ครบ 3 ช่องไหม
            createUser({ name, lastname, position }); // ถ้าครบ ก็เรียกฟังก์ชันสร้างคนใหม่ ส่งข้อมูลไปเลย
            setName(""); // เคลียร์ช่องชื่อให้ว่าง
            setLastname(""); // เคลียร์ช่องนามสกุลให้ว่าง
            setPosition(""); // เคลียร์ช่องตำแหน่งให้ว่าง
        }
    };

    const tableHeaderStyle = { // สไตล์หัวตาราง จะได้ไม่ต้องก๊อแปะหลายที
        padding: "10px",
        border: "1px solid #ccc",
        background: "#F5F5F5",
        fontWeight: "bold",
    };
    const tableCellStyle = { padding: "10px", border: "1px solid #ccc" }; // สไตล์ช่องตาราง

    return (
        <div style={{ textAlign: "center", padding: "50px" }}> {/* กล่องใหญ่สุด จัดกลาง */}
            <h1>Generation Thailand</h1>
            <h1>Home - Admin Section</h1> {/* หัวข้อบอกว่านี่หน้า Admin */}

            <div
                style={{
                    marginTop: "30px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "50px",
                }}
            >
                <Link to="/user"> {/* ปุ่มไปหน้า User */}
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
                <Link to="/admin"> {/* ปุ่มไปหน้า Admin (หน้าปัจจุบันนี่แหละ) */}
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
                    textAlign: "left", // ฟอร์มกรอกข้อมูล ชิดซ้ายสวยกว่า
                    maxWidth: "800px", // กว้างสุดไม่เกินนี้
                    margin: "50px auto", // จัดกึ่งกลางแนวนอน
                }}
            >
                <h3>Create User Here</h3> {/* ส่วนเพิ่มคนใหม่ */}
                <div
                    style={{
                        display: "flex", // เรียง input แนวนอน
                        gap: "20px", // ช่องห่างกันหน่อย
                        alignItems: "center",
                        marginTop: "20px",
                    }}
                >
                    <input
                        type="text"
                        placeholder="Name" // ข้อความจางๆ บอกว่าต้องกรอกชื่อ
                        value={name} // ผูกค่ากับ state name
                        onChange={(e) => setName(e.target.value)} // พิมพ์ปุ๊บ อัปเดต state name ปั๊บ
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1, // ยืดให้เต็มพื้นที่
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Last Name" // ข้อความจางๆ บอกว่าต้องกรอกนามสกุล
                        value={lastname} // ผูกค่ากับ state lastname
                        onChange={(e) => setLastname(e.target.value)} // พิมพ์ปุ๊บ อัปเดต state lastname ปั๊บ
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1,
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Position" // ข้อความจางๆ บอกว่าต้องกรอกตำแหน่ง
                        value={position} // ผูกค่ากับ state position
                        onChange={(e) => setPosition(e.target.value)} // พิมพ์ปุ๊บ อัปเดต state position ปั๊บ
                        style={{
                            padding: "10px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            flex: 1,
                        }}
                    />
                    <button
                        onClick={handleSave} // กดปุ่มแล้วไปเรียก handleSave
                        style={{
                            padding: "10px 30px",
                            background: "#646cff", // ปุ่มสีม่วงๆ 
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
                    alignItems: "center", // จัดตารางให้อยู่กลาง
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
                        width: "80%", // กว้าง 80% ของจอ
                        maxWidth: "800px", // แต่ไม่เกิน 800px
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
                            <th style={tableHeaderStyle}>Action</th> {/* คอลัมน์ปุ่ม DELETE */}
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? ( // ถ้าไม่มีคน (users เป็น 0)
                            // ก็โชว์ตารางเปล่าๆ รอไว้ก่อน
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
                            // ถ้ามีข้อมูล user แล้ว ก็วนลูปแสดงออกมา
                            users.map((user) => (
                                <tr key={user.id}> {/* ใส่ key กัน React งง */}
                                    <td style={tableCellStyle}>{user.name}</td>
                                    <td style={tableCellStyle}>{user.lastname}</td>
                                    <td style={tableCellStyle}>{user.position}</td>
                                    <td style={tableCellStyle}>
                                        <span
                                            onClick={() => deleteUser(user.id)} // กดแล้วไปเรียก deleteUser ส่ง id ไปให้ลบ
                                            style={{
                                                color: "red", // สีแดงเตือนภัย
                                                cursor: "pointer", // เมาส์รูปมือ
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

export default Admin; // ส่งออกไปใช้
