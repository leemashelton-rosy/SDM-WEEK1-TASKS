import { useState } from "react";
import MyButton from "./Button.jsx";
import Card from "./Card.jsx";
import Modal from "./Modal.jsx";
import "./App.css";
function App() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <h1>My Component Library</h1>
            <MyButton>Click Me</MyButton>
            <MyButton>Submit</MyButton>
            <Card title="React Components">
            This is my first reusable Card component.
            </Card>
            <Card title="Reusable UI">
    Components help us reuse code across different parts of an application.
</Card>
            <MyButton onClick={() => setIsOpen(true)}>
    Open Modal
</MyButton>

<Modal
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Welcome"
>
    This is my first React Modal!
</Modal>
        </div>
    );
}

export default App;
