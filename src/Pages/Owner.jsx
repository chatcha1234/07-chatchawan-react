import { Link } from "react-router-dom"; // เอา Link มา
import profileImage from "../assets/image.png"; // ดึงไฟล์รูป profile มาจาก folder assets

const Owner = () => { // หน้า Owner แนะนำตัว
    return (
        <div style={{ textAlign: "center", padding: '50px', display: "flex", flexDirection: "column", alignItems: "center" }}> {/* จัดทุกอย่างให้อยู่กลางจอ */}
            <h1 style={{ fontSize: "32px" }}>07_Chatchawan(Chut) JSD11</h1> {/* ชื่อกับรุ่นของเรา */}
            <div style={{ margin: "10px" }}> {/* กล่องใส่รูป */}
                <img src={profileImage} alt="Owner Profile" style={{ width: "200px", borderRadius: "100%", objectFit: "cover" }} /> {/* รูปวงกลม สวยๆ */}
            </div>
            <h2 style={{ marginTop: "20px", fontSize: "14px" }}>Short Biography:</h2> {/* หัวข้อประวัติย่อ */}
            <p style={{ marginTop: "20px" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. At omnis vero nulla sed minima praesentium, inventore dicta porro, voluptates, pariatur architecto atque eaque. Iste, perferendis. Autem voluptas optio nihil dolorem molestias, dolores nobis, odit nam iure deserunt unde cupiditate similique commodi ducimus laudantium repellat illo quos veniam quae quasi est?</p> {/* คำบรรยายยาวๆ (ข้อความสมมติ) ไว้ก่อน */}
        </div>
    );
};

export default Owner; // ส่งออกไปใช้