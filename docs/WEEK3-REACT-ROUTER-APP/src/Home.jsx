import { useState, useEffect } from "react";

function Home() {
    const [studentCount, setStudentCount] = useState(100);

    useEffect(() => {
        document.title = "Home | Student Portal";
    }, []);

    function increaseCount() {
        setStudentCount(studentCount + 1);
    }

    return (
        <div className="page">
            <h1>Welcome to Student Portal</h1>

            <p>
                This portal helps students learn, explore and stay connected.
            </p>

            <div className="count-card">
                <h2>Student Count</h2>
                <h1>{studentCount}</h1>

                <button onClick={increaseCount}>
                    Add Student
                </button>
            </div>
        </div>
    );
}

export default Home;