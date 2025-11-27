import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, Package, Home } from 'lucide-react'

function Navabar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/invnt', label: 'Inventory', icon: Package },
    { path: '/Dailys', label: 'Daily Sales', icon: ShoppingCart },
  ];

  const getTabClasses = (path) =>
    location.pathname === path
      ? 'flex items-center space-x-2 bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg'
      : 'flex items-center space-x-2 text-gray-700 hover:bg-blue-100 hover:text-blue-700 px-4 py-2 rounded-xl transition';

  return (
    <nav className="bg-white shadow-xl lg:w-64 w-full lg:min-h-screen p-4 flex flex-row lg:flex-col justify-between lg:justify-start items-center lg:items-stretch border-b lg:border-r border-gray-200">
      <div className="flex-shrink-0 text-2xl font-extrabold text-blue-800 mb-6 hidden lg:block">
        <span className="text-blue-500">Pharma</span>Manager
      </div>

      <div className="flex w-full lg:w-auto lg:flex-col lg:space-y-3 space-x-4 lg:space-x-0 overflow-x-auto pb-2 lg:pb-0">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path} className={getTabClasses(item.path)}>
            <item.icon className="w-5 h-5" />
            <span className="font-medium whitespace-nowrap">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto hidden lg:block p-4 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-500">
          User ID: <span className="font-mono text-xs break-all">PHARMA_USER_001</span>
        </p>
      </div>
    </nav>
  );
}

export default Navabar
