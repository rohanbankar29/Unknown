import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("user"));
        if(!user) {
            alert("User Not Found");
            return;
        }

        if(user.email === email && user.password === password) {
            alert("Login Successfull");
            navigate("/dashboard");
        }else {
            alert("Email & Password Not Matched...")
        }
    }

  return (
    <div>
        <form onSubmit={handleLogin}>
            <div>
                <label>Email:</label>
                <br />
                <input
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <br />

            <div>
                <label>Password:</label>
                <br />
                <input
                    type='password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <br />

            <button type='submit'>Login</button>

        </form>
    </div>
  )
}

export default LoginForm