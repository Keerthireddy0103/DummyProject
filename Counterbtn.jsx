import React, { useState } from 'react';
export function Hookscounterbth() {
const [count, setCount] = useState(0);
const Increase = () => { setCount(count +1);};
const Decrease = () => { setCount(count -1);};
return (
    <div style={{ textAlign: 'center', marginTop: '50px'}}>
        <button onClick={Increase}>+</button>
        <h1>{count}</h1>
        <button onClick={Decrease}>-</button>
    </div>


);
}
export default Hookscounterbth;