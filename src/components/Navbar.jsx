import React from 'react';
import { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'react-feather';
import{ Home, Menu, X, Info, Briefcase, Mail } from 'react-feather';  
import './Navbar.css';

const Navbar = () => {

    const navItems = [
        { name: 'Home', icon: Home , path: '#home' },
        { name: 'About', icon: Info, path: '#about' },
        { name: 'Services', icon:Briefcase , path: '#services' },
        { name: 'Contact', icon: Mail, path: '#contact' },
    ];

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    }
    
    return (
        <nav className="navbar">
            <h1>TenTimes<span>Better</span></h1>
            <ul className="nav-links">
                {navItems.map((item, index) => (
                    <li key={index}>
                        <a href={item.path}>
                            <item.icon  className='icon'/>
                            <span>{item.name}</span>    
                        </a>       
                    </li>
                ))}
            </ul>

            <div className="sm">
                <li><a href="#" ><Facebook size={22} color='#1877f2' className='facebook'/></a></li>
                <li><a href="#" ><Instagram size={22} color='#e1306c' className='instagram'/></a></li>
                <li><a href="#" ><Twitter size={22} color='#1da1f2' className='twitter'/></a></li>
                <li><a href="#" ><Linkedin size={22} color='#0a66c2' className='linkedin' /></a></li>
            </div>

            <div className="mobile-menu" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </div>

        {isMobileMenuOpen && (
      <ul className="mobile-links">
                {navItems.map((item, index) => (
                    <li key={index}>
                        <a href={item.path}>
                            <item.icon  className='mobile icon'/>
                            <span>{item.name}</span>    
                        </a>       
                    </li>
                ))}
            </ul>
        )}
        </nav>
    )
}

export default Navbar;
