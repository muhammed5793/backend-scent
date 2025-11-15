// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useCart } from '../hooks/useCart';
// import '../styles/ProductList.css';

// function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { addToCart } = useCart();

//   useEffect(() => {
//     axios.get('http://localhost:8000/api/products/')
//       .then(res => setProducts(res.data))
//       .catch(err => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return <div className="loading">Loading products...</div>;

//   return (
//     <div className="product-list-container">
//       <h1>Our Scent Collection</h1>
//       <div className="product-grid">
//         {products.map(product => (
//           <div key={product.id} className="product-card">
//             <div className="product-image">
//               {product.image ? (
//                 <img src={product.image} alt={product.name} />
//               ) : (
//                 <div className="placeholder">No Image</div>
//               )}
//             </div>
//             <div className="product-info">
//               <h3>{product.name}</h3>
//               <p className="category">{product.category.name}</p>
//               <p className="description">{product.description}</p>
//               <div className="product-footer">
//                 <span className="price">${parseFloat(product.price).toFixed(2)}</span>
//                 <button 
//                   className="add-to-cart-btn"
//                   onClick={() => addToCart(product)}
//                 >
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default ProductList;
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../hooks/useCart';
import '../styles/ProductList.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('http://localhost:8000/api/products/')
      .then(res => {
        console.log('API Response:', res.data); // Debug log
        // Handle paginated response from Django REST Framework
        const productData = res.data.results || res.data;
        if (Array.isArray(productData)) {
          setProducts(productData);
        } else {
          setError('Invalid product data format');
          console.error('Invalid data:', res.data);
        }
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Make sure Django is running.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;
  if (products.length === 0) return <div className="loading">No products available</div>;

  return (
    <div className="product-list-container">
      <h1>Our Scent Collection</h1>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div className="placeholder">No Image</div>
              )}
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="category">{product.category?.name || 'Uncategorized'}</p>
              <p className="description">{product.description}</p>
              <div className="product-footer">
                <span className="price">${parseFloat(product.price).toFixed(2)}</span>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
