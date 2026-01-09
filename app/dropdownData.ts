
export const CUSTOMER_TYPES = [
  "Individual",
  "HUF",
  "Partnership Firm",
  "Company",
  "LLP"
];
export const PROPERTY_TYPE_1_OPTIONS = [
  "Residential",
  "Commercial",
  "Agricultural",
  "Land",
  "Industrial"
];
export const PROPERTY_TYPE_2_OPTIONS = [
  "Self occupied",
  "Rented",
  "Vacant"
];
export const PROPERTY_TITLE_OPTIONS = [
  "LAL DORA",
  "KHASRA KHATONI PROPERTIES",
  "PATTA PROPERTIES (NON 90A AND 90B)",
  "PROPERTIES HAVING LESS THAN 13 YEARS CHAIN",
  "PROPERTY WITH SANAD OWNERSHIP",
  "UNAPPROVED LOCALITIES AND COLONIES",
  "LAND WITH FENCING",
  "NORMAL PROPERTY",
  "OPEN LAND",
  "REGULAR PROPERTY - IL",
  "PATTA PROPERTY FOR RURAL MP",
  "SHETI NA VIKAS",
  "SIMTAL PROPERTY",
  "SOCIETY PATTA POST 2018",
  "NA",
  "GAMTAL",
  "GAOTHAN",
  "PROPERTIES WITHOUT APPROVED PLAN",
  "REGULAR PROPERTY - IL+IT",
  "REGULAR PROPERTY - IT",
  "REDHILL CATCHMENT AREA FOR CHENNAI",
  "SOCIETY PATTA UPTO 2018",
  "TIN SHED / MANGLORE TILES / CEMENT SHEET ROOF",
  "NOTARIZE POLICY FOR INDORE",
  "NANJAY LAND",
  "LEASE/PATTA",
  "LAND WITH BOUNDARY",
  "ABADI PROPERTY FOR RURAL MP",
  "Property Classification Name",
  "B KHATA PROPERTY",
  "GPA TRANSACTION PROPERTY",
  "MISMATCH IN AREA / IRREGULAR IN SHAPE",
  "ANCESTRAL PROPERTY - E KHATA FOR KARNATAKA",
  "PUNJAI LAND"
];
export const MORTGAGE_TYPE_OPTIONS = [
  "Regd.",
  "MODT"
];
export const MSM_STATUS_OPTIONS = [
  "Micro",
  "Small",
  "Medium"
];
export const RELIGION_OPTIONS = [
  "Buddhism",
  "Christian",
  "Hindu",
  "Jain",
  "Muslim",
  "Sikh",
  "Zorastrianism"
];
export const CATEGORY_OPTIONS = [
  "General",
  "SC",
  "ST",
  "OBC",
  "Others"
];

export const EMPLOYMENT_DATA = {
  "Salaried - Bank Credit": {
    "Government Employee": {
      "Education": [
        "Govt School Teacher",
        "Govt College Lecturer",
        "School Principal",
        "Education Dept Clerk"
      ],
      "Defence": [
        "Army Officer",
        "Navy Personnel",
        "Air Force Staff"
      ],
      "Police": [
        "Police Constable",
        "Sub-Inspector / Inspector",
        "Traffic Police"
      ],
      "Administration": [
        "IAS/IPS/IFS Officer",
        "State Govt Officer",
        "Municipal Corporation Employee"
      ],
      "Healthcare": [
        "Govt Doctor",
        "Staff Nurse",
        "Health Inspector"
      ]
    },
    "Private Employee": {
      "IT/Software": [
        "Software Developer",
        "Data Analyst",
        "QA / Tester",
        "UI/UX Designer",
        "DevOps / Cloud Engineer",
        "Technical Support"
      ],
      "BPO/KPO": [
        "Customer Service Executive",
        "Process Associate",
        "Quality Analyst",
        "Team Leader"
      ],
      "Sales&Marketing": [
        "Sales Executive",
        "Area Sales Manager",
        "Digital Marketing Executive",
        "Brand Manager"
      ],
      "Finance": [
        "Financial Analyst",
        "Accountant",
        "Tax Analyst",
        "Investment Banker (Mid-Level)"
      ],
      "Manufacturing": [
        "Factory Supervisor",
        "Production Manager",
        "Mechanical Engineer",
        "Maintenance Staff"
      ],
      "Admin/HR": [
        "HR Executive",
        "Admin Officer",
        "Talent Acquisition Specialist",
        "Payroll Executive"
      ],
      "Retail": [
        "Store Manager",
        "Sales Executive",
        "Inventory Manager",
        "Floor Supervisor"
      ],
      "Healthcare": [
        "Private Hospital Doctor",
        "Lab Technician",
        "Physiotherapist (Hospital staff)",
        "Radiologist Technician"
      ],
      "Education": [
        "Private School Teacher",
        "College Lecturer (Private)",
        "Tutor in Coaching Center"
      ]
    }
  },
  "Cash Salaried": {
    "Private Employee": {
      "Construction": [
        "Construction Labourer",
        "Mason",
        "Carpenter",
        "Plumber",
        "Electrician",
        "Bar Bender",
        "Painter"
      ],
      "Domestic Services": [
        "Maid",
        "Cook",
        "Driver (Private Household)",
        "Gardener",
        "Housekeeping Staff"
      ],
      "Retail & Shops": [
        "Sales Assistant (Small Shops)",
        "Helper / Cleaner",
        "Delivery Assistant (Local)",
        "Cashier (Small Store)"
      ],
      "Garment & Tailoring": [
        "Tailor",
        "Ironing Staff",
        "Cutting Master",
        "Embroidery Worker"
      ],
      "Beauty & Salon": [
        "Beautician",
        "Hairdresser",
        "Threading Expert",
        "Manicurist / Pedicurist"
      ],
      "Workshops": [
        "Welder (Small Workshop)",
        "Mechanic Assistant",
        "Painting Staff",
        "Lathe Machine Operator"
      ],
      "Hotels & Dhaba": [
        "Waiter",
        "Cleaner / Dishwasher",
        "Room Attendant",
        "Cook (Dhaba)"
      ],
      "Transport": [
        "Truck Helper",
        "Auto Mechanic",
        "Tempo Driver",
        "Cycle Rickshaw Puller"
      ],
      "Street Vendors": [
        "Hawker (Vegetables)",
        "Pan Shop Worker",
        "Tea Stall Worker",
        "Snack Vendor"
      ],
      "Security": [
        "Security Guard (Small Establishment)",
        "Night Watchman"
      ],
      "Printing & Stationery": [
        "Printing Machine Helper",
        "Binding Assistant",
        "Photocopy Machine Operator"
      ],
      "Miscellaneous": [
        "Office Peon",
        "Courier Boy (Local)",
        "Gas Delivery Assistant",
        "Newspaper Delivery Boy"
      ]
    }
  },
  "Self Employed Professional": {
    "Service Provider": {
      "Finance & Accounting": [
        "Chartered Accountant (CA)",
        "Company Secretary (CS)",
        "Cost Accountant (ICWA)",
        "Independent Auditor",
        "Tax Consultant",
        "Investment Advisor (SEBI Registered)",
        "Personal Financial Planner",
        "Bookkeeping Services"
      ],
      "Legal": [
        "Advocate (Civil)",
        "Advocate (Criminal)",
        "Corporate Lawyer",
        "Notary Public",
        "Legal Consultant"
      ],
      "Medical": [
        "General Physician",
        "Dentist",
        "Homeopathy Doctor",
        "Ayurveda Practitioner",
        "Physiotherapist",
        "Occupational Therapist",
        "Speech Therapist",
        "Psychologist / Counselor",
        "Clinical Nutritionist / Dietitian",
        "Ophthalmologist (Clinic Based)",
        "ENT Specialist",
        "Gynecologist (Private Practice)",
        "Orthopedic Doctor"
      ],
      "Education": [
        "Private Tutor (Academic)",
        "Competitive Exam Coach",
        "Skill Development Trainer (Computer  English)",
        "Soft Skills & Personality Coach",
        "Music Teacher",
        "Dance Teacher",
        "Art & Craft Trainer"
      ],
      "Consulting": [
        "IT Consultant (Freelancer)",
        "Project Management Consultant",
        "HR Consultant",
        "Marketing Consultant",
        "Business Strategy Consultant",
        "Data Analytics Consultant"
      ],
      "Engineering & Technical": [
        "Civil Engineer (Freelancer)",
        "Mechanical Engineer (Consulting)",
        "Electrical Engineer (Site Based)",
        "Structural Design Consultant"
      ],
      "Architecture & Design": [
        "Architect",
        "Interior Designer",
        "Landscape Architect",
        "Urban Planner (Freelancer)"
      ],
      "Technology": [
        "Freelance Web Developer",
        "Mobile App Developer",
        "Software Developer (Freelancer)",
        "UI/UX Designer",
        "Graphic Designer",
        "Game Developer (Indie)"
      ],
      "Media & Content": [
        "Content Writer / Blogger",
        "Copywriter",
        "Video Editor",
        "Photographer",
        "Youtuber (Monetized)",
        "Podcast Host",
        "Animator / VFX Artist"
      ],
      "Wellness": [
        "Yoga Instructor",
        "Fitness Trainer / Personal Trainer",
        "Nutrition Coach",
        "Reiki/Alternative Therapy Practitioner",
        "Mental Wellness Coach"
      ]
    }
  },
  "Self Employed Non Professional": {
    "Manufacturer": {
      "Apparels & Accessories": [
        "Garment Manufacturer (Tailoring Unit)",
        "Handloom Weaver",
        "Embroidery Artisan/Unit",
        "Textile Dyer/Printer (Fabric Printing/Dyeing)",
        "Powerloom Cloth Manufacturer"
      ],
      "Food & Beverage": [
        "Flour Mill Owner (Small Chakki)",
        "Spice Products Manufacturer (Masala Grinding)",
        "Pickle Maker (Homemade Pickles)",
        "Papad Maker (Homemade Papad)",
        "Snacks/Namkeen Manufacturer",
        "Bakery Products Manufacturer (Bread/Cakes)",
        "Jam/Jelly Manufacturer"
      ],
      "Wood & Furniture": [
        "Furniture Maker (Carpenter)",
        "Wooden Toy/Craft Maker"
      ],
      "Metal Products": [
        "Metal Fabricator (Grills, Gates)",
        "Blacksmith (Tool/Implements Maker)",
        "Tinsmith (Utensils/Trunk Box Maker)"
      ],
      "Chemicals & Allied": [
        "Soap/Detergent Manufacturer",
        "Candle Maker",
        "Incense Stick (Agarbatti) Maker"
      ],
      "Printing & Paper": [
        "Small Printing Press (Job Printer)",
        "Paper Bag/Envelope Maker"
      ],
      "Leather & Footwear": [
        "Footwear Manufacturer (Shoemaker)",
        "Leather Goods Maker (Bags, Belts)"
      ],
      "Handicrafts & Cottage": [
        "Potter (Earthenware Maker)",
        "Basket Weaver (Bamboo Crafts)",
        "Handmade Toy Maker (Artisan)"
      ],
      "Jewellery & Ornaments": [
        "Goldsmith (Jewelry Maker)",
        "Artificial Jewelry Maker (Imitation)"
      ]
    },
    "Retail Trade": {
      "Apparels & Accessories": [
        "Readymade Garments Shop (Men & Women)",
        "Kids Wear Shop",
        "Footwear Shop",
        "Saree/Textile Shop",
        "Fashion Accessories Shop (Cosmetics/Jewelry)"
      ],
      "Food & Beverage": [
        "Kirana (Grocery) Store",
        "Fruit Seller (Fruit Stall/Vendor)",
        "Vegetable Seller (Cart or Shop)",
        "Meat Shop (Butcher)",
        "Fish Seller"
      ],
      "Building Materials": [
        "Hardware & Tools Store",
        "Electrical Goods Store",
        "Paint & Sanitaryware Store",
        "Cement/Building Materials Dealer"
      ],
      "Auto & Transport": [
        "Auto Spare Parts Shop",
        "Tire Shop (Tyre Puncture & Sales)"
      ],
      "Electronics & Appliances": [
        "Consumer Electronics Store",
        "Mobile Phone Store",
        "Computer & Accessories Store"
      ],
      "Agriculture Inputs": [
        "Seed/Fertilizer/Pesticide Store"
      ],
      "Books & Stationery": [
        "Stationery Shop",
        "Book Store"
      ],
      "Pharmacy & Medical": [
        "Chemist/Pharmacy"
      ],
      "Jewellery & Ornaments": [
        "Jewelry Retailer (Goldsmith’s Shop)",
        "Imitation Jewelry Shop"
      ],
      "Misc. Retail Trade": [
        "Cosmetics Shop",
        "Gift/Toy Shop",
        "Scrap Dealer (Kabadiwala)",
        "Cloth Merchant (Fabric Shop)",
        "Utensils Store"
      ]
    },
    "Wholesale Trade": {
      "Food & Beverage": [
        "Grain/Provisions Wholesaler",
        "Fruit & Vegetable Wholesaler"
      ],
      "Apparels & Accessories": [
        "Textile/Fabric Wholesaler",
        "Garment Wholesaler"
      ],
      "Building Materials": [
        "Hardware/Tools Wholesaler",
        "Construction Materials Wholesaler"
      ],
      "Chemicals & Pharma": [
        "Chemical/Paint Wholesaler",
        "Pharmaceutical Wholesaler (Distributor)"
      ],
      "Auto & Machinery": [
        "Auto Parts Wholesaler"
      ],
      "Misc. Wholesale": [
        "Scrap Bulk Dealer"
      ]
    },
    "Service Provider": {
      "Personal Services": [
        "Barber (Salon)",
        "Beautician/Beauty Parlour",
        "Tailor (Custom Dressmaker)",
        "Dry Cleaner / Laundry Service",
        "Cobbler (Shoe Repair)",
        "Photographer / Photo Studio"
      ],
      "Repair Services": [
        "Bicycle Repair Shop",
        "Motorcycle Mechanic (Two-wheeler Garage)",
        "Auto Mechanic (Car Garage)",
        "Electrician (Electrical Repairs)",
        "Plumber",
        "AC/Refrigerator Repair Technician",
        "Mobile Phone Repair Technician",
        "Computer Repair Services",
        "Carpenter (Home Repairs/Custom Work)",
        "Painter (Building Painter/Contractor)",
        "Mason / Construction Contractor"
      ],
      "Transport & Logistics": [
        "Auto-Rickshaw / Taxi (Owner-Driver)",
        "Truck/Lorry Owner-Operator",
        "Small Goods Van (Tempo) Operator"
      ],
      "Other Services": [
        "Courier Agency (Franchise/Agent)",
        "DTP/Photocopy Shop",
        "Internet Café/Computer Center",
        "Travel Agent (Ticketing)",
        "Insurance Agent (Commission-Based)",
        "Real Estate Broker/Agent"
      ]
    },
    "Agriculture": {
      "Farming (Crops)": [
        "Farmer (Field Crops – e.g. grains)",
        "Vegetable Grower (Market Gardening)",
        "Fruit Orchard Owner",
        "Flower Farmer (Floriculture)"
      ],
      "Livestock & Dairy": [
        "Dairy Farmer (Milk Production)",
        "Poultry Farmer (Chicken/Eggs)",
        "Goat/Sheep Farmer",
        "Pig Farmer",
        "Fish Farmer/Fisherman",
        "Beekeeper (Honey Production)"
      ],
      "Horticulture/Nursery": [
        "Plant Nursery Owner"
      ]
    },
    "Food Business": {
      "Food Service": [
        "Tea Stall (Tea/Coffee Kiosk)",
        "Street Food Vendor (Snacks Cart)",
        "Juice Shop/Stand",
        "Restaurant/Dhaba (Small Eatery)",
        "Fast Food Stall (Quick Bites)",
        "Sweet Shop (Mithai store)",
        "Bakery Shop (Bakery & Pastries)",
        "Catering Service (Events/Meals)",
        "Tiffin Service (Home Cooked Meals Delivery)"
      ]
    },
    "Job Work": {
      "Apparels & Accessories": [
        "Tailor (Piece-Rate Job Work for Garments)",
        "Embroidery Worker (Contract Job)",
        "Cloth Dyer/Printer (Job Work Service)"
      ],
      "Wood & Furniture": [
        "Carpenter (Contract/Job Work)"
      ],
      "Metal Products": [
        "Welder (Contract Job Work)",
        "Machine Shop Operator (Lathe Job Work)"
      ],
      "Food Processing": [
        "Flour Milling Service (Chakki Job Work)",
        "Rice Mill Service (Rice Hulling)",
        "Oil Expeller Service"
      ]
    }
  }
};
