import { useState, useEffect } from "react";
import { Lightbulb, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { api } from "../lib/api";
import toast from "react-hot-toast";

export default function Suggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await api.getSuggestions();
        if (res.success) {
          setSuggestions(res.data);
        } else {
          toast.error("Failed to load suggestions.");
        }
      } catch (err) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSuggestions();
  }, []);

  if (isLoading) {
    return <div className="p-8 text-center text-text-light">Generating intelligent suggestions...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-heading text-text-dark">Dynamic Interventions</h1>
        <p className="text-text-light text-sm mt-1">Smart suggestions generated from your tracked activities</p>
      </div>

      <div className="space-y-4">
        {suggestions.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 border border-gray-200 rounded-xl text-text-light">
             You have no suggestions yet. Log more activities to get dynamic recommendations!
          </div>
        ) : (
          suggestions.map((suggestion, index) => (
            <Card key={index} className="overflow-hidden bg-gradient-to-br border-primary/20 from-white to-green-50 shadow-sm transition-shadow">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100 shrink-0">
                      <Lightbulb className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text-dark mb-2">{suggestion.title}</h3>
                      <p className="text-text-light">{suggestion.description}</p>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-100 shadow-sm">
                    <Info className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-text-dark">Impact: </span>
                    <span className={`text-sm font-bold ${
                      suggestion.impact === 'High' ? 'text-green-600' :
                      suggestion.impact === 'Medium' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}>{suggestion.impact}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
