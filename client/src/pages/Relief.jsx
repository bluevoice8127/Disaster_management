import React, { useState } from 'react';
import { FiPackage, FiTruck, FiHeart, FiCheck } from 'react-icons/fi';
import './Relief.css';

const Relief = () => {
  const [selectedItems, setSelectedItems] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const reliefItems = [
    {
      id: 1,
      category: 'Food',
      items: [
        { id: 'food-1', name: 'Rice', unit: 'kg', available: 5000, needed: 2000 },
        { id: 'food-2', name: 'Wheat', unit: 'kg', available: 3000, needed: 1500 },
        { id: 'food-3', name: 'Canned Food', unit: 'cans', available: 10000, needed: 5000 },
        { id: 'food-4', name: 'Dry Fruits', unit: 'kg', available: 500, needed: 300 }
      ]
    },
    {
      id: 2,
      category: 'Water',
      items: [
        { id: 'water-1', name: 'Bottled Water', unit: 'liters', available: 50000, needed: 30000 },
        { id: 'water-2', name: 'Water Purification Tablets', unit: 'packets', available: 2000, needed: 1000 }
      ]
    },
    {
      id: 3,
      category: 'Clothing',
      items: [
        { id: 'cloth-1', name: 'Blankets', unit: 'pieces', available: 2000, needed: 1500 },
        { id: 'cloth-2', name: 'Warm Clothes', unit: 'sets', available: 3000, needed: 2000 },
        { id: 'cloth-3', name: 'Shoes', unit: 'pairs', available: 1500, needed: 1000 }
      ]
    },
    {
      id: 4,
      category: 'Medical Supplies',
      items: [
        { id: 'med-1', name: 'First Aid Kits', unit: 'kits', available: 500, needed: 300 },
        { id: 'med-2', name: 'Medicines', unit: 'boxes', available: 1000, needed: 500 },
        { id: 'med-3', name: 'Sanitizers', unit: 'bottles', available: 2000, needed: 1000 }
      ]
    },
    {
      id: 5,
      category: 'Shelter',
      items: [
        { id: 'shelter-1', name: 'Tents', unit: 'pieces', available: 200, needed: 150 },
        { id: 'shelter-2', name: 'Tarpaulins', unit: 'pieces', available: 500, needed: 300 },
        { id: 'shelter-3', name: 'Sleeping Bags', unit: 'pieces', available: 1000, needed: 600 }
      ]
    },
    {
      id: 6,
      category: 'Other Essentials',
      items: [
        { id: 'other-1', name: 'Flashlights', unit: 'pieces', available: 800, needed: 500 },
        { id: 'other-2', name: 'Batteries', unit: 'packs', available: 2000, needed: 1000 },
        { id: 'other-3', name: 'Cooking Utensils', unit: 'sets', available: 500, needed: 300 }
      ]
    }
  ];

  const handleDonate = (itemId) => {
    setSelectedItems(prev => {
      const newState = { ...prev };
      if (newState[itemId]) {
        delete newState[itemId];
      } else {
        newState[itemId] = 100;
      }
      return newState;
    });
  };

  const updateQuantity = (itemId, delta) => {
    setSelectedItems(prev => {
      const newState = { ...prev };
      const newQty = (newState[itemId] || 0) + delta;

      if (newQty <= 0) {
        delete newState[itemId];
      } else {
        newState[itemId] = newQty;
      }

      // Close cart if empty
      if (Object.keys(newState).length === 0) {
        setIsCartOpen(false);
      }

      return newState;
    });
  };

  const removeItem = (itemId) => {
    setSelectedItems(prev => {
      const newState = { ...prev };
      delete newState[itemId];
      if (Object.keys(newState).length === 0) {
        setIsCartOpen(false);
      }
      return newState;
    });
  };

  return (
    <div className="relief-page">
      <div className="page-header">
        <div className="container">
          <h1>Relief Materials & Donations</h1>
          <p>Help provide essential supplies to disaster-affected communities</p>
        </div>
      </div>

      <div className="container">
        {/* Donation Stats */}
        <div className="donation-stats">
          <div className="stat-card">
            <FiPackage className="stat-icon" />
            <div className="stat-info">
              <h3>Total Items Donated</h3>
              <p className="stat-number">45,230</p>
            </div>
          </div>
          <div className="stat-card">
            <FiTruck className="stat-icon" />
            <div className="stat-info">
              <h3>Active Deliveries</h3>
              <p className="stat-number">127</p>
            </div>
          </div>
          <div className="stat-card">
            <FiHeart className="stat-icon" />
            <div className="stat-info">
              <h3>Communities Helped</h3>
              <p className="stat-number">89</p>
            </div>
          </div>
        </div>

        {/* Relief Categories */}
        {reliefItems.map((category) => (
          <section key={category.id} className="relief-category">
            <h2 className="category-title">{category.category}</h2>
            <div className="items-grid">
              {category.items.map((item) => (
                <div key={item.id} className="relief-item-card">
                  <div className="item-header">
                    <h3>{item.name}</h3>
                    <span className={`status-badge ${item.available >= item.needed ? 'sufficient' : 'needed'}`}>
                      {item.available >= item.needed ? 'Sufficient' : 'Needed'}
                    </span>
                  </div>
                  <div className="item-stats">
                    <div className="stat-row">
                      <span>Available:</span>
                      <strong>{item.available.toLocaleString()} {item.unit}</strong>
                    </div>
                    <div className="stat-row">
                      <span>Needed:</span>
                      <strong>{item.needed.toLocaleString()} {item.unit}</strong>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${Math.min((item.available / item.needed) * 100, 100)}%`,
                          backgroundColor: item.available >= item.needed ? 'var(--green)' : 'var(--orange)'
                        }}
                      ></div>
                    </div>
                  </div>
                  <button
                    className={`donate-item-btn ${selectedItems[item.id] ? 'selected' : ''}`}
                    onClick={() => handleDonate(item.id, category.category)}
                  >
                    {selectedItems[item.id] ? (
                      <>
                        <FiCheck /> Selected
                      </>
                    ) : (
                      <>
                        <FiHeart /> Donate
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Donation Form */}
        <section className="donation-form-section">
          <h2>Make a Donation</h2>
          <div className="donation-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your.email@example.com" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" placeholder="+1 234 567 8900" />
            </div>
            <div className="form-group">
              <label>Donation Type</label>
              <select>
                <option>Select items to donate</option>
                {reliefItems.flatMap(cat =>
                  cat.items.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({cat.category})
                    </option>
                  ))
                )}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input type="number" placeholder="Enter quantity" />
            </div>
            <div className="form-group">
              <label>Delivery Method</label>
              <select>
                <option>Pick up from my location</option>
                <option>I will deliver</option>
                <option>Cash donation</option>
              </select>
            </div>
            <button className="btn btn-primary submit-donation">Submit Donation</button>
          </div>
        </section>

        {/* Cart Box */}
        {Object.keys(selectedItems).length > 0 && (
          <div className="cart-box" onClick={() => setIsCartOpen(true)}>
            <div className="cart-icon-container">
              <FiPackage className="cart-icon-small" />
              <span className="cart-count">
                {Object.keys(selectedItems).length}
              </span>
            </div>
            <div className="cart-text">
              <span className="cart-label">Items Selected</span>
              <span className="cart-sublabel">Proceed to donate</span>
            </div>
          </div>
        )}

        {/* Cart Drawer */}
        {isCartOpen && (
          <>
            <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)}></div>
            <div className="cart-drawer">
              <div className="cart-header">
                <h2>Your Donation Cart</h2>
                <button className="close-cart" onClick={() => setIsCartOpen(false)}>&times;</button>
              </div>

              <div className="cart-items">
                {Object.entries(selectedItems).map(([id, quantity]) => {
                  const item = reliefItems.flatMap(cat => cat.items).find(i => i.id === +id || i.id === id);
                  if (!item) return null;

                  return (
                    <div key={id} className="cart-item">
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>{quantity} {item.unit}</p>
                      </div>
                      <div className="cart-item-controls">
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(id, -100)}
                        >
                          -
                        </button>
                        <span className="qty-display">{quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(id, 100)}
                        >
                          +
                        </button>
                        <button
                          className="remove-btn"
                          onClick={() => removeItem(id)}
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total Items:</span>
                  <strong>{Object.values(selectedItems).reduce((a, b) => a + b, 0)}</strong>
                </div>
                <button className="btn btn-primary checkout-btn">Proceed to Donate</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Relief;


