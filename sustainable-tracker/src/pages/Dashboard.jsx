import { useState, useEffect } from "react";
import { Activity, Zap, TrendingDown, Award, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import ChartComponent from "../components/ChartComponent";
import ActivityCard from "../components/ActivityCard";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  const fetchData = async () => {
    try {
      const [sumRes, monthRes, actRes] = await Promise.all([
        api.getSummary(),
        api.getMonthlyAnalytics(),
        api.getActivities()
      ]);
      
      if (sumRes.success) setSummary(sumRes.data);
      if (monthRes.success) setMonthlyData(monthRes.data);
      if (actRes.success) {
        // Just take the top 5 most recent activities for the dashboard
        setRecentActivities(actRes.data.slice(0, 5));
      }
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-text-light">Loading dashboard...</div>;
  }

  // Handle Empty State (New User)
  const isNewUser = !summary || summary.total_emission === 0;

  if (isNewUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="p-6 bg-primary/10 rounded-full">
          <Leaf className="w-16 h-16 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-text-dark font-heading">Welcome to Sustainable Tracker!</h2>
          <p className="text-text-light mt-2 max-w-md mx-auto">
            You currently have no data available. Start logging your personal and household activities to see your Eco Score and detailed analytics.
          </p>
        </div>
        <Link to="/activity" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors">
          <Activity size={18} />
          Log Your First Activity
        </Link>
      </div>
    );
  }

  // Transform monthly data for the chart (grouped by day if possible, or just returned raw)
  // Re-map to fit chart expectations if necessary
  const formattedChartData = monthlyData.map(d => ({
    name: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
    value: d.emission
  })).slice(-7); // take last 7 days for weekly view

  // Category breakdown for pie chart
  const categoryData = [
    { name: 'Personal', value: summary.personal_emission },
    { name: 'Household', value: summary.household_emission }
  ].filter(c => c.value > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-dark">Dashboard Overview</h1>
          <p className="text-text-light text-sm mt-1">Track your personal vs household footprint</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Personal Emissions" 
          value={`${summary.personal_emission} kg`}
          icon={Zap} 
          iconColorClass="text-red-500" 
          iconBgClass="bg-red-100 dark:bg-red-900/30 dark:text-red-400" 
        />
        <StatCard 
          title="Total Household Emissions" 
          value={`${summary.household_emission} kg`}
          icon={Activity} 
          iconColorClass="text-orange-500" 
          iconBgClass="bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400" 
        />
        <StatCard 
          title="Eco Score" 
          value={`${summary.eco_score}/100`}
          icon={Award} 
          iconColorClass="text-green-500" 
          iconBgClass="bg-green-100 dark:bg-green-900/30 dark:text-green-400" 
        />
        <StatCard 
          title="Sustainability Level" 
          value={summary.level} 
          icon={TrendingDown} 
          iconColorClass="text-blue-500" 
          iconBgClass="bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400" 
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartComponent 
            title="Recent Emissions (kg CO2)" 
            data={formattedChartData} 
            type="bar" 
            height={320} 
          />
        </div>
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Eco Score</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center pt-0">
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Visual ring representation */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#F3F4F6" strokeWidth="8" fill="none" />
                  <circle 
                    cx="50" cy="50" r="40" 
                    stroke="#2ECC71" strokeWidth="8" fill="none" 
                    strokeLinecap="round"
                    strokeDasharray="251.2" 
                    strokeDashoffset={251.2 - (251.2 * summary.eco_score) / 100} 
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-text-dark">{summary.eco_score}</span>
                  <span className="text-sm font-medium text-text-light">{summary.level}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity and Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Recent Activities</CardTitle>
              <Link to="/activity" className="text-sm text-primary font-medium hover:underline">View All</Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.length === 0 ? (
                <p className="text-text-light text-sm">No recent activities found.</p>
              ) : recentActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <ChartComponent 
            title="Scope Comparison (%)" 
            data={categoryData} 
            type="pie" 
            height={300} 
          />
        </div>
      </div>
    </div>
  );
}
