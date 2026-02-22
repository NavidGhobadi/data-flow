import { useNotificationStore } from '../stores/useNotificationStore';

export const Toaster = () => {
    const notifications = useNotificationStore(state => state.notifications);

    return (
        <div className="fixed top-5 right-5 z-[100] w-80 pointer-events-none">
            <div className="max-h-[80vh] overflow-y-auto no-scrollbar pointer-events-auto flex flex-col gap-2">
                {notifications.map((n) => (
                    <div
                        key={n.id}
                        className={`
              p-4 rounded-lg shadow-2xl border-l-4 transform transition-all animate-in slide-in-from-right
              ${n.type === 'success' ? 'bg-gray-800 border-green-500' : 'bg-gray-800 border-red-500'}
            `}
                    >
                        <div className="flex justify-between items-start">
                            <p className="text-sm font-medium text-gray-200">{n.message}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Indicator if too many items */}
            {notifications.length > 5 && (
                <div className="text-center text-[10px] text-gray-500 mt-2 bg-gray-900/80 backdrop-blur py-1 rounded-full">
                    + {notifications.length - 5} more notifications
                </div>
            )}
        </div>
    );
};