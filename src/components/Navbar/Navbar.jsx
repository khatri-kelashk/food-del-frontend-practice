import React from 'react';
import './Navbar.css';

import { assets } from '../../assets/frontend_assets'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={assets.logo} alt="logo" className='logo' />
        <ul className='navbar-menu'>
            <li>Home</li>
            <li>Menu</li>
            <li>Mobile-app</li>    
            <li>Contact us</li>
        </ul>
        <div className='navbar-right'>
          <img src={assets.logo} alt="logo" className='logo' />
          <div className='dot'></div>  
        </div>
        <button className='login-btn'>Sign in</button>
    </div> 
  )
}

export default Navbar
