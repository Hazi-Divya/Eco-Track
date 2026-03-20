import { Bell, Moon, MapPin, Download, Trash2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-dark">Settings</h1>
        <p className="text-text-light text-sm mt-1">Manage app preferences and account settings</p>
      </div>

      <Card>
        <CardHeader className="border-b border-gray-50">
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary mt-1">
                  <Bell size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Notifications</h4>
                  <p className="text-sm text-text-light mt-1">Receive daily reminders to log activities and weekly summaries.</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-500 mt-1">
                  <Moon size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Dark Mode</h4>
                  <p className="text-sm text-text-light mt-1">Switch to dark mode for a low-light eye-friendly experience.</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-500 mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark">Region</h4>
                  <p className="text-sm text-text-light mt-1">Set your region to personalize emission calculations.</p>
                </div>
              </div>
              <select className="px-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors dark:bg-gray-800 text-sm font-medium text-text-dark">
                <option>United States (lb)</option>
                <option>Europe (kg)</option>
                <option>UK (kg)</option>
                <option>Australia (kg)</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-gray-50">
          <CardTitle>Data & Privacy</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-text-dark">Export Data</h4>
              <p className="text-sm text-text-light mt-1">Download a copy of all your tracked activity data as a CSV file.</p>
            </div>
            <Button variant="outline" className="border-gray-200 text-text-dark hover:bg-gray-50 flex-shrink-0">
              <Download size={16} className="mr-2" /> Download CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-100 bg-red-50/30">
        <CardHeader className="border-b border-red-50/50">
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-text-dark">Delete Account</h4>
              <p className="text-sm text-text-light mt-1">Permanently delete your account and remove all associated data.</p>
            </div>
            <Button className="bg-red-100 text-red-600 hover:bg-red-200 shadow-none hover:shadow-none flex-shrink-0 transition-colors border border-red-200 w-auto">
              <Trash2 size={16} className="mr-2" /> Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
