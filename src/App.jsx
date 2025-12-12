// Thinking Process:
// 1. App.jsx คือหัวใจหลักของเว็บ เปรียบเสมือนผู้จัดการใหญ่
// 2. เราต้องเก็บข้อมูล Users (รายชื่อคน) ไว้ที่นี่ เพราะทั้งหน้า Admin และ User ต้องใช้ข้อมูลชุดเดียวกัน (Single Source of Truth)
// 3. ฟังก์ชันการติดต่อ database (Mock API) อย่างเช่น ดึงข้อมูล (GET), เพิ่ม (POST), ลบ (DELETE) ก็ควรอยู่ที่นี่ จะได้จัดการง่ายๆ ที่เดียว
// 4. ใช้ React Router (BrowserRouter) เพื่อจัดการการเปลี่ยนหน้าเว็บ โดยมี Navbar เป็นตัวกลาง
// 5. ส่งข้อมูลและฟังก์ชันต่างๆ ไปให้ลูกน้อง (Components อื่นๆ) ผ่านทาง props

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Owner from "./Pages/Owner";
import User from "./Pages/User";
import Admin from "./Pages/Admin";

// เก็บ URL ของ API ไว้ในตัวแปร จะได้แก้ที่เดียว
const mockApiUrl = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const App = () => {
  // สร้าง state สำหรับเก็บข้อมูล user, เริ่มต้นเป็น array ว่าง
  const [users, setUsers] = useState([]);

  // ฟังก์ชันสำหรับดึงข้อมูล user ทั้งหมดจาก API
  const fetchUsers = async () => {
    try {
      // เรียก API ไปที่ URL ที่เตรียมไว้
      const response = await fetch(mockApiUrl);
      // แปลงข้อมูลที่ได้เป็น JSON
      const data = await response.json();
      // เอาข้อมูลใส่ใน state variable
      setUsers(data);
    } catch (error) {
      // ถ้ามี error ให้แสดงใน console
      console.error("Error:", error);
    }
  };

  // ใช้ useEffect เพื่อให้เรียก fetchUsers ครั้งแรกตอนเปิดโปรแกรม
  useEffect(() => {
    fetchUsers();
  }, []);

  // ฟังก์ชันสำหรับสร้าง user ใหม่
  const createUser = async (user) => {
    try {
      // ส่งข้อมูลไปที่ API แบบ POST
      const response = await fetch(mockApiUrl, {
        method: "POST", // ระบุ method เป็น POST
        headers: {
          "Content-Type": "application/json", // บอกว่าข้อมูลที่ส่งไปเป็น JSON
        },
        body: JSON.stringify(user), // แปลง object user เป็น string
      });

      // ถ้าบันทึกสำเร็จ (response.ok เป็น true)
      if (response.ok) {
        // ให้โหลดข้อมูลใหม่ทั้งหมด จะได้เห็นคนใหม่ในตาราง
        fetchUsers();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // ฟังก์ชันสำหรับลบ user
  const deleteUser = async (id) => {
    try {
      // ส่งคำสั่ง DELETE ไปที่ API พร้อมระบุ ID ของคนที่จะลบ
      const response = await fetch(`${mockApiUrl}/${id}`, {
        method: "DELETE",
      });

      // ถ้าลบสำเร็จ
      if (response.ok) {
        // โหลดข้อมูลใหม่ หน้าจอจะได้อัปเดต
        fetchUsers();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    // ใช้ BrowserRouter ครอบแอปทั้งหมดเพื่อให้ใช้ Routing ได้
    <BrowserRouter>
      {/* กำหนด Routes ต่างๆ */}
      <Routes>
        {/* Layout หลักของเว็บ */}
        <Route path="/" element={<Layout />}>
          {/* หน้าแรก (Home) */}
          <Route index element={<Home />} />

          {/* หน้า User ส่ง props users ไปให้แสดงผล */}
          <Route path="user" element={<User users={users} />} />

          {/* หน้า Admin ส่ง props ครบชุด (users, createUser, deleteUser) ไปให้จัดการ */}
          <Route
            path="admin"
            element={
              <Admin
                users={users}
                createUser={createUser}
                deleteUser={deleteUser}
              />
            }
          />

          {/* หน้า Owner */}
          <Route path="owner" element={<Owner />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
export default App;
