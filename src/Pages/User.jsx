import { Link } from "react-router-dom";

const User = () => {
    return (
        <div>
            <h1>Generation Thailand </h1>
            <h1>Home - User Section</h1>
            <div>
                <Link to="/user"><button>User Home View</button></Link>
                <Link to="/admin"><button>Admin Home View</button></Link>
            </div>
        </div>
    );
};

export default User;
