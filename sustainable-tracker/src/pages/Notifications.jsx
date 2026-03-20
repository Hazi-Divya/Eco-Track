import { Bell, ShieldAlert, Zap, MessageSquare, Check } from "lucide-react";

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      type: "alert",
      icon: ShieldAlert,
      title: "Goal Reached!",
      description: "You have successfully reduced your transport emissions by 20% this week.",
      time: "2 hours ago",
      read: false,
      color: "text-green-500",
      bg: "bg-green-100",
    },
    {
      id: 2,
      type: "info",
      icon: Zap,
      title: "New Eco Tip Available",
      description: "Check out our new guide on lowering home energy use effectively.",
      time: "5 hours ago",
      read: false,
      color: "text-blue-500",
      bg: "bg-blue-100",
    },
    {
      id: 3,
      type: "message",
      icon: MessageSquare,
      title: "Community Update",
      description: "Local community garden is looking for volunteers this weekend.",
      time: "1 day ago",
      read: true,
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-dark">Notifications</h1>
          <p className="text-text-light text-sm mt-1">Stay updated with your progress and alerts</p>
        </div>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
          <Check size={16} /> Mark all as read
        </button>
      </div>

      <div className="bg-card rounded-2xl border border-gray-100 overflow-hidden shadow-soft">
        <ul className="divide-y divide-gray-100">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <li 
                key={notification.id} 
                className={`p-6 hover:bg-gray-50 dark:hover:bg-gray-50/5 transition-colors ${notification.read ? "opacity-60" : "bg-card"}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${notification.bg}`}>
                    <Icon className={`w-6 h-6 ${notification.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-semibold text-text-dark">
                        {notification.title}
                      </h3>
                      <span className="text-xs text-text-light whitespace-nowrap ml-4">
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-sm text-text-light leading-relaxed">
                      {notification.description}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
