// Activity Categories Definition based on user provided factors

export const ACTIVITY_TYPES = {
  PERSONAL: 'Personal Activity',
  HOUSEHOLD: 'Household Activity'
};

export const CATEGORIES = {
  PERSONAL_TRANSPORT: 'Personal Transportation',
  PERSONAL_ENERGY: 'Personal Energy Usage',
  PERSONAL_FOOD: 'Personal Food Consumption',
  PERSONAL_WATER: 'Personal Water Usage',
  PERSONAL_WASTE: 'Personal Waste Generation',
  PERSONAL_LIFESTYLE: 'Personal Lifestyle & Consumption',

  HOUSEHOLD_ELECTRICITY: 'Household Electricity Consumption',
  HOUSEHOLD_COOKING: 'Household Cooking Energy',
  HOUSEHOLD_WATER: 'Household Water Usage',
  HOUSEHOLD_WASTE: 'Household Waste Management',
  HOUSEHOLD_TRANSPORT: 'Household Transportation',
};

// Simplified structured activities for the dropdowns
export const ACTIVITIES = {
  [CATEGORIES.PERSONAL_TRANSPORT]: [
    { name: 'Car travel (petrol)', unit: 'km', factor: 0.19, inputLabel: 'Distance travelled' },
    { name: 'Car travel (diesel)', unit: 'km', factor: 0.17, inputLabel: 'Distance travelled' },
    { name: 'Hybrid car', unit: 'km', factor: 0.11, inputLabel: 'Distance travelled' },
    { name: 'Electric car', unit: 'km', factor: 0.05, inputLabel: 'Distance travelled' },
    { name: 'Motorcycle / scooter', unit: 'km', factor: 0.08, inputLabel: 'Distance travelled' },
    { name: 'Bus travel', unit: 'km', factor: 0.04, inputLabel: 'Distance travelled' },
    { name: 'Train / metro travel', unit: 'km', factor: 0.03, inputLabel: 'Distance travelled' },
    { name: 'Domestic flight', unit: 'hours', factor: 90.0, inputLabel: 'Flight duration' },
    { name: 'Bicycle travel', unit: 'km', factor: 0.0, inputLabel: 'Distance travelled' },
    { name: 'Walking', unit: 'km', factor: 0.0, inputLabel: 'Distance travelled' },
  ],
  [CATEGORIES.PERSONAL_ENERGY]: [
    { name: 'Laptop usage', unit: 'hours', factor: 0.05, inputLabel: 'Usage hours' },
    { name: 'Desktop computer', unit: 'hours', factor: 0.15, inputLabel: 'Usage hours' },
    { name: 'Mobile phone charging', unit: 'hours', factor: 0.01, inputLabel: 'Charging hours' },
    { name: 'Personal TV usage', unit: 'hours', factor: 0.1, inputLabel: 'Usage hours' },
    { name: 'Personal fan usage', unit: 'hours', factor: 0.03, inputLabel: 'Usage hours' },
  ],
  [CATEGORIES.PERSONAL_FOOD]: [
    { name: 'Beef consumption', unit: 'servings', factor: 6.5, inputLabel: 'Servings consumed' },
    { name: 'Lamb / mutton', unit: 'servings', factor: 5.0, inputLabel: 'Servings consumed' },
    { name: 'Chicken', unit: 'servings', factor: 1.5, inputLabel: 'Servings consumed' },
    { name: 'Fish / seafood', unit: 'servings', factor: 1.2, inputLabel: 'Servings consumed' },
    { name: 'Eggs', unit: 'servings', factor: 0.6, inputLabel: 'Servings consumed' },
    { name: 'Dairy products', unit: 'servings', factor: 0.8, inputLabel: 'Servings consumed' },
    { name: 'Vegetables', unit: 'servings', factor: 0.2, inputLabel: 'Servings consumed' },
  ],
  [CATEGORIES.PERSONAL_WATER]: [
    { name: 'Shower', unit: 'minutes', factor: 0.05, inputLabel: 'Duration (water treatment est.)' },
    { name: 'Bath', unit: 'uses', factor: 0.15, inputLabel: 'Number of uses' },
    { name: 'Laundry (personal)', unit: 'loads', factor: 0.2, inputLabel: 'Number of loads' },
  ],
  [CATEGORIES.PERSONAL_WASTE]: [
    { name: 'Plastic packaging', unit: 'items', factor: 0.1, inputLabel: 'Number of items' },
    { name: 'Food waste', unit: 'kg', factor: 2.5, inputLabel: 'Weight of waste' },
    { name: 'Paper waste', unit: 'kg', factor: 1.0, inputLabel: 'Weight of waste' },
  ],
  [CATEGORIES.PERSONAL_LIFESTYLE]: [
    { name: 'Clothing purchase', unit: 'items', factor: 15.0, inputLabel: 'Items purchased' },
    { name: 'Online delivery', unit: 'deliveries', factor: 1.2, inputLabel: 'Number of deliveries' },
  ],
  
  // Household
  [CATEGORIES.HOUSEHOLD_ELECTRICITY]: [
    { name: 'Air conditioner', unit: 'hours', factor: 1.5, inputLabel: 'Usage hours' },
    { name: 'Refrigerator', unit: 'days', factor: 2.0, inputLabel: 'Days active' },
    { name: 'Washing machine', unit: 'loads', factor: 0.5, inputLabel: 'Number of loads' },
    { name: 'Lighting (whole house)', unit: 'hours', factor: 0.4, inputLabel: 'Usage hours' },
  ],
  [CATEGORIES.HOUSEHOLD_COOKING]: [
    { name: 'LPG gas cylinder', unit: 'cylinders', factor: 42.0, inputLabel: 'Cylinders used' },
    { name: 'Natural gas pipeline', unit: 'hours', factor: 1.2, inputLabel: 'Cooking hours' },
    { name: 'Electric cooking', unit: 'hours', factor: 1.5, inputLabel: 'Cooking hours' },
  ],
  [CATEGORIES.HOUSEHOLD_WATER]: [
    { name: 'Garden irrigation', unit: 'minutes', factor: 0.1, inputLabel: 'Watering time' },
    { name: 'Car washing', unit: 'washes', factor: 0.5, inputLabel: 'Number of washes' },
  ],
  [CATEGORIES.HOUSEHOLD_WASTE]: [
    { name: 'Kitchen waste', unit: 'kg', factor: 2.5, inputLabel: 'Weight of waste' },
    { name: 'Recycled waste', unit: 'kg', factor: -1.0, inputLabel: 'Weight recycled' },
  ],
  [CATEGORIES.HOUSEHOLD_TRANSPORT]: [
    { name: 'Family car travel', unit: 'km', factor: 0.19, inputLabel: 'Total distance' },
    { name: 'Carpool usage', unit: 'km', factor: 0.08, inputLabel: 'Total distance' },
  ]
};

export const getActivitiesForCategory = (categoryGroup, categoryName) => {
  return ACTIVITIES[categoryName] || [];
};

export const getCategoryGroups = () => {
  return {
    [ACTIVITY_TYPES.PERSONAL]: [
      CATEGORIES.PERSONAL_TRANSPORT,
      CATEGORIES.PERSONAL_ENERGY,
      CATEGORIES.PERSONAL_FOOD,
      CATEGORIES.PERSONAL_WATER,
      CATEGORIES.PERSONAL_WASTE,
      CATEGORIES.PERSONAL_LIFESTYLE,
    ],
    [ACTIVITY_TYPES.HOUSEHOLD]: [
      CATEGORIES.HOUSEHOLD_ELECTRICITY,
      CATEGORIES.HOUSEHOLD_COOKING,
      CATEGORIES.HOUSEHOLD_WATER,
      CATEGORIES.HOUSEHOLD_WASTE,
      CATEGORIES.HOUSEHOLD_TRANSPORT,
    ]
  };
};
