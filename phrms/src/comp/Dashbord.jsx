import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Package, DollarSign, TrendingUp } from 'lucide-react';
import { inventoryAPI, salesAPI } from '../Servises/api';

function Dashboard() {
  const [inventory, setInventory] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetchInventory();
    fetchSales();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await inventoryAPI.getAll();
      setInventory(res.data);
    } catch (err) {
      console.error('Error fetching inventory:', err);
    }
  };

  const fetchSales = async () => {
    try {
      const res = await salesAPI.getDailySales();
      setSales(res.data);
    } catch (err) {
      console.error('Error fetching sales:', err);
    }
  };

  // 🧮 Calculations
  const stockValue = useMemo(() =>
    inventory.reduce((total, item) => total + item.stock * item.unitPrice, 0),
    [inventory]
  );

  const totalSales = useMemo(() =>
    sales.reduce((total, sale) => total + (sale.total || 0), 0),
    [sales]
  );

  const dailySalesCount = useMemo(() => {
    const today = new Date().toLocaleDateString();
    return sales.filter(sale => new Date(sale.date).toLocaleDateString() === today).length;
  }, [sales]);

  // 🧩 Cards data
  const cards = [
    {
      title: "Total Stock Items",
      value: inventory.length,
      icon: Package,
      color: "bg-blue-500",
      text: "text-blue-500"
    },
    {
      title: "Total Stock Value",
      value: `LKR ${stockValue.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-green-500",
      text: "text-green-500"
    },
    {
      title: "Today's Sales Count",
      value: dailySalesCount,
      icon: ShoppingCart,
      color: "bg-red-500",
      text: "text-red-500"
    },
    {
      title: "Lifetime Revenue",
      value: `LKR ${totalSales.toFixed(2)}`,
      icon: TrendingUp,
      color: "bg-purple-500",
      text: "text-purple-500"
    },
  ];

  return (
    <div className="p-6 h-full">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8">
        Pharmacy Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between transition-all hover:ring-4 hover:ring-opacity-50"
            style={{ '--tw-ring-color': card.color.replace('bg-', '') }}
          >
            <div>
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{card.value}</p>
            </div>
            <div className={`p-3 rounded-full ${card.color} bg-opacity-10 ${card.text}`}>
              <card.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Low Stock Alert */}
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-8 shadow-md">
        <p className="font-bold">LOW STOCK ALERT!</p>
        <p className="text-sm">
          {inventory.filter(i => i.stock < 50).length} items are running low on stock.
          Please check the Inventory tab immediately.
        </p>
      </div>

      {/* Sales & Inventory Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Latest Sales */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-600" /> Latest Sales
          </h3>
          <ul className="divide-y divide-gray-100">
            {sales.slice(0, 5).map(sale => (
              <li key={sale.id} className="py-2 flex justify-between text-sm">
                <span className="text-gray-700 font-medium">Sale {sale.id}</span>
                <span className="font-bold text-green-600">LKR{(sale.total || 0).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Inventory Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2 flex items-center">
            <Package className="w-5 h-5 mr-2 text-blue-600" /> Inventory Summary
          </h3>
          <ul className="divide-y divide-gray-100">
            {inventory.slice(0, 5).map(item => (
              <li key={item.id} className="py-2 flex justify-between text-sm">
                <span className="text-gray-700 font-medium">{item.name}</span>
                <span className={`font-bold ${item.stock < 50 ? 'text-red-500' : 'text-gray-600'}`}>
                  {item.stock} in Stock
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
