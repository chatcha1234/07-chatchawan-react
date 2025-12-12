import { Link } from "react-router-dom"; // นำเข้าเครื่องมือสำหหรับสร้าง link

const Navbar = () => {
  return (
    <nav>
      <div>
        <Link to="/">
          Home
        </Link>

        <Link to="/owner">
          Owner
        </Link>

      </div>
    </nav>
  );
};
export default Navbar;