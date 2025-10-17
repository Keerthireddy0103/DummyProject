import React from "react";

export const Student = ({ name, sendMessage }) => {
    const sendToParent = () => {
        sendMessage("Hi parent, I'm your child "+name+"!");

    };
    return(
        <div>
            <h3>Child Component</h3>
            <p>Hello, I am { name}</p>
            <button onClick={sendToParent}>send Message to parent</button>
        </div>
    );
};