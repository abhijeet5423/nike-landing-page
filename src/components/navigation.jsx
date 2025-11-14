import React from 'react'

const Navigation = () => {
  return (
    <div>
       <nav className='container'>
    <div className='logo'>
      <img src="/images/nike logo.jpg" alt="logo" />
    </div>
    <ul>
      <li href="#">Menu</li>
      <li href="#">Locations</li>
      <li href="#">About</li>
      <li href="#">Contact</li>
    </ul>

    <button>Login</button>
    </nav>
    </div>
  );
};

export default Navigation;
