# Core logic for calculating carbon footprint based on activity factors

EMISSION_FACTORS = {
    # Transportation (kg CO2 per km)
    "car": 0.12,
    "bus": 0.05,
    "train": 0.03,
    "bike": 0.0,
    
    # Household/Energy (kg CO2)
    "electricity": 0.82,     # per kWh
    "shower": 0.05,          # estimated per minute
    
    # Defaults
    "default": 1.0
}

def calculate_emission(activity_type, value):
    """
    Calculate carbon emission based on type and value.
    Formula: Emission = Activity Value * Emission Factor
    """
    factor = EMISSION_FACTORS.get(activity_type.lower(), EMISSION_FACTORS["default"])
    return round(float(value) * factor, 2)
