
import React from 'react';
import { User, Order, OrderStatus } from '../types';
import { subscribeToUserOrders } from '../services/orderService';

interface HistoryProps {
  user: User;
}

const History: React.FC<HistoryProps> = ({ user }) => {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Real-time subscription for the user's orders
    const unsubscribe = subscribeToUserOrders(user.id!, (data) => {
      setOrders(data);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [user.id]);

  const StatusBadge = ({ status }: { status: OrderStatus }) => {
    const styles: Record<string, string> = {
      'অর্ডার গ্রহণ': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'কাজ চলমান': 'bg-blue-100 text-blue-800 border-blue-200',
      'কাজ শেষ': 'bg-green-100 text-green-800 border-green-200'
    };
    return (
      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase border ${styles[status] || 'bg-gray-50 text-gray-400 border-gray-100'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in duration-500 text-black pb-20">
      <h2 className="text-3xl font-black text-black mb-8 flex items-center gap-3">
        <span className="w-2 h-8 bg-black rounded-full"></span>
        অর্ডার হিস্টোরি
      </h2>

      {loading && orders.length === 0 ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black"></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white p-12 rounded-[2.5rem] border border-gray-100 text-center shadow-sm">
          <p className="text-gray-400 font-bold italic">এখনো কোনো অর্ডার করা হয়নি।</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-black transition-all group animate-in slide-in-from-bottom-2 duration-300">
              <div className="space-y-3 flex-grow">
                <div className="flex items-center gap-3 flex-wrap">
                  <StatusBadge status={order.status} />
                  <span className="text-[10px] font-bold text-gray-300">#{order.id.slice(0, 8)}</span>
                </div>
                <h3 className="font-black text-black text-xl">{order.type}</h3>
                <div className="flex flex-wrap gap-2">
                  {order.serviceOptions.map(opt => (
                    <span key={opt} className="bg-gray-50 text-[10px] font-bold px-3 py-1 rounded-xl border border-gray-100">{opt}</span>
                  ))}
                </div>
                
                {/* Admin Provided Links/Info */}
                {(order.transactionId || order.fileUrl) && (
                  <div className="mt-4 p-4 bg-orange-50 rounded-2xl border border-orange-100 space-y-2">
                    {order.transactionId && (
                      <p className="text-xs font-bold text-gray-700">Transaction ID: <span className="text-orange-600">{order.transactionId}</span></p>
                    )}
                    {order.fileUrl && (
                      <a 
                        href={order.fileUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-block px-4 py-2 bg-black text-white rounded-xl text-[10px] font-black hover:scale-105 transition-transform"
                      >
                        DOWNLOAD FILE ⬇️
                      </a>
                    )}
                  </div>
                )}
                
                <p className="text-[10px] text-gray-400 font-medium italic">তারিখ: {new Date(order.timestamp).toLocaleDateString('bn-BD')} - {new Date(order.timestamp).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className="flex flex-col gap-3 min-w-[150px] w-full md:w-auto">
                 <button 
                  onClick={() => window.open(`https://wa.me/8801964630680`, '_blank')}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-2xl text-[10px] font-black hover:scale-105 active:scale-95 transition-all shadow-lg"
                 >
                    HELP & CHAT
                 </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
