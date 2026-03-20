def generate_suggestions(activities, current_user_id=None):
    """
    Generate eco-friendly suggestions based on user activities.
    """
    suggestions = []
    
    car_emission = 0
    elec_emission = 0
    water_value = 0
    waste_value = 0
    
    for act in activities:
        atype = act.activity_type.lower()
        if 'car ' in atype or 'drive' in atype or 'petrol' in atype or 'diesel' in atype:
            car_emission += act.carbon_emission
        elif 'electric' in atype or 'ac ' in atype or 'air condition' in atype or 'fan' in atype or 'heater' in atype:
            elec_emission += act.carbon_emission
        elif 'water' in atype or 'shower' in atype or 'bath' in atype or 'laundry' in atype:
            water_value += act.value
        elif 'waste' in atype or 'garbage' in atype or 'trash' in atype:
            waste_value += act.value
            
    # Analyze and suggest
    if car_emission > 5.0:
        suggestions.append({
            "id": "sug1",
            "category": "Transportation",
            "title": "High Car Usage Detected",
            "description": f"You generated {round(car_emission, 2)} kg CO₂ from car travel. Consider carpooling, taking the bus, or biking for short distances to significantly lower your footprint.",
            "impact": "High"
        })
        
    if elec_emission > 10.0:
        suggestions.append({
            "id": "sug2",
            "category": "Energy",
            "title": "Reduce Electricity Consumption",
            "description": "Your electricity usage is higher than average. Try reducing AC or heater usage by 1 hour daily and switching to LED bulbs.",
            "impact": "Medium"
        })
        
    if water_value > 60: # minutes
        suggestions.append({
            "id": "sug3",
            "category": "Water",
            "title": "Shorter Showers",
            "description": "You logged significant shower or water time. Reducing your water usage by just a little saves over 15 liters of water and the energy used to heat it.",
            "impact": "Low"
        })
    
    if waste_value > 10:
        suggestions.append({
            "id": "sug4",
            "category": "Waste",
            "title": "Implement Recycling",
            "description": "High waste generation detected. Make sure to separate recyclable plastics, glass, and paper.",
            "impact": "Medium"
        })
        
    if not suggestions:
        suggestions.append({
            "id": "sug_default",
            "category": "General",
            "title": "Great Job!",
            "description": "You're keeping your carbon footprint low. Keep making sustainable choices!",
            "impact": "Low"
        })
        
    return suggestions
