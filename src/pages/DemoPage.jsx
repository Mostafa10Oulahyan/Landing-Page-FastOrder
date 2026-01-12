import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft,
  Monitor,
  Utensils,
  ShoppingCart,
  BarChart3,
  Users,
  Settings
} from 'lucide-react';

const DemoPage = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.demoTitle}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t.demoSubtitle}
          </p>
        </div>

        {/* Dashboard Screenshot */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {t.demoDashboard}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">{t.demoDashboardDesc}</p>
          
          {/* Dashboard Mockup */}
          <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
            {/* Browser Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-700 rounded-lg px-4 py-1.5 text-sm text-gray-400">
                  app.FastOrder.com/dashboard
                </div>
              </div>
            </div>
            
            {/* Dashboard Content */}
            <div className="flex">
              {/* Sidebar */}
              <div className="w-64 bg-gray-900 border-r border-gray-800 p-4 hidden md:block">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                    <Utensils className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-bold">FastOrder</span>
                </div>
                
                <nav className="space-y-2">
                  {[
                    { icon: Monitor, label: 'Dashboard', active: true },
                    { icon: ShoppingCart, label: 'Orders', active: false },
                    { icon: Utensils, label: 'Menu', active: false },
                    { icon: BarChart3, label: 'Analytics', active: false },
                    { icon: Users, label: 'Customers', active: false },
                    { icon: Settings, label: 'Settings', active: false },
                  ].map((item, index) => (
                    <div 
                      key={index}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        item.active 
                          ? 'bg-emerald-600 text-white' 
                          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </nav>
              </div>
              
              {/* Main Content */}
              <div className="flex-1 p-6 bg-gray-950">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-4">
                    <p className="text-emerald-100 text-sm">Today's Revenue</p>
                    <p className="text-white text-3xl font-bold">$4,820</p>
                    <p className="text-emerald-200 text-xs mt-1">+18% from yesterday</p>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">Active Orders</p>
                    <p className="text-white text-3xl font-bold">32</p>
                    <p className="text-emerald-400 text-xs mt-1">8 in kitchen</p>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">Tables Occupied</p>
                    <p className="text-white text-3xl font-bold">22/30</p>
                    <p className="text-amber-400 text-xs mt-1">5 reserved</p>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">Avg. Order Value</p>
                    <p className="text-white text-3xl font-bold">$38.50</p>
                    <p className="text-emerald-400 text-xs mt-1">+5% this week</p>
                  </div>
                </div>

                {/* Charts Area */}
                <div className="grid lg:grid-cols-2 gap-6 mb-6">
                  {/* Revenue Chart */}
                  <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-white font-semibold">Revenue Overview</h3>
                      <span className="text-sm text-gray-400">Last 7 days</span>
                    </div>
                    <div className="h-48 flex items-end justify-between gap-2">
                      {[65, 40, 85, 60, 90, 75, 95].map((height, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                          <div 
                            className="w-full bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-lg transition-all hover:from-emerald-400"
                            style={{ height: `${height}%` }}
                          ></div>
                          <span className="text-xs text-gray-500">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Orders by Type */}
                  <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-white font-semibold">Orders by Type</h3>
                      <span className="text-sm text-gray-400">Today</span>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: 'Dine-in', value: 45, color: 'emerald' },
                        { label: 'Takeout', value: 30, color: 'blue' },
                        { label: 'Delivery', value: 25, color: 'orange' },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">{item.label}</span>
                            <span className="text-white">{item.value}%</span>
                          </div>
                          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                item.color === 'emerald' ? 'bg-emerald-500' :
                                item.color === 'blue' ? 'bg-blue-500' : 'bg-orange-500'
                              }`}
                              style={{ width: `${item.value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-semibold">Recent Orders</h3>
                    <button className="text-sm text-emerald-400 hover:text-emerald-300">View All</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-gray-400 text-sm border-b border-gray-700">
                          <th className="text-left py-3">Order ID</th>
                          <th className="text-left py-3">Customer</th>
                          <th className="text-left py-3">Type</th>
                          <th className="text-left py-3">Items</th>
                          <th className="text-left py-3">Total</th>
                          <th className="text-left py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {[
                          { id: '#1234', customer: 'Table 5', type: 'Dine-in', items: 3, total: '$45.00', status: 'Ready', statusColor: 'emerald' },
                          { id: '#1233', customer: 'John D.', type: 'Takeout', items: 5, total: '$72.50', status: 'Preparing', statusColor: 'amber' },
                          { id: '#1232', customer: 'Sarah M.', type: 'Delivery', items: 2, total: '$28.00', status: 'On the way', statusColor: 'blue' },
                          { id: '#1231', customer: 'Table 12', type: 'Dine-in', items: 4, total: '$92.00', status: 'Completed', statusColor: 'gray' },
                        ].map((order, i) => (
                          <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                            <td className="py-3 text-white font-medium">{order.id}</td>
                            <td className="py-3 text-gray-300">{order.customer}</td>
                            <td className="py-3 text-gray-300">{order.type}</td>
                            <td className="py-3 text-gray-300">{order.items} items</td>
                            <td className="py-3 text-white font-medium">{order.total}</td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                order.statusColor === 'emerald' ? 'bg-emerald-500/20 text-emerald-400' :
                                order.statusColor === 'amber' ? 'bg-amber-500/20 text-amber-400' :
                                order.statusColor === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Management Screenshot */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {t.demoMenu}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">{t.demoMenuDesc}</p>
          
          {/* Menu Mockup */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Menu Items</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Manage your restaurant menu</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium">
                  Categories
                </button>
                <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium">
                  + Add Item
                </button>
              </div>
            </div>
            
            {/* Menu Categories */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {['All Items', 'Appetizers', 'Main Courses', 'Desserts', 'Beverages'].map((cat, i) => (
                <button 
                  key={i}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                    i === 0 
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            {/* Menu Items Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Grilled Salmon', category: 'Main', price: '$24.99', status: 'Available', image: '🐟' },
                { name: 'Caesar Salad', category: 'Appetizer', price: '$12.99', status: 'Available', image: '🥗' },
                { name: 'Beef Burger', category: 'Main', price: '$16.99', status: 'Available', image: '🍔' },
                { name: 'Tiramisu', category: 'Dessert', price: '$8.99', status: 'Available', image: '🍰' },
                { name: 'Margherita Pizza', category: 'Main', price: '$18.99', status: 'Low Stock', image: '🍕' },
                { name: 'Fresh Lemonade', category: 'Beverage', price: '$4.99', status: 'Available', image: '🍋' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center text-2xl">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">{item.price}</p>
                    <span className={`text-xs ${
                      item.status === 'Available' 
                        ? 'text-emerald-600 dark:text-emerald-400' 
                        : 'text-amber-600 dark:text-amber-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-12 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to see it in action?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Schedule a personalized demo with our team
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            {t.ctaButton}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;
