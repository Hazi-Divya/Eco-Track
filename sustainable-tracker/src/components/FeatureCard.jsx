import { Card, CardContent } from "./ui/Card";
import { cn } from "../lib/utils";

export default function FeatureCard({ icon: Icon, title, description, className }) {
  return (
    <Card className={cn("group hover:-translate-y-2 transition-transform duration-300", className)}>
      <CardContent className="p-8 text-center flex flex-col items-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
          <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-heading font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
