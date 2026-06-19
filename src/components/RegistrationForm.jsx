import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: ""
    });

    const [name, setName] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        setName("Rohan");
    }, [formData])

    const handleChange = (e) => {
        setFormData((data) => ({
            ...data,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify(formData));
        alert("User Registered Successfully");
        setFormData({
            name: "",
            email: "",
            password: "",
            age: ""
        });
        navigate("/login");
    };
    return (
        <div>
            <h1>Registration Form</h1>
            <h1>Name: {name}</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <br />
                    <input
                        type='text'
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Email: </label>
                    <br />
                    <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Password: </label>
                    <br />
                    <input
                        type='password'
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Age: </label>
                    <br />
                    <input
                        type='number'
                        name='age'
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type='submit'>Register</button>
            </form>
        </div>
    );
};

export default RegistrationForm