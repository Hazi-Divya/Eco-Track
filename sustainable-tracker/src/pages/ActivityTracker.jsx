import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { api } from "../lib/api";
import { ACTIVITY_TYPES, getCategoryGroups, getActivitiesForCategory } from "../lib/activityData";

export default function ActivityTracker() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Data State
  const [activities, setActivities] = useState([]);

  const fetchActivities = async () => {
    try {
      const res = await api.getActivities();
      if (res.success) {
        setActivities(res.data);
      } else {
        toast.error("Failed to load activities");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // Form State
  const [selectedType, setSelectedType] = useState(ACTIVITY_TYPES.PERSONAL);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedActivityName, setSelectedActivityName] = useState('');
  const [inputValue, setInputValue] = useState('');

  // Derived Form Options
  const categoriesForType = getCategoryGroups()[selectedType] || [];
  const activityMap = getActivitiesForCategory(selectedType, selectedCategory);
  const selectedActivityObj = activityMap.find(a => a.name === selectedActivityName) || null;

  // Set default dropdowns when type or category changes
  const handleTypeChange = (newType) => {
    setSelectedType(newType);
    const firstCat = getCategoryGroups()[newType][0];
    setSelectedCategory(firstCat);
    setSelectedActivityName(''); // Reset
  };

  const handleCategoryChange = (e) => {
    const newCat = e.target.value;
    setSelectedCategory(newCat);
    const acts = getActivitiesForCategory(selectedType, newCat);
    if (acts.length > 0) {
      setSelectedActivityName(acts[0].name);
    } else {
      setSelectedActivityName('');
    }
  };

  const openAddModal = () => {
    handleTypeChange(ACTIVITY_TYPES.PERSONAL);
    setInputValue('');
    setIsAddModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this activity?")) {
      try {
        const res = await api.deleteActivity(id);
        if (res.success) {
          toast.success("Activity deleted");
          setActivities(activities.filter(a => a.id !== id));
        } else {
          toast.error(res.message || "Failed to delete");
        }
      } catch (err) {
        toast.error("Network error");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedActivityObj || !inputValue) return;

    setIsSubmitting(true);
    try {
      // Backend expects category to be "Personal" or "Household"
      const categoryPayload = selectedType === ACTIVITY_TYPES.PERSONAL ? 'Personal' : 'Household';
      
      const res = await api.addActivity(
        categoryPayload,
        selectedActivityName,
        parseFloat(inputValue),
        selectedActivityObj.unit
      );

      if (res.success) {
        toast.success(res.message || "Activity logged successfully!");
        // Refresh the list from the server to get exact DB object
        fetchActivities();
        setIsAddModalOpen(false);
      } else {
        toast.error(res.message || "Failed to log activity");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Analytics Summaries directly from frontend cache (quicker visual update)
  const personalEmissions = activities
    .filter(a => a.category === 'Personal')
    .reduce((sum, a) => sum + (a.carbon_emission || 0), 0)
    .toFixed(2);
    
  const householdEmissions = activities
    .filter(a => a.category === 'Household')
    .reduce((sum, a) => sum + (a.carbon_emission || 0), 0)
    .toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-text-dark">Activity Tracker</h1>
          <p className="text-text-light text-sm mt-1">Log your daily choices and track their impact</p>
        </div>
        <Button onClick={openAddModal} className="gap-2">
          <Plus size={18} />
          Log Activity
        </Button>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-text-light">Loading activities...</div>
      ) : (
        <>
          {/* Analytics Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h4 className="text-sm font-medium text-text-light mb-1">Total Personal Emissions</h4>
                <div className="text-3xl font-bold text-red-500">{personalEmissions} kg CO₂</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="text-sm font-medium text-text-light mb-1">Total Household Emissions</h4>
                <div className="text-3xl font-bold text-orange-500">{householdEmissions} kg CO₂</div>
              </CardContent>
            </Card>
          </div>

          {/* Activity History List */}
          <Card>
            <CardHeader className="border-b border-gray-50 dark:border-gray-800">
              <CardTitle>Activity History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 text-sm font-medium text-text-light border-b border-gray-50 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                <div className="col-span-5">Activity Details</div>
                <div className="col-span-2">Input Value</div>
                <div className="col-span-3">Estimated Emission</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>
              
              <div className="divide-y divide-gray-50 dark:divide-gray-800">
                {activities.length === 0 ? (
                  <div className="p-8 text-center text-text-light">No activities logged yet. Click "Log Activity" to start tracking.</div>
                ) : activities.map((activity) => (
                  <div key={activity.id} className="p-4 flex flex-col md:grid md:grid-cols-12 md:items-center gap-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="col-span-5">
                      <div className="flex items-center gap-3">
                        <div className="font-medium text-text-dark">{activity.activity_type}</div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${activity.category === 'Personal' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'}`}>
                          {activity.category}
                        </span>
                      </div>
                      <div className="text-xs text-text-light mt-1">Logged on: {new Date(activity.date).toLocaleDateString()}</div>
                    </div>
                    
                    <div className="col-span-2 text-sm text-text-dark">
                      {activity.value} <span className="text-text-light">{activity.unit}</span>
                    </div>
                    
                    <div className="col-span-3 text-sm flex items-center gap-1 font-medium text-red-500">
                       {activity.carbon_emission.toFixed(2)} kg CO₂
                    </div>
                    
                    <div className="col-span-2 flex items-center md:justify-end gap-2 text-text-light">
                      <button onClick={() => handleDelete(activity.id)} className="p-1.5 hover:text-red-500 hover:bg-red-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Add Activity Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title={"Log New Activity"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Impact Scope</label>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button 
                type="button"
                onClick={() => handleTypeChange(ACTIVITY_TYPES.PERSONAL)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${selectedType === ACTIVITY_TYPES.PERSONAL ? 'bg-white shadow-sm text-primary' : 'text-text-light hover:text-text-dark'}`}
              >
                Personal
              </button>
              <button 
                type="button"
                onClick={() => handleTypeChange(ACTIVITY_TYPES.HOUSEHOLD)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${selectedType === ACTIVITY_TYPES.HOUSEHOLD ? 'bg-white shadow-sm text-primary' : 'text-text-light hover:text-text-dark'}`}
              >
                Household
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Category</label>
            <select 
              value={selectedCategory} 
              onChange={handleCategoryChange}
              className="w-full px-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-dark dark:bg-gray-800"
            >
              {categoriesForType.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-dark mb-1">Specific Activity</label>
            <select 
              value={selectedActivityName} 
              onChange={(e) => setSelectedActivityName(e.target.value)}
              className="w-full px-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-dark dark:bg-gray-800"
            >
              <option value="" disabled>Select Activity</option>
              {activityMap.map(act => (
                <option key={act.name} value={act.name}>{act.name} (Factor: {act.factor})</option>
              ))}
            </select>
          </div>
          
          {selectedActivityObj && (
            <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl space-y-3">
              <div>
                <label className="block text-sm font-medium text-text-dark mb-1">
                  {selectedActivityObj.inputLabel}
                </label>
                <div className="flex items-center gap-3">
                  <input 
                    type="number" 
                    min="0"
                    step="0.01"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="0" 
                    className="flex-1 px-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-dark dark:bg-gray-800"
                    required
                  />
                  <span className="text-text-light font-medium bg-white dark:bg-gray-800 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl w-24 text-center">
                    {selectedActivityObj.unit}
                  </span>
                </div>
              </div>

              {inputValue && !isNaN(inputValue) && (
                <div className="pt-3 border-t border-gray-200 flex justify-between items-center bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-text-light">Estimated Emission:</span>
                  <span className="font-bold text-red-500">
                    {(parseFloat(inputValue) * selectedActivityObj.factor).toFixed(2)} kg CO₂
                  </span>
                </div>
              )}
            </div>
          )}
          
          <div className="pt-4 border-t border-gray-100 flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={!selectedActivityObj || !inputValue || isSubmitting}>
              {isSubmitting ? 'Logging...' : 'Log Activity'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
