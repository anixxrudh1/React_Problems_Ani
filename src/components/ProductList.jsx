/**
 * ProductList Component
 * Displays a list of products with their details
 * @param {Array} products - Array of product objects
 */
export const ProductList = ({ products }) => {
  return (
    <div className="product-list">
      {products.length === 0 ? (
        <p className="no-results">No products found</p>
      ) : (
        products.map((product) => (
          <div key={product.id} className="product-item">
            {product.name} - ₹{product.price}
          </div>
        ))
      )}
    </div>
  );
};
