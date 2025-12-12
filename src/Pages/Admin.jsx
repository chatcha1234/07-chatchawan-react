import { Link } from "react-router-dom";

const Admin = () => {
    return (
        <div>
            <h1>Generation Thailand </h1>
            <h1>Home - Admin Section</h1>
            <div>
                <Link to="/user"><button>User Home View</button>
                </Link>
                <Link to="/admin"><button>Admin Home View</button>
                </Link>
            </div>
        </div>
    );
};

export default Admin;
