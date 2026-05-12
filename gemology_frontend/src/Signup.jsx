import { useState } from "react";
import "./Login.css";

export default function Signup() {

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: ""
    });

    
    const handledata = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:8787/users/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (res.ok) {
                console.log("Signup data", data);

                alert("Signup Successfully 🎉");

                window.location.href = "/login";

            } else {
                alert(data.error_description || "Signup failed");
            }

        } catch (err) {
            console.log(err);
            alert("Server error");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2 className="logo">Create Account</h2>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handledata}
                        />
                    </div>

                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handledata}
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handledata}
                        />
                    </div>

                    <button className="login-btn">Signup</button>

                </form>

            </div>
        </div>
    );
}