import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const [user, setUser] = useState(null);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const getPrivateData = async () => {
            const response = await fetch(
                import.meta.env.VITE_BACKEND_URL + "/api/private",
                {
                    method: "GET",
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage(data.msg);
                setUser(data.user);
            } else {
                sessionStorage.removeItem("token");
                navigate("/login");
            }
        };

        getPrivateData();
    }, []);

    const logout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div
                className="card shadow p-4"
                style={{ width: "400px", borderRadius: "15px" }}
            >
                <h2 className="text-center mb-4">Área Privada</h2>

                <p className="text-center text-success">{message}</p>

                {user && (
                    <div className="mb-3">
                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>

                        <p>
                            <strong>ID:</strong> {user.id}
                        </p>
                    </div>
                )}

                <button
                    className="btn btn-danger w-100"
                    onClick={logout}
                >
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
};