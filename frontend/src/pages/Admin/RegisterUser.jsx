import React, { useContext, useEffect, useState } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/Context';

const RegisterUser = () => {

    const { csrfToken, loading } = useContext(AppContext);
    const navigate = useNavigate();

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });


    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!csrfToken) return;

        try {
            setSubmitting(true);

            const res = await axios.post(
                `${backendUrl}/api/register`,
                form,
                {
                    withCredentials: true,
                    headers: {
                        "X-CSRF-Token": csrfToken,
                    },
                }
            );

            showSuccess(res.data.message || "Registration successful");

            setTimeout(() => {
                navigate("/login", { replace: true });
            }, 800);

        } catch (error) {
            showError(
                error?.response?.data?.message || "Registration failed"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-gray-300">
                Loading...
            </div>
        );
    }

    return (
        <>
            <div className='max-w-7xl mx-auto px-8 py-8' >
                <AdminLayout />

                <div className="min-h-screen flex items-center justify-center bg-[#060b18] px-4">
                    <div
                        className="w-full max-w-md rounded-2xl p-8
        bg-[#0b1220]/90 backdrop-blur-xl
        border border-white/10
        shadow-[0_25px_60px_rgba(0,0,0,0.7)]"
                    >
                        {/* LOGO */}
                        <div className="text-center mb-8">
                            <div
                                className="w-20 h-20 mx-auto mb-4 flex items-center justify-center
            rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600
            shadow-[0_10px_30px_rgba(56,189,248,0.35)]"
                            >
                                <span className="text-4xl">💎</span>
                            </div>

                            <h1
                                className="text-3xl font-extrabold tracking-tight
            bg-gradient-to-r from-cyan-400 to-indigo-400
            bg-clip-text text-transparent"
                            >
                                Create Account
                            </h1>

                            <p className="text-sm text-slate-400 mt-2">
                                Register to access the dashboard
                            </p>
                        </div>

                        {/* FORM */}
                        <form onSubmit={handleRegister} className="space-y-5">
                            {/* USERNAME */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    value={form.username}
                                    onChange={handleChange}
                                    required
                                    placeholder="yourname"
                                    className="w-full px-4 py-3 rounded-xl
              bg-[#020617] text-slate-200
              border border-white/10
              focus:outline-none focus:border-cyan-500
              focus:ring-4 focus:ring-cyan-500/10"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 rounded-xl
              bg-[#020617] text-slate-200
              border border-white/10
              focus:outline-none focus:border-cyan-500
              focus:ring-4 focus:ring-cyan-500/10"
                                />
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 rounded-xl
              bg-[#020617] text-slate-200
              border border-white/10
              focus:outline-none focus:border-cyan-500
              focus:ring-4 focus:ring-cyan-500/10"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    Minimum 6 characters
                                </p>
                            </div>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full py-3 rounded-xl font-semibold text-white
            bg-gradient-to-r from-cyan-500 to-indigo-600
            shadow-lg shadow-cyan-500/30
            hover:-translate-y-0.5 transition
            disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {submitting ? (
                                    <div className="w-5 h-5 mx-auto border-2 border-white
              border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    "Create Account"
                                )}
                            </button>
                        </form>

                        {/* LOGIN LINK */}
                        <div className="mt-6 text-center text-sm text-slate-400">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="font-semibold text-cyan-400 hover:underline"
                            >
                                Login
                            </Link>
                        </div>

                        {/* INFO */}
                        <div
                            className="mt-6 p-4 rounded-xl
          bg-white/5 border border-white/10
          text-xs text-slate-400"
                        >
                            <strong className="block text-slate-200 mb-1">
                                🔐 Secure Registration
                            </strong>
                            Passwords are hashed and never stored in plain text.
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

}

export default RegisterUser