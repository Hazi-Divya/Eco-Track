import { useState, useEffect } from "react";
import ChartComponent from "../components/ChartComponent";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [dailyData, setDailyData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, monthRes, dayRes] = await Promise.all([
          api.getSummary(),
          api.getMonthlyAnalytics(),
          api.getDailyAnalytics()
        ]);
        
        if (sumRes.success) setSummary(sumRes.data);
        if (monthRes.success) setMonthlyData(monthRes.data);
        if (dayRes.success) setDailyData(dayRes.data);
        
      } catch (err) {
        toast.error("Failed to load analytics");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-text-light">Loading analytics...</div>;
  }

  const isNewUser = !summary || summary.total_emission === 0;

  if (isNewUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-text-dark font-heading">Analytics Dashboard</h2>
          <p className="text-text-light mt-2 max-w-md mx-auto">
            No data available. Add personal and household activities to see detailed charts and metrics.
          </p>
        </div>
      </div>
    );
  }

  const categoryData = [
    { name: 'Personal', value: summary.personal_emission },
    { name: 'Household', value: summary.household_emission }
  ].filter(c => c.value > 0);

  // Group monthly dataset
  const formattedMonthlyData = monthlyData.map(d => ({
    name: new Date(d.date).toLocaleDateString(),
    value: d.emission
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-dark">Detailed Analytics</h1>
        <p className="text-text-light text-sm mt-1">Deep dive into your carbon footprint metrics and history</p>
      </div>

      {/* High level metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <h4 className="text-sm font-medium text-text-light mb-1">Total Lifetime Emission</h4>
            <div className="text-3xl font-bold text-red-500">{summary.total_emission.toFixed(2)} kg</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h4 className="text-sm font-medium text-text-light mb-1">Today's Emission</h4>
            <div className="text-3xl font-bold text-orange-500">{dailyData?.emission || 0} kg</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h4 className="text-sm font-medium text-text-light mb-1">Eco Score</h4>
            <div className="text-3xl font-bold text-green-500">{summary.eco_score}/100</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartComponent 
          title="Emissions over Time (30 Days)" 
          data={formattedMonthlyData.length > 0 ? formattedMonthlyData : [{name: "No Data", value: 0}]} 
          type="line" 
          height={400} 
        />
        
        <ChartComponent 
          title="Personal vs Household Scope" 
          data={categoryData} 
          type="pie" 
          height={400} 
        />
      </div>
    </div>
  );
}
