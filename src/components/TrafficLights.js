import React from 'react';
import { useState, useEffect } from 'react';

export default function TrafficLights() {
  const [light, setLight] = useState('green');
  const [time, setTime] = useState(45);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

 if (time === 0) {
      if (light === 'green') {
        setLight('orange');
        setTime(5);
      } else if (light === 'orange') {
        setLight('red');
        setTime(40);
      } else {
        setLight('green');
        setTime(45);
      }
    }
    return () => clearInterval(interval);
  }, [time, light]);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2> Traffic Lights </h2>
      <div
        style={{
          height: 80,
          width: 80,
          borderRadius: '50%',
          backgroundColor: light,
          margin: '20px auto',
        }}
      />
    </div>
  );
}
