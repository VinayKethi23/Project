import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FloatingInput from "../components/Input";

export default function CreateAccount() {

    const navigate = useNavigate()

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        password: "",
        company: ""
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (

        <div className="p-6">

            <h2 className="text-2xl font-bold mb-6">
                Create your PopX account
            </h2>

            <FloatingInput
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required={true}
            />

            <FloatingInput
                label="Phone number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                required={true}
            />

            <FloatingInput
                label="Email address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required={true}
            />

            <FloatingInput
                label="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required={true}
            />

            <FloatingInput
                label="Company name"
                name="company"
                value={form.company}
                onChange={handleChange}
                required={true}
            />

            <div className="my-4">
                <p className="mb-2">Are you an Agency?</p>

                <label className="mr-4">
                    <input type="radio" name="agency" className="mr-1" />
                    Yes
                </label>

                <label>
                    <input type="radio" name="agency" className="mr-1" />
                    No
                </label>
            </div>

            <button
                onClick={() => navigate("/account")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg mt-10"
            >
                Create Account
            </button>

        </div>

    )
}