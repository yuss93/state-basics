import { useState } from "react";
function RegisterForm(){
    const [form, setForm] = useState({
        firstName: "Luke",
        lastName: "Jones",
        email: "lukeJones@sculpture.com",
    });

    const [submitted, setSubmitted] = useState(null);

    function handleChange(event){
        const {name, value} = event.target;

        setForm({
            ...form,
            [name]: value,
        });
    }

    function handleSubmit(){
        event.preventDefault();
        setSubmitted(form);
    }

    return(
        <form onSubmit={handleSubmit}>
        <label>
            First name:
            <input name="firstName" value={form.firstName} onChange={handleChange} />
        </label>
        <label>
            Last name:
            <input name="lastName" value={form.lastName} onChange={handleChange} />
        </label>
        <label>
            Email:
            <input name="email" value={form.email} onChange={handleChange} />
        </label>
        <button type="submit">Register</button>
        {submitted &&(
            <div>
                <p>Name: {submitted.firstName} {submitted.lastName}</p>
                <p>Email: {submitted.email}</p>
            </div>
        )}
        </form>
    );
}
export default RegisterForm;