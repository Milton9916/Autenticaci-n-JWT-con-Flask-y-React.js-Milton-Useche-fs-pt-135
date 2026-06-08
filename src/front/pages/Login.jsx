import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch(
            import.meta.env.VITE_BACKEND_URL + "/api/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            sessionStorage.setItem("token", data.token);
            navigate("/private");
        } else {
            alert(data.msg);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow p-4" style={{ width: "400px", borderRadius: "15px" }}>
                <h2 className="text-center mb-4">Iniciar Sesión</h2>

                <form onSubmit={handleSubmit}>
                    <input type="email" className="form-control mb-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

                    <input type="password" className="form-control mb-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                    <button className="btn btn-primary w-100" type="submit">
                        Iniciar sesión
                    </button>
                </form>

                <div className="text-center mt-3">
                    <span>¿No tienes cuenta? </span>
                    <Link to="/signup">Regístrate</Link>
                </div>
            </div>
        </div>
    );
};