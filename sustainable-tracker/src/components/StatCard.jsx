import { Card, CardContent } from "./ui/Card";
import { cn } from "../lib/utils";

export default function StatCard({ title, value, icon: Icon, trend, trendValue, iconColorClass = "text-primary", iconBgClass = "bg-primary/10" }) {
  const isPositive = trend === "up";
  const trendColor = isPositive ? "text-red-500" : "text-green-500"; 
  // Wait, for emissions, "down" is good (green), "up" is bad (red)
  // Let's rely on the caller to pass positive/negative context, or just default to emissions context.
  // Actually, eco score up is good. Emissions down is good. Let's make it flexible.
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-light">{title}</p>
            <h4 className="text-2xl font-bold mt-2 text-text-dark">{value}</h4>
          </div>
          <div className={cn("p-3 rounded-xl", iconBgClass)}>
            <Icon className={cn("w-6 h-6", iconColorClass)} />
          </div>
        </div>
        
        {trendValue && (
          <div className="mt-4 flex items-center text-sm">
            <span className={cn("font-medium", trend === 'up' ? 'text-red-500' : 'text-primary')}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </span>
            <span className="text-text-light ml-2">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
