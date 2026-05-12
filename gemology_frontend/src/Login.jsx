import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ add this
import "./Login.css";

export default function Login() {
    const navigate = useNavigate(); // ✅ initialize

    const [formdata, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleData = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formdata,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:8787/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formdata)
            });

            const data = await res.json();

            if (res.ok) {
                console.log("Success Data :", data);

                // ✅ store token
                localStorage.setItem("token", data.access_token);

                alert("Login Successful");

                // ✅ use navigate instead of reload
                navigate("/bids");
            } else {
                alert(data.error_description || "Login Failed");
            }

        } catch (e) {
            console.log(e);
            alert("Server Error");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="logo">GEMology</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formdata.email}
                            onChange={handleData}
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formdata.password}
                            onChange={handleData}
                        />
                    </div>

                    <button className="login-btn">Login</button>
                </form>

                <p className="signup-text">
                    Don't have an account?{" "}
                    <button
                        className="link-btn"
                        onClick={() => navigate("/signup")} // ✅ fixed
                    >
                        Create Account
                    </button>
                </p>
            </div>
        </div>
    );
}