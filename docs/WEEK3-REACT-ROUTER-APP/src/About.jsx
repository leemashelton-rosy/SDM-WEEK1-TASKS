import { useEffect } from "react";

function About() {

    useEffect(() => {
        document.title = "About | Student Portal";
    }, []);

    return (
        <div className="page">
            <h1>About Student Portal</h1>

            <p>
                Student Portal is a simple web application developed
                using React.
            </p>

            <p>
                It helps students understand React components,
                hooks, and page navigation.
            </p>

            <h2>Technologies Used</h2>

            <ul>
                <li>React JS</li>
                <li>JavaScript</li>
                <li>React Router DOM</li>
                <li>HTML and CSS</li>
            </ul>
        </div>
    );
}

export default About;