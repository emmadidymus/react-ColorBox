import React, { useState } from 'react';

function ColorBox() {
  const [color, setColor] = useState('skyblue');

  const changeColor = () => {
    const colors = [
      'skyblue',
      'lightgreen',
      'salmon',
      'plum',
      'gold',
      'tomato',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  const boxStyle = {
    width: '200px',
    height: '200px',
    margin: '50px auto',
    backgroundColor: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '15px',
    cursor: 'pointer',
    color: '#333',
    fontWeight: 'bold',
  };

  return (
    <div style={boxStyle} onClick={changeColor}>
      {color}
    </div>
  );
}

export default ColorBox;
