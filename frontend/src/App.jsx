import { useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");


const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
    alert("Please fill in all fields!");
    return;
}

    const response = await fetch("http://127.0.0.1:8000/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })
    });

    const data = await response.json();

    alert(data.message);
};


    return (
        <div>
            <Navbar />

            <section id="home">
                <h1>Welcome to Kryptos Technologies!</h1>
                <p>
                    We provide innovative technology solutions
                    to help businesses grow.
                </p>
            </section>

<section id="about">
    <h1>About Us</h1>

    <p>
        Kryptos Technologies is dedicated to delivering
        innovative software and technology solutions.
        We help businesses transform their ideas into reality.
    </p>
</section>


<section id="services">
    <h1>Our Services</h1>

    <div className="services-container">
        <div className="service-card">
            <h2>Web Development</h2>
            <p>We build modern and responsive websites.</p>
        </div>

        <div className="service-card">
            <h2>Software Development</h2>
            <p>We create software solutions for businesses.</p>
        </div>

        <div className="service-card">
            <h2>IT Solutions</h2>
            <p>We provide reliable technology support.</p>
        </div>
    </div>
</section>

<section id="contact">
    <h1>Contact Us</h1>

    <p>Have a project in mind? Get in touch with us!</p>

    <form onSubmit={handleSubmit}>
        <input
    type="text"
    placeholder="Your Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
/>
        <input
    type="email"
    placeholder="Your Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>
        <textarea
    placeholder="Your Message"
    value={message}
    onChange={(e) => setMessage(e.target.value)}
/>

        <button type="submit">Send Message</button>
    </form>
</section>


        </div>
    );
}

export default App;
