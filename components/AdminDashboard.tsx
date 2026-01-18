
import React from 'react';
import { subscribeToAllOrders, updateOrderStatus, updateOrderDetails, getAllUsers } from '../services/orderService';
import { Order, OrderStatus, User } from '../types';

/**
 * Individual Order Card Component
 */
const OrderItem: React.FC<{ 
  order: Order; 
  onStatusChange: (id: string, s: OrderStatus) => void;
  onUpdateDetails: (id: string, tx: string, url: string) => Promise<void>;
  isUpdating: boolean;
}> = ({ order, onStatusChange, onUpdateDetails, isUpdating }) => {
  const [txId, setTxId] = React.useState(order.transactionId || '');
  const [fUrl, setFUrl] = React.useState(order.fileUrl || '');

  const StatusBadge = ({ status }: { status: OrderStatus }) => {
    const styles: Record<string, string> = {
      'অর্ডার গ্রহণ': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'কাজ চলমান': 'bg-blue-100 text-blue-800 border-blue-200',
      'কাজ শেষ': 'bg-green-100 text-green-800 border-green-200'
    };
    return (
      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase border ${styles[status] || 'bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  const orderIdShort = (order.id || '').slice(0, 8);

  return (
    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 hover:border-black transition-colors animate-in zoom-in duration-300 mb-4">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-4 flex-grow text-black">
          <div className="flex items-center gap-3">
            <StatusBadge status={order.status} />
            <span className="text-[10px] font-bold text-gray-300">ID: #{orderIdShort}</span>
          </div>
          <div>
            <h3 className="font-black text-xl">{order.userName || 'Unknown User'}</h3>
            <div className="flex gap-4 mt-1">
              <p className="text-sm font-bold text-gray-600">📱 {order.userPhone || 'N/A'}</p>
              <p className="text-sm font-bold text-gray-600">👤 {order.userGender || 'N/A'}</p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-3xl space-y-2 border border-gray-100">
            <p className="text-xs font-black uppercase text-gray-400 tracking-widest">সার্ভিস বিস্তারিত</p>
            <p className="text-sm font-bold">{order.type || 'Service Type'}</p>
            <div className="flex flex-wrap gap-2">
              {order.serviceOptions?.map(o => (
                <span key={o} className="bg-white px-2 py-1 rounded-lg text-[10px] font-bold border border-gray-100">{o}</span>
              ))}
            </div>
            {order.details && <p className="text-xs text-gray-500 mt-2 italic">নোট: "{order.details}"</p>}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ট্রানজেকশন আইডি</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs font-bold focus:border-black outline-none"
                placeholder="TX ID..."
                value={txId}
                onChange={(e) => setTxId(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ডাউনলোড লিংক</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs font-bold focus:border-black outline-none"
                placeholder="Link..."
                value={fUrl}
                onChange={(e) => setFUrl(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[200px]">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">স্ট্যাটাস পরিবর্তন</p>
          <div className="flex flex-col gap-2">
            {(['অর্ডার গ্রহণ', 'কাজ চলমান', 'কাজ শেষ'] as OrderStatus[]).map((st) => (
              <button
                key={st}
                onClick={() => onStatusChange(order.id, st)}
                className={`py-2 px-3 rounded-xl text-[10px] font-black border-2 transition-all ${order.status === st ? 'bg-black text-white border-black' : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gray-300'}`}
              >
                {st}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => onUpdateDetails(order.id, txId, fUrl)}
            disabled={isUpdating}
            className="w-full mt-2 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center"
          >
            {isUpdating ? 'আপডেট হচ্ছে...' : 'সেভ করুন'}
          </button>

          <p className="text-[10px] text-gray-400 text-center font-medium mt-auto">
            সময়: {order.timestamp ? new Date(order.timestamp).toLocaleString('bn-BD') : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [users, setUsers] = React.useState<User[]>([]);
  const [tab, setTab] = React.useState<'ORDERS' | 'USERS'>('ORDERS');
  const [filter, setFilter] = React.useState<OrderStatus | 'ALL'>('ALL');
  const [loading, setLoading] = React.useState(true);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    let unsubscribeOrders: () => void = () => {};
    
    const initData = async () => {
      try {
        setLoading(true);
        unsubscribeOrders = subscribeToAllOrders((newOrders) => {
          setOrders(newOrders || []);
          setLoading(false);
        });
        
        const allUsers = await getAllUsers();
        setUsers(allUsers || []);
      } catch (err) {
        console.error("Admin Dashboard Init Error:", err);
        setLoading(false);
      }
    };
    
    initData();
    return () => {
      if (unsubscribeOrders) unsubscribeOrders();
    };
  }, []);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, status);
    } catch (err) {
      alert("স্ট্যাটাস পরিবর্তন সফল হয়নি!");
    }
  };

  const handleUpdateOrderDetails = async (orderId: string, transactionId: string, fileUrl: string) => {
    try {
      setUpdatingId(orderId);
      await updateOrderDetails(orderId, { transactionId, fileUrl });
      alert("অর্ডার তথ্য সফলভাবে সেভ হয়েছে!");
    } catch (err) {
      alert("আপডেট ব্যর্থ হয়েছে!");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = filter === 'ALL' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="animate-in fade-in duration-500 space-y-8 pb-20 text-black">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tight">Admin Panel 🔒</h2>
          <p className="text-gray-600 text-sm font-medium">রিয়েল-টাইমে অর্ডার ও ইউজার ম্যানেজমেন্ট</p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
          <button 
            onClick={() => setTab('ORDERS')}
            className={`px-6 py-2 rounded-xl text-[10px] font-black transition-all ${tab === 'ORDERS' ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:text-black'}`}
          >
            ORDERS
          </button>
          <button 
            onClick={() => setTab('USERS')}
            className={`px-6 py-2 rounded-xl text-[10px] font-black transition-all ${tab === 'USERS' ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:text-black'}`}
          >
            USERS
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent"></div>
          <p className="font-black text-xs text-gray-400 uppercase tracking-widest">লোড হচ্ছে...</p>
        </div>
      ) : tab === 'ORDERS' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'অর্ডার গ্রহণ', 'কাজ চলমান', 'কাজ শেষ'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all border-2 ${filter === f ? 'bg-black text-white border-black shadow-lg' : 'bg-white border-gray-100 text-gray-400 hover:border-gray-300'}`}
              >
                {f}
              </button>
            ))}
          </div>
          {filteredOrders.length === 0 ? (
            <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold">কোনো অর্ডার পাওয়া যায়নি</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <OrderItem 
                key={order.id || Math.random().toString()}
                order={order}
                onStatusChange={handleStatusChange}
                onUpdateDetails={handleUpdateOrderDetails}
                isUpdating={updatingId === order.id}
              />
            ))
          )}
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 animate-in slide-in-from-bottom-2 duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-5 text-[10px] font-black text-black uppercase tracking-widest">ইউজার নাম</th>
                  <th className="px-6 py-5 text-[10px] font-black text-black uppercase tracking-widest">ফোন নম্বর</th>
                  <th className="px-6 py-5 text-[10px] font-black text-black uppercase tracking-widest">লিঙ্গ (Gender)</th>
                  <th className="px-6 py-5 text-[10px] font-black text-black uppercase tracking-widest">রেজিস্ট্রেশন তারিখ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id || Math.random().toString()} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 overflow-hidden">
                          {u.profilePic ? (
                            <img src={u.profilePic} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <span className="font-black text-orange-600 text-xs">{u.name ? u.name[0] : '?'}</span>
                          )}
                        </div>
                        <span className="text-sm font-black">{u.name || 'Unknown User'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <span className="text-sm font-bold text-gray-700">{u.phone || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase border ${u.gender === 'ছেলে' ? 'bg-blue-50 text-blue-600 border-blue-100' : u.gender === 'মেয়ে' ? 'bg-pink-50 text-pink-600 border-pink-100' : 'bg-gray-50 text-gray-400'}`}>
                          {u.gender || 'N/A'}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-500">
                      {u.timestamp ? new Date(u.timestamp).toLocaleDateString('bn-BD') : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {users.length === 0 && <p className="text-center py-10 text-gray-400 font-bold">এখনো কোনো ইউজার নিবন্ধন করেনি</p>}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
