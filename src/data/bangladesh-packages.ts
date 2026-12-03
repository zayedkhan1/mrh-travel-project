import { imageConfig } from "@/config/images";
import type { DomesticTourPackage } from "@/types";

export const bangladeshPackagesData: DomesticTourPackage[] = [
  {
    id: "pkg-bandarban-2d1n",
    title: "2 Days / 1 Night Bandarban Adventure",
    slug: "bandarban-adventure-2d1n",
    destinationId: "dest-bandarban",
    destinationSlug: "bandarban",
    destinationName: "Bandarban",
    shortDescription:
      "Explore Nilgiri sky decks, Nilachal sunset ridge, Golden Temple, and Shailopropat waterfall on an organized hill escape.",
    description:
      "Designed for weekend explorers and families, this 2 Days / 1 Night Bandarban package blends misty mountain viewpoints with convenient Chander Gari transfers and hill-view accommodation assistance.",
    coverImage: imageConfig.bangladeshDestinations.bandarban,
    coverAlt: "Bandarban green mountain ridges",
    gallery: [
      imageConfig.bangladeshDestinations.bandarban,
      imageConfig.bangladeshDestinations.nafakhum,
      imageConfig.bangladeshDestinations.sajekValley,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 5800,
    childPricePerPerson: 4200,
    minTravelers: 2,
    maxTravelers: 24,
    category: "Adventure Tours",
    sampleRating: 4.8,
    sampleReviewCount: 38,
    hotelInfo:
      "1 Night stay in a clean hill-view resort or standard town hotel in Bandarban (twin/family sharing, subject to confirmation).",
    transportationDetails:
      "Dhaka/Narayanganj – Bandarban round-trip AC/Non-AC highway coach plus local 4WD Chander Gari for mountain sightseeing.",
    itinerary: [
      {
        day: 1,
        title: "Arrival, Nilgiri Cloud Deck & Chimbuk Hill",
        activities: [
          "Early morning arrival in Bandarban town and fresh breakfast",
          "Transfer by Chander Gari along scenic hill roads to Shailopropat & Chimbuk Hill",
          "Explore Nilgiri Viewpoint and afternoon lunch at hilltop",
          "Evening sunset at Nilachal Tourist Center & hotel check-in",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Bandarban Hill Resort / Hotel",
      },
      {
        day: 2,
        title: "Golden Temple, Meghla & Return Journey",
        activities: [
          "Morning visit to Buddha Dhatu Jadi (Golden Temple)",
          "Walk across suspension bridges at Meghla Tourist Complex",
          "Local handicraft shopping in Bandarban town",
          "Afternoon departure for Dhaka / Narayanganj",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Overnight return / Evening arrival",
      },
    ],
    includedServices: [
      "Round-trip bus transportation guidance & arrangement",
      "1 Night resort/hotel accommodation assistance",
      "Local Chander Gari sightseeing transfers",
      "Guided tour coordinator support",
      "Standard meals as outlined in itinerary",
    ],
    excludedServices: [
      "Entry tickets at tourist spots & personal camera fees",
      "Personal shopping, snacks, or tips",
      "Extra activity charges or medical expenses",
    ],
    availableDates: [
      "Every Thursday Night Departure (Sample)",
      "December 18–19, 2026 (Sample)",
      "December 25–26, 2026 (Sample)",
      "January 08–09, 2027 (Sample)",
    ],
    importantInstructions: [
      "Carry your original National ID (NID) or Passport for hill checkpoints.",
      "Wear comfortable walking shoes with good grip.",
      "Schedule may adjust slightly based on hill weather or traffic.",
    ],
    cancellationPolicy:
      "Inquiry-based booking: our coordinator explains exact vendor cancellation & rescheduling terms prior to final confirmation.",
    faqs: [
      {
        question: "Can we depart from Narayanganj / Bhulta?",
        answer:
          "Yes, boarding coordination from Dhaka (Sayedabad/Fakirapool) or nearby highway points can be arranged upon consultation.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-sajek-3d2n",
    title: "3 Days / 2 Nights Sajek Valley Tour",
    slug: "sajek-valley-tour-3d2n",
    destinationId: "dest-sajek-valley",
    destinationSlug: "sajek-valley",
    destinationName: "Sajek Valley",
    shortDescription:
      "Wake up above drifting clouds at Ruilui & Konglak Para, plus Alutila Cave and Risang Waterfall in Khagrachari.",
    description:
      "Experience Bangladesh's iconic cloud kingdom with coordinated Chander Gari convoy travel, wooden resort stays in Sajek Valley, sunset viewpoints at Helipad, and classic Khagrachari caves and cascades.",
    coverImage: imageConfig.bangladeshDestinations.sajekValley,
    coverAlt: "Sajek Valley misty hills at sunrise",
    gallery: [
      imageConfig.bangladeshDestinations.sajekValley,
      imageConfig.bangladeshDestinations.khagrachari,
      imageConfig.bangladeshDestinations.rangamati,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 7200,
    childPricePerPerson: 5400,
    minTravelers: 2,
    maxTravelers: 24,
    category: "Mountain Tours",
    sampleRating: 4.9,
    sampleReviewCount: 54,
    hotelInfo:
      "2 Nights stay in wooden hilltop eco-cottages in Ruilui Para, Sajek Valley (cloud-facing options subject to availability).",
    transportationDetails:
      "Dhaka – Khagrachari highway coach + dedicated 4WD Chander Gari jeep for Sajek convoy & Khagrachari sightseeing.",
    itinerary: [
      {
        day: 1,
        title: "Khagrachari Arrival & Ascent to Sajek Valley",
        activities: [
          "Morning arrival at Khagrachari & breakfast",
          "Join morning Chander Gari convoy through Baghaihat to Sajek",
          "Check into hilltop cottage & afternoon walk to Ruilui Helipad",
          "Evening bonfire/BBQ option & stargazing",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Sajek Valley Cottage",
      },
      {
        day: 2,
        title: "Sunrise Cloud Sea & Konglak Para Trek",
        activities: [
          "5:30 AM sunrise cloud viewing from Helipad",
          "Guided morning hike to Konglak Para peak",
          "Explore Stone Garden & Lusai Heritage Village",
          "Relaxing afternoon on resort veranda overlooking valley",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Sajek Valley Cottage",
      },
      {
        day: 3,
        title: "Alutila Cave, Risang Waterfall & Return",
        activities: [
          "Morning convoy descent back toward Khagrachari",
          "Explore Alutila Mysterious Cave & Risang Waterfall",
          "Visit Tareng / Horticulture Park Hanging Bridge",
          "Evening departure back to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Highway transport & 4WD Chander Gari transfers",
      "2 Nights cottage accommodation arrangement",
      "Scheduled convoy coordination & guide support",
      "Standard meals during tour days",
    ],
    excludedServices: [
      "Spot entry fees (Sajek, Konglak, Alutila)",
      "Personal snacks, mineral water, and extra BBQ requests",
    ],
    availableDates: [
      "December 17–19, 2026 (Sample)",
      "December 24–26, 2026 (Sample)",
      "January 14–16, 2027 (Sample)",
    ],
    importantInstructions: [
      "Original NID card is mandatory for army checkpoint clearance.",
      "Carry light warm clothing for early morning sunrise viewing.",
    ],
    cancellationPolicy:
      "Inquiry-based booking: terms confirmed with traveler before deposit or ticket issuance.",
    faqs: [
      {
        question: "Is this tour suitable for couples and small friend groups?",
        answer:
          "Yes, we offer both private couple/family room configurations and shared group setups.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-sylhet-2d1n",
    title: "2 Days / 1 Night Sylhet Tour",
    slug: "sylhet-tour-2d1n",
    destinationId: "dest-sylhet",
    destinationSlug: "sylhet",
    destinationName: "Sylhet",
    shortDescription:
      "Discover Sada Pathor, Ratargul Swamp Forest, Lalakhal turquoise canal, and iconic Sylhet tea gardens.",
    description:
      "A refreshing weekend journey into Bangladesh's northeastern valley covering crystal stone rivers, tranquil swamp canals, tea estates, and Sylhet's cultural landmarks.",
    coverImage: imageConfig.bangladeshDestinations.sylhet,
    coverAlt: "Sylhet lush green valley and river stream",
    gallery: [
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.jaflong,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 5200,
    childPricePerPerson: 3800,
    minTravelers: 2,
    maxTravelers: 30,
    category: "Weekend Getaways",
    sampleRating: 4.8,
    sampleReviewCount: 42,
    hotelInfo:
      "1 Night comfortable AC hotel stay in Sylhet city (Zindabazar / Amberkhana area).",
    transportationDetails:
      "Round-trip AC coach or train arrangement from Dhaka plus private microbus/reserved CNG for local sightseeing.",
    itinerary: [
      {
        day: 1,
        title: "Sada Pathor & Ratargul Swamp Forest",
        activities: [
          "Morning arrival in Sylhet & traditional breakfast",
          "Excursion to Bholaganj Sada Pathor & boat ride on Dholai River",
          "Afternoon quiet wooden boat tour inside Ratargul Swamp Forest",
          "Evening visit to Hazrat Shahjalal (R.) Mazar & local market",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Sylhet City Hotel",
      },
      {
        day: 2,
        title: "Jaflong, Lalakhal & Tea Garden Drive",
        activities: [
          "Drive through Malnicherra / Lakkatura tea gardens",
          "Boat ride on emerald Lalakhal canal",
          "Scenic stop at Jaflong Piyain River & Zero Point",
          "Evening return journey to Dhaka / Narayanganj",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Round-trip Dhaka–Sylhet travel arrangement",
      "1 Night hotel stay in Sylhet",
      "Reserved local sightseeing vehicle & boat coordination",
      "Tour assistance & standard meals",
    ],
    excludedServices: [
      "Individual shrine donations, shopping & personal snacks",
      "Additional entry tickets where applicable",
    ],
    availableDates: [
      "Every Friday–Saturday Weekend (Sample)",
      "December 19–20, 2026 (Sample)",
      "January 02–03, 2027 (Sample)",
    ],
    importantInstructions: [
      "Bring extra clothes and sandals for river & stone-bed excursions.",
    ],
    cancellationPolicy:
      "Flexible inquiry stage; final vendor terms shared prior to confirmation.",
    faqs: [
      {
        question: "Can we upgrade from bus to domestic flight Dhaka–Sylhet?",
        answer:
          "Yes! As an air ticketing agency, we can arrange domestic flight upgrades upon request.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-coxs-bazar-3d2n",
    title: "3 Days / 2 Nights Cox's Bazar Tour",
    slug: "coxs-bazar-tour-3d2n",
    destinationId: "dest-coxs-bazar",
    destinationSlug: "coxs-bazar",
    destinationName: "Cox's Bazar",
    shortDescription:
      "Relax along the world's longest natural sea beach with a full Marine Drive tour to Himchari, Inani, and Ramu.",
    description:
      "Ideal for families, couples, and corporate groups seeking coastal relaxation combined with guided Marine Drive excursions and comfortable sea-view hotel arrangements.",
    coverImage: imageConfig.bangladeshDestinations.coxsBazar,
    coverAlt: "Cox's Bazar sunset coastline",
    gallery: [
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.saintMartin,
      imageConfig.bangladeshDestinations.kuakata,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 8500,
    childPricePerPerson: 6000,
    minTravelers: 2,
    maxTravelers: 40,
    category: "Beach Tours",
    sampleRating: 4.9,
    sampleReviewCount: 61,
    hotelInfo:
      "2 Nights stay at a 3-star or boutique family resort near Kolatoli / Marine Drive (subject to confirmation).",
    transportationDetails:
      "Round-trip AC sleeper/business coach (optional domestic flight upgrade via MRH Air Ticketing) + open-roof or AC local vehicle for Marine Drive.",
    itinerary: [
      {
        day: 1,
        title: "Coastal Arrival & Sugandha Sunset",
        activities: [
          "Morning arrival in Cox's Bazar & resort check-in",
          "Leisure afternoon at Laboni & Kolatoli Beach",
          "Sunset walk & Burmese market visit",
        ],
        meals: "Breakfast, Dinner",
        overnight: "Cox's Bazar Resort",
      },
      {
        day: 2,
        title: "Marine Drive, Himchari & Inani Coral Beach",
        activities: [
          "Scenic Marine Drive journey between ocean and hills",
          "Visit Himchari Waterfall & hilltop sea deck",
          "Explore Inani coral boulders & Patuartek beach",
          "Evening fresh seafood dinner option",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Cox's Bazar Resort",
      },
      {
        day: 3,
        title: "Ramu Monasteries / Moheshkhali & Return",
        activities: [
          "Morning beach sunrise & breakfast",
          "Optional Ramu Buddhist Temple or Moheshkhali Island excursion",
          "Check-out and evening departure for Dhaka",
        ],
        meals: "Breakfast",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Round-trip Dhaka–Cox's Bazar coach arrangement",
      "2 Nights resort accommodation assistance",
      "Marine Drive guided half-day tour",
      "Breakfast & select main meals",
    ],
    excludedServices: [
      "Domestic airfare (available as custom add-on)",
      "Water sports, parasailing & personal expenses",
    ],
    availableDates: [
      "December 16–18, 2026 (Sample)",
      "December 25–27, 2026 (Sample)",
      "January 15–17, 2027 (Sample)",
    ],
    importantInstructions: [
      "Flight upgrades to Cox's Bazar Airport (CXB) can be added during inquiry.",
    ],
    cancellationPolicy:
      "Inquiry-based booking; exact hotel and coach terms confirmed before booking issuance.",
    faqs: [
      {
        question: "Can this tour be customized as a private family or couple tour?",
        answer:
          "Yes, simply mention your room preference and travel dates in the booking inquiry form.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-sundarbans-3d2n",
    title: "3 Days / 2 Nights Sundarbans Adventure",
    slug: "sundarbans-adventure-3d2n",
    destinationId: "dest-sundarbans",
    destinationSlug: "sundarbans",
    destinationName: "Sundarbans",
    shortDescription:
      "Cruise deep into UNESCO mangrove waterways aboard a permitted vessel visiting Kotka, Jamtola Beach, and Harbaria.",
    description:
      "An extraordinary wildlife and nature expedition sailing through the Sundarbans mangrove creeks with onboard cabins, Forest Department permits, guided canal rowboat rides, and coastal forest trails.",
    coverImage: imageConfig.bangladeshDestinations.sundarbans,
    coverAlt: "Sundarbans mangrove forest waterways",
    gallery: [
      imageConfig.bangladeshDestinations.sundarbans,
      imageConfig.bangladeshDestinations.nijhumDwip,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 11500,
    childPricePerPerson: 8500,
    minTravelers: 2,
    maxTravelers: 45,
    category: "Nature & Wildlife",
    sampleRating: 4.9,
    sampleReviewCount: 29,
    hotelInfo:
      "2 Nights twin/bunk private cabin accommodation aboard a licensed Sundarbans tourist cruiser.",
    transportationDetails:
      "Dhaka – Khulna AC bus or train + 3-day full vessel cruise with silent canal rowboat excursions.",
    itinerary: [
      {
        day: 1,
        title: "Embarkation at Khulna & Harbaria Eco-Center",
        activities: [
          "Morning boarding on tourist vessel at Khulna",
          "Cruise along Rupsha and Pashur rivers",
          "Afternoon walk on wooden mangrove trail at Harbaria",
        ],
        meals: "Breakfast, Lunch, Evening Snacks, Dinner",
        overnight: "Onboard Sundarbans Cruiser",
      },
      {
        day: 2,
        title: "Kotka Sanctuary, Jamtola Beach & Creek Safari",
        activities: [
          "Dawn rowboat ride through quiet mangrove creeks",
          "Walk through Kotka grass plains to Jamtola sea beach",
          "Visit Kotka Watchtower & wildlife trails",
        ],
        meals: "Breakfast, Lunch, Evening BBQ Dinner",
        overnight: "Onboard Sundarbans Cruiser",
      },
      {
        day: 3,
        title: "Karamjal Wildlife Center & Return to Khulna",
        activities: [
          "Morning visit to Karamjal deer & crocodile breeding station",
          "Sail back to Khulna jetty by late afternoon",
          "Evening return coach/train to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Licensed tourist cruiser cabin & all onboard meals",
      "Forest Department entry permits & armed guard escort",
      "Silent canal rowboat rides & naturalist guide",
    ],
    excludedServices: [
      "Foreign national Forest Department surcharge (if applicable)",
      "Personal binoculars & beverages",
    ],
    availableDates: [
      "December 18–20, 2026 (Sample)",
      "January 08–10, 2027 (Sample)",
      "January 22–24, 2027 (Sample)",
    ],
    importantInstructions: [
      "NID or Passport copy required in advance for Forest Department permit.",
    ],
    cancellationPolicy:
      "Cruiser permits are subject to seasonal schedule; full rules provided before confirmation.",
    faqs: [
      {
        question: "Are meals freshly cooked onboard the vessel?",
        answer:
          "Yes, standard Sundarbans tourist cruisers include freshly prepared onboard meals, tea/coffee, and drinking water.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-srimangal-2d1n",
    title: "2 Days / 1 Night Srimangal Tea Garden Tour",
    slug: "srimangal-tea-garden-2d1n",
    destinationId: "dest-srimangal",
    destinationSlug: "srimangal",
    destinationName: "Srimangal",
    shortDescription:
      "Stroll misty tea estates, walk Lawachara rainforest, visit Baikka Beel bird sanctuary, and taste iconic 7-layer tea.",
    description:
      "A peaceful nature & family getaway into Srimangal's rolling tea hills, wildlife reserves, and eco-resorts — just a half-day journey from Dhaka and Narayanganj.",
    coverImage: imageConfig.bangladeshDestinations.srimangal,
    coverAlt: "Srimangal green terraced tea plantations",
    gallery: [
      imageConfig.bangladeshDestinations.srimangal,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 4800,
    childPricePerPerson: 3500,
    minTravelers: 2,
    maxTravelers: 20,
    category: "Family Tours",
    sampleRating: 4.8,
    sampleReviewCount: 34,
    hotelInfo:
      "1 Night stay in a tranquil tea-garden eco-cottage or boutique resort in Srimangal.",
    transportationDetails:
      "Dhaka – Srimangal train or AC coach/microbus + dedicated local sightseeing vehicle.",
    itinerary: [
      {
        day: 1,
        title: "Tea Gardens, Madhabpur Lake & 7-Layer Tea",
        activities: [
          "Morning arrival & eco-resort check-in",
          "Scenic drive through Finlay & Ispahani tea estates",
          "Visit serene Madhabpur Lake & Manipuri artisan village",
          "Evening tasting at Nilkantha Seven-Layer Tea Cabin",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Srimangal Eco-Resort",
      },
      {
        day: 2,
        title: "Lawachara Rainforest & Baikka Beel Sanctuary",
        activities: [
          "Early morning guided trail in Lawachara National Park",
          "Birdwatching tower visit at Baikka Beel wetland",
          "Afternoon return journey to Dhaka / Narayanganj",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Evening arrival home",
      },
    ],
    includedServices: [
      "Round-trip transport & local sightseeing vehicle",
      "1 Night eco-resort stay",
      "Guided Lawachara & Baikka Beel excursions",
    ],
    excludedServices: [
      "Park entry tickets & camera fees",
      "Personal snacks & Manipuri handloom purchases",
    ],
    availableDates: [
      "Every Weekend (Sample)",
      "December 26–27, 2026 (Sample)",
      "January 09–10, 2027 (Sample)",
    ],
    importantInstructions: [
      "Maintain quiet during early morning Lawachara wildlife walks.",
    ],
    cancellationPolicy:
      "Inquiry-based booking; resort cancellation rules shared before confirmation.",
    faqs: [
      {
        question: "Is Srimangal good for elderly parents and young children?",
        answer:
          "Yes, distances between attractions are short and trails are gentle, making it ideal for multi-generation families.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-rangamati-3d2n",
    title: "3 Days / 2 Nights Rangamati Tour",
    slug: "rangamati-tour-3d2n",
    destinationId: "dest-rangamati",
    destinationSlug: "rangamati",
    destinationName: "Rangamati",
    shortDescription:
      "Sail across emerald Kaptai Lake to Shuvolong Waterfall, walk the Hanging Bridge, and explore Chakma crafts.",
    description:
      "Unwind beside Kaptai Lake with unhurried boat excursions, hill-top pagodas, waterfall visits, and lakeside stays tailored for families and couples.",
    coverImage: imageConfig.bangladeshDestinations.rangamati,
    coverAlt: "Kaptai Lake islands in Rangamati",
    gallery: [
      imageConfig.bangladeshDestinations.rangamati,
      imageConfig.bangladeshDestinations.sajekValley,
      imageConfig.bangladeshDestinations.khagrachari,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 6900,
    childPricePerPerson: 4900,
    minTravelers: 2,
    maxTravelers: 30,
    category: "Family Tours",
    sampleRating: 4.7,
    sampleReviewCount: 27,
    hotelInfo:
      "2 Nights lakeside resort or standard hotel accommodation in Rangamati.",
    transportationDetails:
      "Dhaka – Rangamati AC/Non-AC coach + reserved covered tourist boat for Kaptai Lake.",
    itinerary: [
      {
        day: 1,
        title: "Arrival, Hanging Bridge & Polwel Park",
        activities: [
          "Morning arrival in Rangamati & hotel check-in",
          "Afternoon walk on Rangamati Hanging Bridge",
          "Sunset lakeside relaxation at Polwel Park",
        ],
        meals: "Breakfast, Dinner",
        overnight: "Rangamati Lakeside Hotel",
      },
      {
        day: 2,
        title: "Full-Day Kaptai Lake & Shuvolong Cruise",
        activities: [
          "Morning cruise across Kaptai Lake past forested islands",
          "Visit Shuvolong Waterfall & tribal island cafes",
          "Explore Rajbana Vihara & Chakma Rajbari",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Rangamati Lakeside Hotel",
      },
      {
        day: 3,
        title: "Kaptai Dam Viewpoint & Return",
        activities: [
          "Morning visit to local textile markets",
          "Scenic drive along Kaptai–Rangamati road",
          "Evening departure to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Round-trip bus arrangement & lakeside hotel",
      "Full-day reserved Kaptai Lake boat",
      "Tour coordination & standard meals",
    ],
    excludedServices: [
      "Monument entry tickets & personal shopping",
    ],
    availableDates: [
      "December 20–22, 2026 (Sample)",
      "January 15–17, 2027 (Sample)",
    ],
    importantInstructions: [
      "Life jackets are provided and recommended during Kaptai Lake boat rides.",
    ],
    cancellationPolicy:
      "Inquiry-based booking; exact confirmation rules provided by consultant.",
    faqs: [
      {
        question: "Can Rangamati and Bandarban be combined?",
        answer:
          "Yes, our team can design a custom 4-day hill-district itinerary upon request.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-kuakata-2d1n",
    title: "2 Days / 1 Night Kuakata Tour",
    slug: "kuakata-tour-2d1n",
    destinationId: "dest-kuakata",
    destinationSlug: "kuakata",
    destinationName: "Kuakata",
    shortDescription:
      "Witness both sunrise at Gangamati and sunset at Lebur Char along Kuakata's serene southern coastline.",
    description:
      "An effortless weekend coastal retreat via Padma Bridge featuring sunrise and sunset viewpoints, Fatra's Char boat trip, and peaceful beach walks.",
    coverImage: imageConfig.bangladeshDestinations.kuakata,
    coverAlt: "Kuakata tranquil beach waves at sunrise",
    gallery: [
      imageConfig.bangladeshDestinations.kuakata,
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.nijhumDwip,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 5100,
    childPricePerPerson: 3700,
    minTravelers: 2,
    maxTravelers: 35,
    category: "Couple Tours",
    sampleRating: 4.7,
    sampleReviewCount: 25,
    hotelInfo:
      "1 Night comfortable sea-facing hotel or cottage near Kuakata Zero Point.",
    transportationDetails:
      "Dhaka – Kuakata AC/Non-AC bus via Padma Bridge + local tourist van / boat transfers.",
    itinerary: [
      {
        day: 1,
        title: "Arrival, Fatra's Char & Lebur Char Sunset",
        activities: [
          "Morning arrival in Kuakata via Padma Bridge route",
          "Boat excursion to Fatra's Char mangrove forest",
          "Sunset viewing at Lebur Char & Jhau Forest",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Kuakata Beach Hotel",
      },
      {
        day: 2,
        title: "Gangamati Sunrise, Rakhine Heritage & Return",
        activities: [
          "Early morning trip to Gangamati beach for sunrise",
          "Visit Misripara Buddhist Temple & Rakhine Market",
          "Afternoon departure back to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Evening arrival home",
      },
    ],
    includedServices: [
      "Round-trip bus arrangement & 1 Night stay",
      "Fatra's Char boat & Gangamati sunrise transfer",
      "Standard meals during tour",
    ],
    excludedServices: [
      "Beach bike rentals & personal purchases",
    ],
    availableDates: [
      "Every Friday–Saturday Weekend (Sample)",
      "December 25–26, 2026 (Sample)",
    ],
    importantInstructions: [
      "Bring light windbreakers for early morning sunrise beach walks.",
    ],
    cancellationPolicy:
      "Inquiry-based booking; details shared prior to confirmation.",
    faqs: [
      {
        question: "Can couples book a private room package?",
        answer:
          "Yes, private couple rooms are available upon request during inquiry.",
      },
    ],
    isFeatured: true,
    isActive: true,
  },
  {
    id: "pkg-saint-martins-3d2n",
    title: "3 Days / 2 Nights Saint Martin's Island Escape",
    slug: "saint-martins-island-3d2n",
    destinationId: "dest-saint-martins",
    destinationSlug: "saint-martins-island",
    destinationName: "Saint Martin's Island",
    shortDescription:
      "Sail across the Bay of Bengal to Bangladesh's only coral island with Chera Dwip boat exploration and sea-view cottages.",
    description:
      "A seasonal island getaway featuring authorized tourist ship crossings, coconut-lined beaches, Chera Dwip tidal coral exploration, and peaceful evenings by the sea.",
    coverImage: imageConfig.bangladeshDestinations.saintMartin,
    coverAlt: "Clear blue waters at Saint Martin's Island",
    gallery: [
      imageConfig.bangladeshDestinations.saintMartin,
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.nijhumDwip,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 9800,
    childPricePerPerson: 7200,
    minTravelers: 2,
    maxTravelers: 30,
    category: "Beach Tours",
    sampleRating: 4.9,
    sampleReviewCount: 47,
    hotelInfo:
      "2 Nights eco-resort stay along West Beach, Saint Martin's Island.",
    transportationDetails:
      "Dhaka – Cox's Bazar/Teknaf coach + authorized tourist ship crossing + island boat to Chera Dwip.",
    itinerary: [
      {
        day: 1,
        title: "Ship Crossing & West Beach Sunset",
        activities: [
          "Morning embarkation on tourist ship to Saint Martin's",
          "Check into beach cottage & relax along West Beach",
          "Fresh island seafood dinner under stars",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Saint Martin's Island Resort",
      },
      {
        day: 2,
        title: "Chera Dwip Exploration & Island Cycling",
        activities: [
          "Morning boat/walk to Chera Dwip coral islet",
          "Snorkeling/tide-pool sightseeing (tide permitting)",
          "Sunset cycling along quiet coconut-lined trails",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Saint Martin's Island Resort",
      },
      {
        day: 3,
        title: "Morning Shore Walk & Return Cruise",
        activities: [
          "Early morning sunrise walk at East Beach",
          "Afternoon return tourist ship & onward coach to Dhaka",
        ],
        meals: "Breakfast",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Coach & authorized tourist ship ticket coordination",
      "2 Nights island resort accommodation",
      "Chera Dwip local boat transfer",
    ],
    excludedServices: [
      "Snorkeling gear rental & personal snacks",
      "Seasonal environmental/entry permit fees if updated",
    ],
    availableDates: [
      "December 18–20, 2026 (Sample)",
      "January 08–10, 2027 (Sample)",
      "February 05–07, 2027 (Sample)",
    ],
    importantInstructions: [
      "Subject strictly to seasonal maritime & environmental authority approvals.",
    ],
    cancellationPolicy:
      "If maritime weather cancels ship crossings, rescheduling or refunds follow ship operator rules.",
    faqs: [
      {
        question: "Is Saint Martin's open year-round?",
        answer:
          "No, tourist ship operations are seasonal (primarily November to February/March) based on weather and government conservation policies.",
      },
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "pkg-tanguar-haor-2d1n",
    title: "2 Days / 1 Night Tanguar Haor Houseboat Tour",
    slug: "tanguar-haor-houseboat-2d1n",
    destinationId: "dest-tanguar-haor",
    destinationSlug: "tanguar-haor",
    destinationName: "Tanguar Haor",
    shortDescription:
      "Overnight wooden houseboat cruise across Sunamganj's vast wetland, Watchtower, Niladri Lake, and Shimul Bagan.",
    description:
      "Float across mirror-like haor waters framed by the Meghalaya mountains aboard a comfortable tourist houseboat with freshly cooked local meals and stops at Niladri Lake and Jadukata River.",
    coverImage: imageConfig.bangladeshDestinations.tanguarHaor,
    coverAlt: "Tanguar Haor wetlands and mountain backdrop",
    gallery: [
      imageConfig.bangladeshDestinations.tanguarHaor,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.jaflong,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 6400,
    childPricePerPerson: 4800,
    minTravelers: 4,
    maxTravelers: 24,
    category: "Nature & Wildlife",
    sampleRating: 4.9,
    sampleReviewCount: 31,
    hotelInfo:
      "1 Night private/shared cabin onboard a modern Sunamganj wooden tourist houseboat.",
    transportationDetails:
      "Dhaka – Sunamganj coach + local transfer to Tahirpur + 2-day full houseboat cruise.",
    itinerary: [
      {
        day: 1,
        title: "Tahirpur Boarding, Watchtower & Niladri Lake",
        activities: [
          "Morning arrival in Sunamganj & boarding at Tahirpur Ghat",
          "Cruise through Tanguar Haor to Watchtower & hijal forest",
          "Evening anchor beside blue-water Niladri Lake (Tekerghat)",
        ],
        meals: "Breakfast, Lunch, Evening Tea, Dinner",
        overnight: "Onboard Houseboat Cabin",
      },
      {
        day: 2,
        title: "Shimul Bagan, Jadukata River & Return",
        activities: [
          "Morning exploration of Barikka Tila & Jadukata River",
          "Walk through Shimul Bagan before afternoon return to Sunamganj",
          "Overnight coach back to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Round-trip bus & 2-day houseboat cabin",
      "Fresh haor fish & local meals onboard",
      "Local bike/transfer coordination at Tekerghat",
    ],
    excludedServices: [
      "Personal life-vest deposits or extra snacks",
    ],
    availableDates: [
      "July – October Monsoon Cruises (Sample)",
      "December 19–20, 2026 Birdwatching Edition (Sample)",
    ],
    importantInstructions: [
      "Keep electronics in waterproof pouches during rain or boat transfers.",
    ],
    cancellationPolicy:
      "Houseboat charter terms apply; explained clearly before confirmation.",
    faqs: [
      {
        question: "Do houseboats have charging points and washrooms?",
        answer:
          "Yes, tourist houseboats include generator/solar charging hours and clean shared or attached washrooms.",
      },
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "pkg-nafakhum-3d2n",
    title: "3 Days / 2 Nights Nafakhum Waterfall Trek",
    slug: "nafakhum-waterfall-trek-3d2n",
    destinationId: "dest-nafakhum",
    destinationSlug: "nafakhum-waterfall",
    destinationName: "Nafakhum Waterfall",
    shortDescription:
      "Thrilling Sangu River boat expedition through Tindu boulders and guided riverside trek to mighty Nafakhum Falls.",
    description:
      "Built for active adventure seekers, this guided trek takes you deep into Bandarban's Thanchi valley by engine boat along the Sangu River to Remakri and onward on foot to Nafakhum Waterfall.",
    coverImage: imageConfig.bangladeshDestinations.nafakhum,
    coverAlt: "Powerful forest waterfall in Bandarban",
    gallery: [
      imageConfig.bangladeshDestinations.nafakhum,
      imageConfig.bangladeshDestinations.bandarban,
      imageConfig.bangladeshDestinations.khagrachari,
    ],
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    pricePerPerson: 7900,
    childPricePerPerson: 6500,
    minTravelers: 4,
    maxTravelers: 16,
    category: "Adventure Tours",
    sampleRating: 4.8,
    sampleReviewCount: 22,
    hotelInfo:
      "2 Nights traditional wooden community cottages in Remakri and Thanchi.",
    transportationDetails:
      "Dhaka – Bandarban/Thanchi road transfer + Sangu River engine boat + guided trekking.",
    itinerary: [
      {
        day: 1,
        title: "Thanchi Arrival & Sangu Boat to Remakri",
        activities: [
          "Check-in at Thanchi administrative desk",
          "Dramatic Sangu River boat cruise past Boro Pathor & Tindu",
          "Evening arrival at Remakri Bazaar cottage",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Remakri Cottage",
      },
      {
        day: 2,
        title: "Trek to Nafakhum Waterfall",
        activities: [
          "Early morning 2.5-hour riverside trek to Nafakhum",
          "Spend time photographing & relaxing near the cascade",
          "Afternoon trek back to Remakri",
        ],
        meals: "Breakfast, Trail Snacks, Dinner",
        overnight: "Remakri Cottage",
      },
      {
        day: 3,
        title: "Return Boat to Thanchi & Departure",
        activities: [
          "Morning Sangu cruise back to Thanchi",
          "Transfer to Bandarban and evening bus to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return journey",
      },
    ],
    includedServices: [
      "Road & Sangu River boat transportation",
      "Mandatory registered local trek guide",
      "Community cottage stays & meals",
    ],
    excludedServices: [
      "Personal trekking gear, waterproof bags & snacks",
    ],
    availableDates: [
      "November – January Dry Trek Season (Sample)",
      "December 24–26, 2026 (Sample)",
    ],
    importantInstructions: [
      "Good physical fitness and original NID are mandatory.",
    ],
    cancellationPolicy:
      "Subject to local administrative & river safety advisories.",
    faqs: [
      {
        question: "Is trekking experience required?",
        answer:
          "Moderate walking fitness is sufficient during October–January when trails are drier and river crossings are shallow.",
      },
    ],
    isFeatured: false,
    isActive: true,
  },
  {
    id: "pkg-paharpur-2d1n",
    title: "2 Days / 1 Night Paharpur & Northern Heritage Tour",
    slug: "paharpur-heritage-tour-2d1n",
    destinationId: "dest-paharpur",
    destinationSlug: "paharpur",
    destinationName: "Paharpur (Somapura Mahavihara)",
    shortDescription:
      "Explore UNESCO-listed Somapura Mahavihara, Paharpur Museum, and ancient Mahasthangarh ruins in northern Bengal.",
    description:
      "Step back over 1,200 years into Bengal's Pala heritage on a curated cultural circuit covering Paharpur's terracotta monastery and Bogura's historic Mahasthangarh citadel.",
    coverImage: imageConfig.bangladeshDestinations.paharpur,
    coverAlt: "Ancient brick Buddhist heritage ruins",
    gallery: [
      imageConfig.bangladeshDestinations.paharpur,
      imageConfig.bangladeshDestinations.tanguarHaor,
      imageConfig.bangladeshDestinations.sylhet,
    ],
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 4900,
    childPricePerPerson: 3600,
    minTravelers: 2,
    maxTravelers: 25,
    category: "Cultural Tours",
    sampleRating: 4.7,
    sampleReviewCount: 19,
    hotelInfo:
      "1 Night stay in a clean heritage hotel or guesthouse in Bogura / Joypurhat.",
    transportationDetails:
      "Dhaka – Bogura/Santahar AC coach or intercity train + private sightseeing car/microbus.",
    itinerary: [
      {
        day: 1,
        title: "Mahasthangarh Citadel & Behula's Basor Ghor",
        activities: [
          "Morning arrival in Bogura & hotel check-in",
          "Explore Mahasthangarh archaeological museum & citadel walls",
          "Afternoon visit to Gokul Medh (Behula's Basor Ghor)",
        ],
        meals: "Breakfast, Lunch, Dinner",
        overnight: "Bogura City Hotel",
      },
      {
        day: 2,
        title: "Somapura Mahavihara (Paharpur) & Return",
        activities: [
          "Morning drive to UNESCO Somapura Mahavihara at Paharpur",
          "Guided tour of terracotta plaques, stupa & museum",
          "Afternoon return journey to Dhaka",
        ],
        meals: "Breakfast, Lunch",
        overnight: "Return home",
      },
    ],
    includedServices: [
      "Round-trip transport & local heritage vehicle",
      "1 Night hotel accommodation",
      "Standard meals & heritage briefing",
    ],
    excludedServices: [
      "Museum & archaeological site entry tickets",
    ],
    availableDates: [
      "December 19–20, 2026 (Sample)",
      "January 16–17, 2027 (Sample)",
    ],
    importantInstructions: [
      "Wear sun hats and comfortable shoes for open-air heritage sites.",
    ],
    cancellationPolicy:
      "Inquiry-based booking; vendor terms confirmed before issuance.",
    faqs: [
      {
        question: "Is this tour suitable for school, college, or family groups?",
        answer:
          "Yes, it is particularly popular for family educational trips and cultural enthusiasts.",
      },
    ],
    isFeatured: false,
    isActive: true,
  },
];

export function getBangladeshPackageBySlug(
  slug: string
): DomesticTourPackage | undefined {
  return bangladeshPackagesData.find((p) => p.slug === slug);
}

export function getPackagesByDestinationSlug(
  destSlug: string
): DomesticTourPackage[] {
  return bangladeshPackagesData.filter(
    (p) => p.destinationSlug === destSlug && p.isActive
  );
}
