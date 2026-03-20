import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Card = forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "bg-card rounded-2xl shadow-soft hover:shadow-card-hover transition-shadow duration-300 text-text-dark overflow-hidden",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
Card.displayName = "Card";

const CardHeader = forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props}>
    {children}
  </div>
));
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef(({ className, children, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-xl font-heading font-semibold", className)} {...props}>
    {children}
  </h3>
));
CardTitle.displayName = "CardTitle";

const CardContent = forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props}>
    {children}
  </div>
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };
