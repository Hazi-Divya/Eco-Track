import { useState, useEffect } from "react";
import { Camera, User, Mail, Shield, Calendar } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [ecoScore, setEcoScore] = useState(100);
  const [level, setLevel] = useState("Beginner");
  
  // Form states
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileRes, summaryRes] = await Promise.all([
          api.getProfile(),
          api.getSummary()
        ]);
        
        if (profileRes.success) {
          setProfile(profileRes.data);
          setName(profileRes.data.name);
        }
        
        if (summaryRes.success) {
          setEcoScore(summaryRes.data.eco_score);
          setLevel(summaryRes.data.level);
        }
      } catch (err) {
        toast.error("Failed to load profile data");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.updateSettings({ name });
      if (res.success) {
        toast.success("Profile updated successfully!");
        setProfile(res.data);
      } else {
        toast.error(res.message || "Failed to update profile");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    
    try {
      const res = await api.updateSettings({ password });
      if (res.success) {
        toast.success("Password updated successfully!");
        setPassword("");
        setConfirmPassword("");
      } else {
        toast.error(res.message || "Failed to update password");
      }
    } catch (err) {
      toast.error("An error occurred");
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-text-light">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="p-8 text-center text-text-light">Failed to load profile. Please log in again.</div>;
  }

  const joinDate = new Date(profile.created_at).toLocaleDateString();
  const initials = profile.name ? profile.name.substring(0, 2).toUpperCase() : "US";

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-dark">User Profile</h1>
        <p className="text-text-light text-sm mt-1">Manage your personal information and preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar / Photo */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="relative mb-4 group cursor-pointer">
                <div className="w-24 h-24 rounded-full bg-primary/20 text-primary flex items-center justify-center text-3xl font-bold border-4 border-white shadow-md uppercase">
                  {initials}
                </div>
                <div className="absolute bottom-0 right-0 p-1.5 bg-white rounded-full shadow-sm border border-gray-100 group-hover:bg-gray-50 transition-colors">
                  <Camera size={16} className="text-gray-500" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-text-dark">{profile.name}</h3>
              <p className="text-sm text-text-light mb-4">{level}</p>
              <div className="w-full px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100 mb-2">
                Eco Score: {ecoScore}
              </div>
              <div className="flex items-center gap-2 text-xs text-text-light mt-2">
                <Calendar size={14} /> Joined {joinDate}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b border-gray-50">
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full pl-10 pr-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors dark:bg-gray-800/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input 
                      type="email" 
                      value={profile.email} 
                      disabled
                      className="w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-100 dark:bg-gray-800/80 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-text-light mt-1">Contact support to change your email address.</p>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button type="submit">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-gray-50">
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">New Password</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full pl-10 pr-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors dark:bg-gray-800/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Confirm New Password</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full pl-10 pr-3 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors dark:bg-gray-800/50"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <Button type="submit" variant="outline" className="text-text-dark border-gray-200 hover:bg-gray-50 font-medium">Update Password</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
