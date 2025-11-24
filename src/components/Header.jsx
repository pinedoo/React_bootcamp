import React from 'react';
import SearchBar from './SearchBar';

const Header = ({ searchTerm, onSearchChange }) => {
  return (
    <header className="header-container">
      <div className="logo">Mi Ecommerce</div>
      <nav className="nav-links">
        <a href="#home">Inicio</a>
        <a href="#products">Productos</a>
        <a href="#contact">Contacto</a>
      </nav>
      <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
    </header>
  );
};

export default Header;
