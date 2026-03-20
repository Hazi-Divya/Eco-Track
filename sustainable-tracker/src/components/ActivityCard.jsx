import { Card, CardContent } from "./ui/Card";
import { Leaf, Car, Zap, Utensils, Home, Droplet, Trash, ShoppingBag } from "lucide-react";
import { cn } from "../lib/utils";
import { CATEGORIES } from "../lib/activityData";

const categoryConfig = {
  [CATEGORIES.PERSONAL_TRANSPORT]: { icon: Car, color: "text-blue-500", bg: "bg-blue-100" },
  [CATEGORIES.HOUSEHOLD_TRANSPORT]: { icon: Car, color: "text-blue-500", bg: "bg-blue-100" },
  [CATEGORIES.PERSONAL_ENERGY]: { icon: Zap, color: "text-yellow-500", bg: "bg-yellow-100" },
  [CATEGORIES.HOUSEHOLD_ELECTRICITY]: { icon: Zap, color: "text-yellow-500", bg: "bg-yellow-100" },
  [CATEGORIES.HOUSEHOLD_COOKING]: { icon: Home, color: "text-orange-500", bg: "bg-orange-100" },
  [CATEGORIES.PERSONAL_FOOD]: { icon: Utensils, color: "text-orange-500", bg: "bg-orange-100" },
  [CATEGORIES.PERSONAL_WATER]: { icon: Droplet, color: "text-cyan-500", bg: "bg-cyan-100" },
  [CATEGORIES.HOUSEHOLD_WATER]: { icon: Droplet, color: "text-cyan-500", bg: "bg-cyan-100" },
  [CATEGORIES.PERSONAL_WASTE]: { icon: Trash, color: "text-gray-500", bg: "bg-gray-100" },
  [CATEGORIES.HOUSEHOLD_WASTE]: { icon: Trash, color: "text-gray-500", bg: "bg-gray-100" },
  [CATEGORIES.PERSONAL_LIFESTYLE]: { icon: ShoppingBag, color: "text-primary", bg: "bg-primary/20" },
};

export default function ActivityCard({ activity }) {
  const config = categoryConfig[activity.category] || { icon: Leaf, color: "text-primary", bg: "bg-primary/20" };
  const Icon = config.icon;

  return (
    <Card className="hover:border-primary/50 border border-transparent transition-colors">
      <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={cn("p-3 rounded-xl flex-shrink-0 dark:bg-opacity-20", config.bg)}>
            <Icon className={cn("w-6 h-6", config.color)} />
          </div>
          <div>
            <h4 className="font-semibold text-text-dark">{activity.activity}</h4>
            <div className="flex items-center gap-2 text-sm text-text-light mt-1">
              <span>{activity.category}</span>
              <span>•</span>
              <span>{activity.date}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:items-end w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t border-gray-100 dark:border-gray-800 sm:border-0">
          <div className="font-bold text-lg text-text-dark">
            {activity.value} <span className="text-sm font-normal text-text-light">{activity.unit}</span>
          </div>
          <div className="text-sm font-medium text-red-500 mt-1">
            + {activity.carbonOutput} kg CO₂
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
