// Thinking Process:
// 1. หน้าแนะนำตัวเจ้าของโปรเจกต์ (Owner)
// 2. ใส่รูปตัวเอง ใส่ชื่อ ใส่ประวัติย่อๆ (Biography)
// 3. จัดหน้าจอให้อยู่ตรงกลาง ดูสะอาดตา
// 4. เป็นหน้า static ง่ายๆ ไม่มีการคำนวณอะไรมากมาย

import { Link } from "react-router-dom";
import profileImage from "../assets/image.png"; // นำรููปภาพมาใช้

const Owner = () => {
    return (
        // container หลัก จัดกึ่งกลาง
        <div style={{ textAlign: "center", padding: '50px', display: "flex", flexDirection: "column", alignItems: "center" }}>
            {/* ชื่อและรุ่น */}
            <h1 style={{ fontSize: "32px" }}>07_Chatchawan(Chut) JSD11</h1>

            {/* รูปโปรไฟล์ */}
            <div style={{ margin: "10px" }}>
                <img src={profileImage} alt="Owner Profile" style={{ width: "200px", borderRadius: "100%", objectFit: "cover" }} />
            </div>

            {/* ประวัติย่อ */}
            <h2 style={{ marginTop: "20px", fontSize: "14px" }}>Short Biography:</h2>
            <p style={{ marginTop: "20px" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. At omnis vero nulla sed minima praesentium, inventore dicta porro, voluptates, pariatur architecto atque eaque. Iste, perferendis. Autem voluptas optio nihil dolorem molestias, dolores nobis, odit nam iure deserunt unde cupiditate similique commodi ducimus laudantium repellat illo quos veniam quae quasi est?</p>
        </div>
    );
};

export default Owner;