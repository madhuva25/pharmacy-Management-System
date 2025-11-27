import React, { useState, useMemo, useEffect } from 'react'
import { ShoppingCart, Plus, X, TrendingUp } from 'lucide-react'
import InputField from './InputField'
import { salesAPI, inventoryAPI } from '../Servises/api'

// Utility function for generating unique IDs
const generateId = (prefix) => `${prefix}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

function DailySales() {
  const [inventory, setInventory] = useState([]);
  const [sales, setSales] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [processingSale, setProcessingSale] = useState(false);

  // Fetch inventory and sales data from backend
  useEffect(() => {
    fetchInventory();
    fetchSales();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await inventoryAPI.getAll();
      setInventory(response.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      alert('Failed to load inventory data');
    } finally {
      setLoading(false);
    }
  };

  const fetchSales = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await salesAPI.getDailySales(today);
      setSales(response.data);
    } catch (error) {
      console.error('Error fetching sales:', error);
      alert('Failed to load sales data');
    }
  };

  const filteredInventory = useMemo(() =>
    inventory.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
      (item.stock > 0 || item.quantity > 0)
    ), [inventory, searchQuery]);

  const getAvailableStock = (item) => {
    return item.stock !== undefined ? item.stock : item.quantity;
  };

  const getUnitPrice = (item) => {
    return item.unitPrice !== undefined ? item.unitPrice : item.price;
  };

  const handleAddToCart = (item) => {
    const availableStock = getAvailableStock(item);
    const unitPrice = getUnitPrice(item);
    
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      if (existingItem.qty < availableStock) {
        setCart(prev => prev.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, qty: cartItem.qty + 1 } : cartItem
        ));
      }
    } else {
      setCart(prev => [...prev, {
        id: item.id,
        name: item.name,
        unitPrice: unitPrice,
        qty: 1,
        maxStock: availableStock
      }]);
    }
  };

  const handleUpdateQuantity = (id, newQty) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.min(newQty, item.maxStock) } : item
    ).filter(item => item.qty > 0));
  };

  const handleRemoveItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const calculateCartTotal = () =>
    cart.reduce((total, item) => total + item.unitPrice * item.qty, 0);

  const handleProcessSale = async () => {
    if (cart.length === 0) return;

    setProcessingSale(true);
    try {
      const saleTotal = calculateCartTotal();
      const saleItems = cart.map(item => ({
        productId: item.id,
        productName: item.name,
        quantity: item.qty,
        unitPrice: item.unitPrice,
        totalPrice: item.unitPrice * item.qty
      }));

      // Create sale in backend
      const saleData = {
        saleDate: new Date().toISOString().split('T')[0],
        items: saleItems,
        totalAmount: saleTotal,
        customerInfo: {} // Add customer info if needed
      };

      const response = await salesAPI.createSale(saleData);
      
      // Update local state with the response from backend
      const newSale = response.data;
      setSales(prev => [newSale, ...prev]);

      // Clear cart
      setCart([]);
      
      // Refresh inventory to get updated stock levels
      await fetchInventory();
      
      alert(`Sale successful! Total: ₹${saleTotal.toFixed(2)}`);
    } catch (error) {
      console.error('Error processing sale:', error);
      alert('Failed to process sale. Please try again.');
    } finally {
      setProcessingSale(false);
    }
  };

  const formatSaleDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString();
    } catch (error) {
      return dateString;
    }
  };

  const getSaleItems = (sale) => {
    // Handle both frontend and backend response formats
    return sale.items || sale.saleItems || [];
  };

  const getSaleTotal = (sale) => {
    return sale.total !== undefined ? sale.total : sale.totalAmount;
  };

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-lg h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading inventory data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg h-full grid lg:grid-cols-2 gap-6">
      <div className="border border-gray-200 p-5 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-blue-700 flex items-center">
          <ShoppingCart className="w-5 h-5 mr-2" /> New Sale Transaction
        </h3>
        <InputField
          id="search"
          label="Search Medicine"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Enter medicine name or part number"
        />

        <div className="max-h-64 overflow-y-auto mt-4 border rounded-lg p-3 bg-gray-50">
          <p className="font-medium text-gray-600 mb-2">Available Stock ({filteredInventory.length})</p>
          {filteredInventory.map(item => (
            <div key={item.id} className="flex justify-between items-center p-2 border-b last:border-b-0 hover:bg-blue-100 rounded-md transition duration-100">
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Stock: {getAvailableStock(item)} | Price: LKR {getUnitPrice(item).toFixed(2)}
                  {item.batch && ` | Batch: ${item.batch}`}
                </p>
              </div>
              <button
                onClick={() => handleAddToCart(item)}
                className="bg-blue-500 text-white p-1 rounded-full hover:bg-blue-600 transition"
                title="Add to Cart"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ))}
          {filteredInventory.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              {searchQuery ? 'No matching items found.' : 'No items in stock.'}
            </p>
          )}
        </div>

        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-3 text-gray-800 border-b pb-2">
            Shopping Cart ({cart.length})
          </h4>
          <div className="max-h-48 overflow-y-auto">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b text-sm">
                <span className="font-medium w-1/2 truncate">{item.name}</span>
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value) || 0)}
                  min="1"
                  max={item.maxStock}
                  className="w-16 text-center border rounded-md p-1 mx-2"
                />
                <span className="w-1/4 text-right">₹{(item.unitPrice * item.qty).toFixed(2)}</span>
                <button 
                  onClick={() => handleRemoveItem(item.id)} 
                  className="text-red-500 hover:text-red-700 ml-2"
                  disabled={processingSale}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {cart.length === 0 && (
              <p className="text-center text-gray-500 py-4">Cart is empty.</p>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-300 flex justify-between items-center text-xl font-bold">
            <span>Total:</span>
            <span>LKR {calculateCartTotal().toFixed(2)}</span>
          </div>

          <button
            onClick={handleProcessSale}
            disabled={cart.length === 0 || processingSale}
            className="w-full mt-4 bg-green-500 text-white text-lg py-3 rounded-lg hover:bg-green-600 transition disabled:bg-gray-400 font-bold shadow-lg flex items-center justify-center"
          >
            {processingSale ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              'Process Sale'
            )}
          </button>
        </div>
      </div>

      <div className="border border-gray-200 p-5 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-red-500" /> Recent Sales History
        </h3>
        <div className="max-h-[500px] overflow-y-auto">
          {sales.map((sale) => (
            <div key={sale.id} className="p-4 mb-3 border rounded-lg bg-white shadow-md hover:shadow-lg transition">
              <div className="flex justify-between border-b pb-2 mb-2">
                <p className="font-bold text-gray-800">Sale ID: {sale.id}</p>
                <p className="text-sm text-gray-600">
                  {sale.saleDate ? formatSaleDate(sale.saleDate) : formatSaleDate(sale.date)}
                </p>
              </div>
              <ul className="text-sm space-y-1">
                {getSaleItems(sale).map((item, index) => (
                  <li key={index} className="flex justify-between text-gray-700">
                    <span>
                      {item.productName || item.name} 
                      (x{item.quantity || item.qty})
                    </span>
                    <span className="font-medium">
                      LKR {(item.totalPrice || item.total).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 pt-2 border-t font-extrabold text-right text-base text-blue-600">
                Total: LKR {getSaleTotal(sale).toFixed(2)}
              </div>
            </div>
          ))}
          {sales.length === 0 && (
            <p className="text-center text-gray-500 py-10">No sales recorded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default DailySales