import { useState, useEffect, useCallback } from "react"; // ดึงของดีจาก React มาใช้: useState ไว้จำค่า, useEffect ไว้ทำตอนเปิดหน้าเว็บ, useCallback ไว้กันฟังก์ชันสร้างใหม่บ่อยๆ
import { BrowserRouter, Routes, Route } from "react-router-dom"; // เครื่องมือช่วยเปลี่ยนหน้าโดยไม่ต้องโหลดใหม่
import Layout from "./components/Layout"; // โครงหน้าเว็บหลัก (พวก Navbar อะไรแบบนี้)
import Navbar from "./components/Navbar"; // เมนูบาร์ข้างบน
import Home from "./Pages/Home"; // หน้าแรก
import Owner from "./Pages/Owner"; // หน้าแนะนำตัวเรา
import User from "./Pages/User"; // หน้าสำหรับ User ดูข้อมูล
import Admin from "./Pages/Admin"; // หน้าแอดมิน ไว้จัดการข้อมูล


const mockApiUrl = "https://67eca027aa794fb3222e43e2.mockapi.io/members"; // ลิงก์เก็บข้อมูลหลังบ้าน (API)

const App = () => { // พระเอกของเรา Component หลักของเว็บ
  const [users, setUsers] = useState([]); // กล่องเก็บรายชื่อคน เริ่มต้นเป็นกล่องเปล่าๆ


  const fetchUsers = useCallback(async () => { // ฟังก์ชันไปดึงรายชื่อคนจาก API (ใช้ useCallback จะได้ไม่สร้างใหม่ตอน render ซ้ำๆ)
    try {
      const response = await fetch(mockApiUrl); // ยิง request ไปขอข้อมูล
      if (response.ok) { // ถ้าฝั่งนู้นบอกโอเค ส่งข้อมูลมาแล้ว
        const data = await response.json(); // แปลงเกี่ยวเป็น JSON ที่เราอ่านรู้เรื่อง
        setUsers(data); // เอาข้อมูลใส่กล่อง users ไว้
      } else {
        console.error("Failed to fetch data"); // ถ้ามีปัญหา ฟ้องใน console หน่อย
      }
    } catch (error) { // ถ้าซวย error ขัดข้องทางเทคนิค
      console.error("Error fetching data:", error); // ปริ้น error ออกมาดู
    }
  }, []); // ใส่ [] ว่างๆ ไว้ บอกว่าสร้างฟังก์ชันนี้ทีเดียวพอตอนเริ่ม


  useEffect(() => { // สั่งให้ทำงานตอนเปิดหน้าเว็บมาครั้งแรก
    fetchUsers(); // ไปดึงข้อมูลมาแสดงเลย
  }, [fetchUsers]); // รอดูว่าถ้า fetchUsers เปลี่ยน (ซึ่งไม่เปลี่ยนหรอก) ให้ทำใหม่


  const createUser = async (user) => { // ฟังก์ชันสร้าง user ใหม่
    try {
      const response = await fetch(mockApiUrl, { // ส่งข้อมูลไปที่เดิม แต่บอกว่าเป็น POST (เพิ่มของ)
        method: "POST",
        headers: {
          "Content-Type": "application/json", // บอกเค้าว่าเราส่งไปเป็น JSON นะ
        },
        body: JSON.stringify(user), // แปลงข้อมูลคนที่จะเพิ่มเป็น text ส่งไป
      });
      if (response.ok) { // ถ้าเพิ่มสำเร็จ
        fetchUsers(); // รีโหลดข้อมูลใหม่ จะได้เห็นชื่อที่เพิ่งเพิ่มทันที
      }
    } catch (error) { // ถ้าพัง
      console.error("Error creating user:", error); // บอก error มา
    }
  };

  const deleteUser = async (id) => { // ฟังก์ชันลบ user ตาม ID
    try {
      const response = await fetch(`${mockApiUrl}/${id}`, { // ยิงไปที่ url เดิมแต่เติม id คนที่จะลบ
        method: "DELETE", // บอกว่าเป็น DELETE (ลบนะจ๊ะ)
      });
      if (response.ok) { // ถ้าลบเสร็จ
        fetchUsers(); // รีโหลดข้อมูลใหม่ คนที่โดนลบจะได้หายไปจากหน้าจอ
      }
    } catch (error) { // ถ้าพัง
      console.error("Error deleting user:", error); // ฟ้อง error
    }
  };

  return ( // ส่วนแสดงผลหน้าจอ
    <BrowserRouter> {/* ตัวจัดการเปลี่ยนหน้าหลัก */}
      <Routes> {/* กล่องรวมเส้นทางทั้งหมด */}
        <Route path="/" element={<Layout />}> {/* เส้นทางหลัก ใช้ Layout ครอบทุกหน้าข้างใน */}
          <Route index element={<Home />} /> {/* ถ้าเข้ามาหน้าแรกเฉยๆ ให้เจอ Home */}

          <Route path="user" element={<User users={users} />} /> {/* ถ้าไป /user ให้เจอหน้า User พร้อมส่งรายชื่อคนไปด้วย */}
          <Route
            path="admin" // ถ้าไป /admin
            element={
              <Admin // ให้เจอหน้า Admin
                users={users} // ส่งรายชื่อคนไปโชว์
                createUser={createUser} // ส่งเครื่องมือสร้างคนไปให้ใช้
                deleteUser={deleteUser} // ส่งเครื่องมือลบคนไปให้ใช้
              />
            }
          />
          <Route path="owner" element={<Owner />} /> {/* ถ้าไป /owner เจอหน้าแนะนำตัว */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
export default App; // ส่งออก App ไปให้ไฟล์อื่นเรียกใช้ได้ (ไฟล์ main.jsx เรียกตัวนี้แหละ)
