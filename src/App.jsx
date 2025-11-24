import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import initialProducts from './fakeapi.json';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  // Lógica de filtrado
  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return initialProducts;
    }
    return initialProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="App">
      <Header searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <main className="main-content">
        <h1>Nuestros Productos</h1>
        <ProductList products={filteredProducts} />
      </main>
    </div>
  );
}

export default App;
