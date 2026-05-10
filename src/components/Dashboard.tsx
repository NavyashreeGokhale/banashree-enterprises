import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, onSnapshot, query, limit, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingCart, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function Dashboard() {
  const [stats, setStats] = useState({
    inventoryCount: 0,
    orderCount: 0,
    clientCount: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inventory count
    const unsubInventory = onSnapshot(collection(db, 'inventory'), (snapshot) => {
      setStats(prev => ({ ...prev, inventoryCount: snapshot.size }));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'inventory'));

    // Orders and revenue
    const unsubOrders = onSnapshot(collection(db, 'orders'), (snapshot) => {
      const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const revenue = orders.reduce((acc: number, order: any) => acc + (order.totalAmount || 0), 0);
      setStats(prev => ({ ...prev, orderCount: snapshot.size, totalRevenue: revenue }));
      setRecentOrders(orders.slice(0, 5));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'orders'));

    // Clients count
    const unsubClients = onSnapshot(collection(db, 'clients'), (snapshot) => {
      setStats(prev => ({ ...prev, clientCount: snapshot.size }));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'clients'));

    setLoading(false);
    return () => {
      unsubInventory();
      unsubOrders();
      unsubClients();
    };
  }, []);

  const chartData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: stats.totalRevenue / 10 }, // Mocking some growth
  ];

  if (loading) return <div className="text-center py-12">Loading dashboard...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Admin Dashboard</h2>
          <p className="text-stone-500">Welcome back, Mallesh Malagi. Here's what's happening today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} icon={TrendingUp} color="text-green-600" />
        <StatCard title="Active Orders" value={stats.orderCount.toString()} icon={ShoppingCart} color="text-blue-600" />
        <StatCard title="Inventory Items" value={stats.inventoryCount.toString()} icon={Package} color="text-orange-600" />
        <StatCard title="Total Clients" value={stats.clientCount.toString()} icon={Users} color="text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <Card className="border-stone-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#f97316' }}
                />
                <Bar dataKey="revenue" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="border-stone-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-stone-400">
                <AlertCircle className="h-8 w-8 mb-2" />
                <p>No orders found yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <div>
                      <p className="font-medium text-stone-900">{order.clientName}</p>
                      <p className="text-xs text-stone-500">{order.status}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-stone-900">₹{order.totalAmount?.toLocaleString()}</p>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest">
                        {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'Recent'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string, value: string, icon: any, color: string }) {
  return (
    <Card className="border-stone-200 shadow-sm overflow-hidden relative group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-stone-500 uppercase tracking-widest mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-stone-900">{value}</h3>
          </div>
          <div className={`p-3 rounded-xl bg-stone-50 ${color} group-hover:scale-110 transition-transform`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
      <div className={`absolute bottom-0 left-0 h-1 w-full bg-current opacity-20 ${color}`} />
    </Card>
  );
}
