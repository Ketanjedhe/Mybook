import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FcGoogle } from 'react-icons/fc'; // Import Google icon

const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        mobile: "",
        password: "",
    });

    useEffect(() => {
        const loadGoogleScript = () => {
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.onload = initializeGoogleSignIn;
            document.head.appendChild(script);
        };

        const initializeGoogleSignIn = () => {
            if (window.google) {
                window.google.accounts.id.initialize({
                    client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
                    callback: handleGoogleResponse
                });
            }
        };

        loadGoogleScript();
    }, []);

    const handleGoogleResponse = async (response) => {
        try {
            const res = await axios.post(
                'http://localhost:4000/api/auth/google-signup',
                { credential: response.credential }
            );
            
            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                toast.success("Signup successful!");
                navigate("/books");
            }
        } catch (error) {
            toast.error("Google signup failed. Please try again.");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/register`, {
                name: `${formData.firstname} ${formData.lastname}`,
                email: formData.email,
                password: formData.password,
                mobile: formData.mobile
            });

            if (response.data) {
                toast.success("Signup successful! Please login.");
                navigate("/login");
            }
        } catch (err) {
            toast.error(err.response?.data?.msg || "Signup failed");
        }
    };

    return (
        <section className="min-h-screen flex justify-center items-center bg-gradient-to-br from-yellow-50 via-white to-yellow-100 px-4">
            <div className="bg-white shadow-2xl rounded-2xl flex flex-col w-full max-w-md p-8 border border-yellow-200">
                <h2 className="font-bold text-3xl text-yellow-600 text-center">Sign Up</h2>
                <p className="text-sm mt-2 text-gray-600 text-center">Create a new account</p>

                {/* Google Sign In Button */}
                <div id="googleSignInDiv" className="mt-6">
                    <button
                        onClick={() => window.google?.accounts.id.prompt()}
                        className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 py-2.5 rounded-xl hover:bg-gray-50 transition duration-300"
                    >
                        <FcGoogle className="text-2xl" />
                        <span className="text-gray-600 font-medium">Continue with Google</span>
                    </button>
                </div>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500 text-sm">or sign up with email</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                </div>

                {/* Regular Sign Up Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input className="p-2 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="text" name="firstname" placeholder="First Name" required value={formData.firstname} onChange={handleChange} />
                    <input className="p-2 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="text" name="lastname" placeholder="Last Name" required value={formData.lastname} onChange={handleChange} />
                    <input className="p-2 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="email" name="email" placeholder="Email" required value={formData.email} onChange={handleChange} />
                    <input className="p-2 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400" type="tel" name="mobile" placeholder="Mobile Number" pattern="[0-9]{10}" required value={formData.mobile} onChange={handleChange} />
                    
                    <input
                        className="p-2 rounded-xl border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full"
                        type="password"
                        name="password"
                        placeholder="Password (Min 6 chars)"
                        minLength="6"
                        required
                        value={formData.password}
                        onChange={handleChange}
                    />
                    
                    <button 
                        type="submit"
                        className="w-full bg-yellow-400 text-white text-lg font-semibold py-3 rounded-xl 
                                 hover:bg-yellow-500 transform hover:-translate-y-0.5 hover:shadow-lg 
                                 transition-all duration-300 ease-in-out
                                 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
                    >
                        Create Account
                    </button>
                </form>

                {/* Login Link */}
                <div className="mt-6 text-sm flex justify-between items-center">
                    <p className="text-gray-600">Already have an account?</p>
                    <button 
                        onClick={() => navigate("/login")} 
                        className="bg-yellow-500 text-white px-5 py-2 rounded-xl hover:bg-yellow-600 transform hover:scale-105 transition duration-300"
                    >
                        Login
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Signup;
