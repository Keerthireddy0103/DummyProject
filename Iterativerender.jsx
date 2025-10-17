import React from 'react';
const Iterativerender = () => {
    const Students =[ 'keerthi', 'meghnana','kalpana', 'sushmitha','usha','nikhila','raja'];
    return (
        <div>
            <h2>Student List</h2>
            <ul>
                {Students.map((student, index) => (
                    <li key={index} >{index+1}.{student}</li>
                ))}
            </ul>
        </div>
    );
};
export default Iterativerender;