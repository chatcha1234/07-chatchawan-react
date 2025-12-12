import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div>
            <h1>Generation Thailand </h1>
            <h1>React - Assessment</h1>
            <div>
                <Link>
                    <button>User Home View</button>
                </Link>
                <Link>
                    <button>Admin Home View</button>
                </Link>
            </div>
        </div>
);
};
export default Home;
