import { useState, useEffect } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        document.title = "Contact | Student Portal";
    }, []);

    function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
            return;
        }

        setSubmitted(true);
    }

    return (
        <div className="page">
            <h1>Contact Us</h1>
            <p>Send us your feedback or queries.</p>

            <form className="contact-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Enter your message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />

                <button type="submit">Submit</button>
            </form>

            {submitted && (
                <p className="success">
                    Thank you, {name}! Your message has been submitted.
                </p>
            )}
        </div>
    );
}

export default Contact;