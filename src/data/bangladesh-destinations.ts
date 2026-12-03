import { imageConfig } from "@/config/images";
import type { DomesticDestination } from "@/types";

export const bangladeshDestinationsData: DomesticDestination[] = [
  {
    id: "dest-coxs-bazar",
    name: "Cox's Bazar",
    slug: "coxs-bazar",
    district: "Cox's Bazar",
    region: "Chattogram Division",
    shortDescription:
      "Home to the world's longest natural unbroken sea beach, dramatic Marine Drive cliffs, and vibrant coastal sunsets.",
    description:
      "Cox's Bazar stretches along 120 kilometers of golden sandy shoreline facing the Bay of Bengal. Beyond Laboni and Sugandha beaches, travelers enjoy the scenic Marine Drive along Himchari National Park, the coral rock formations of Inani Beach, Teknaf viewpoints, and local seafood cuisine.",
    coverImage: imageConfig.bangladeshDestinations.coxsBazar,
    coverAlt: "Golden coastline and ocean waves at Cox's Bazar beach",
    gallery: [
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.saintMartin,
      imageConfig.bangladeshDestinations.kuakata,
    ],
    attractions: [
      "Laboni & Kolatoli Beach",
      "Inani Coral Rock Beach",
      "Marine Drive Scenic Highway",
      "Himchari Waterfall & Hilltop Viewpoint",
      "Ramu Buddhist Monasteries",
      "Moheshkhali Island (Adinath Temple)",
    ],
    bestTimeToVisit: "November to March (cool, dry coastal breezes)",
    travelTips: [
      "Book Marine Drive day excursions early in the morning to avoid afternoon traffic.",
      "Carry reef-safe sunscreen, light cotton wear, and modest beachwear.",
      "Confirm tide timings before visiting Inani coral rocks.",
    ],
    estimatedBudget: "BDT 6,500 – 15,000 per person (Sample 3-day estimate)",
    recommendedDuration: "3 Days / 2 Nights",
    transportationInfo:
      "Direct domestic flights from Dhaka (DAC) to Cox's Bazar (CXB) take ~1 hour; overnight AC/Non-AC coaches from Dhaka and Narayanganj take 9–11 hours.",
    accommodationInfo:
      "Wide range of beach-view hotels, family resorts along Kolatoli and Marine Drive, and quiet boutique stays near Inani.",
    faqs: [
      {
        question: "Can Cox's Bazar be combined with Saint Martin's Island?",
        answer:
          "Yes, during the dry sailing season (typically November to March, subject to weather and local authority schedules), travelers often add 1–2 nights in Saint Martin's via Teknaf or Cox's Bazar vessels.",
      },
      {
        question: "Is Cox's Bazar suitable for family and elderly travelers?",
        answer:
          "Yes. With smooth Marine Drive road access, flight connectivity, and elevator-equipped resorts, it is one of Bangladesh's most accessible family destinations.",
      },
    ],
    mapPosition: { x: 84, y: 81 },
    isFeatured: true,
  },
  {
    id: "dest-sajek-valley",
    name: "Sajek Valley",
    slug: "sajek-valley",
    district: "Rangamati (accessed via Khagrachari)",
    region: "Chattogram Hill Tracts",
    shortDescription:
      "Known as the Queen of Hills, famous for floating morning clouds, Konglak Para ridges, and panoramic sunset decks.",
    description:
      "Perched nearly 1,800 feet above sea level in Baghaichhari Upazila, Sajek Valley offers breathtaking views of rolling green ridges draped in morning mist. Visitors stay in hilltop eco-cottages along Ruilui Para and trek up to Konglak Para to watch clouds drift beneath their feet.",
    coverImage: imageConfig.bangladeshDestinations.sajekValley,
    coverAlt: "Misty mountain ridges and clouds at Sajek Valley",
    gallery: [
      imageConfig.bangladeshDestinations.sajekValley,
      imageConfig.bangladeshDestinations.khagrachari,
      imageConfig.bangladeshDestinations.rangamati,
    ],
    attractions: [
      "Ruilui Para Cloud Viewpoints",
      "Konglak Para (Highest Peak in Sajek)",
      "Helipad Sunrise & Sunset Decks",
      "Stone Garden & Lusai Heritage Village",
      "Hazachora Waterfall (en route)",
    ],
    bestTimeToVisit: "September to February for dense morning cloud seas",
    travelTips: [
      "Carry your original National ID card for security checkpoints along the hill road.",
      "Follow official Chander Gari convoy timings from Baghaihat.",
      "Pack a light jacket even in autumn, as hilltop nights can get chilly.",
    ],
    estimatedBudget: "BDT 5,500 – 10,500 per person (Sample 3-day estimate)",
    recommendedDuration: "3 Days / 2 Nights (including overnight travel)",
    transportationInfo:
      "Overnight AC/Non-AC bus from Dhaka/Narayanganj to Khagrachari or Dighinala, followed by a 4WD Chander Gari jeep ascent in scheduled convoy.",
    accommodationInfo:
      "Wooden hilltop resorts and cloud-facing cottages along Ruilui Para (power & Wi-Fi can be limited depending on weather).",
    faqs: [
      {
        question: "How do travelers reach Sajek Valley from Khagrachari?",
        answer:
          "Travelers transfer to 4WD Chander Gari jeeps from Khagrachari town or Dighinala and ascend in scheduled morning or afternoon convoys.",
      },
      {
        question: "Which mobile networks work best in Sajek Valley?",
        answer:
          "Robi and Teletalk generally offer the most reliable coverage in Ruilui Para, while other networks may be intermittent.",
      },
    ],
    mapPosition: { x: 87, y: 55 },
    isFeatured: true,
  },
  {
    id: "dest-bandarban",
    name: "Bandarban",
    slug: "bandarban",
    district: "Bandarban",
    region: "Chattogram Hill Tracts",
    shortDescription:
      "Mist-wrapped mountain peaks, Nilgiri sky decks, Boga Lake, and indigenous hill culture in southern Bangladesh.",
    description:
      "Bandarban is Bangladesh's premier highland adventure hub, featuring dramatic viewpoints like Nilgiri and Nilachal, the serene Sangu River, Buddha Dhatu Jadi (Golden Temple), and gateways to remote trekking peaks such as Keokradong and Boga Lake.",
    coverImage: imageConfig.bangladeshDestinations.bandarban,
    coverAlt: "Lush mountain valley and river scenery in Bandarban",
    gallery: [
      imageConfig.bangladeshDestinations.bandarban,
      imageConfig.bangladeshDestinations.nafakhum,
      imageConfig.bangladeshDestinations.sajekValley,
    ],
    attractions: [
      "Nilgiri Hills & Cloud Viewpoint",
      "Nilachal Sunset Deck",
      "Boga Lake & Ruma Trails",
      "Buddha Dhatu Jadi (Golden Temple)",
      "Meghla Tourist Complex & Shailopropat",
      "Chimbuk Hill & Sangu River Cruise",
    ],
    bestTimeToVisit: "October to March for clear mountain vistas",
    travelTips: [
      "Bring sturdy walking shoes and original NID for Ruma/Thanchi checkpoints.",
      "Hire registered local Chander Gari drivers familiar with steep hill curves.",
      "Respect local indigenous communities and ask before taking portraits.",
    ],
    estimatedBudget: "BDT 4,800 – 9,500 per person (Sample 2–3 day estimate)",
    recommendedDuration: "2–3 Days",
    transportationInfo:
      "Direct overnight buses from Dhaka to Bandarban town (~8–9 hours), plus local Chander Gari / CNG transport for sightseeing.",
    accommodationInfo:
      "Hillside eco-resorts near Nilachal/Meghla and comfortable town hotels in Bandarban Sadar.",
    faqs: [
      {
        question: "Is Bandarban good for short weekend tours?",
        answer:
          "Yes! A 2 Days / 1 Night itinerary easily covers Nilachal, Meghla, Golden Temple, Shailopropat, Chimbuk, and Nilgiri.",
      },
      {
        question: "Are permits required for remote areas like Boga Lake or Nafakhum?",
        answer:
          "Yes, remote upazilas such as Ruma and Thanchi follow local administrative registration and authorized local guide rules.",
      },
    ],
    mapPosition: { x: 86, y: 71 },
    isFeatured: true,
  },
  {
    id: "dest-sylhet",
    name: "Sylhet",
    slug: "sylhet",
    district: "Sylhet",
    region: "Sylhet Division",
    shortDescription:
      "Emerald hills, crystal river streams, sacred shrines, and gateway to Jaflong, Lalakhal, and Ratargul.",
    description:
      "Surrounded by undulating tea estates and Meghalaya border hills, Sylhet blends spiritual heritage with natural wonders. Travelers explore Hazrat Shahjalal (R.) Mazar, turquoise waters at Lalakhal, Sada Pathor in Bholaganj, and serene river valleys.",
    coverImage: imageConfig.bangladeshDestinations.sylhet,
    coverAlt: "Scenic river and green hills in Sylhet region",
    gallery: [
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.jaflong,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    attractions: [
      "Sada Pathor (Bholaganj White Stone River)",
      "Lalakhal Turquoise Canal",
      "Hazrat Shahjalal (R.) & Shah Paran (R.) Shrines",
      "Malnicherra & Lakkatura Tea Gardens",
      "Keane Bridge & Ali Amjad's Clock",
    ],
    bestTimeToVisit: "June to September for waterfalls, or October to February for pleasant sightseeing",
    travelTips: [
      "Combine Sada Pathor and Ratargul in a single morning-to-afternoon loop.",
      "Carry extra dry clothes if boating or wading in clear river streams.",
      "Sample traditional Sylheti satkora dishes at local restaurants.",
    ],
    estimatedBudget: "BDT 4,200 – 8,500 per person (Sample 2-day estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "45-minute domestic flights (DAC–ZYL), scenic intercity trains (Parabat/Joyentika/Upaban), or AC highway coaches (~5–6 hours).",
    accommodationInfo:
      "City business hotels in Zindabazar/Amberkhana and luxury garden resorts on the outskirts.",
    faqs: [
      {
        question: "Can we travel to Sylhet by train?",
        answer:
          "Yes, Sylhet is well connected to Dhaka by daily intercity trains as well as flights and highway coaches.",
      },
    ],
    mapPosition: { x: 76, y: 31 },
    isFeatured: true,
  },
  {
    id: "dest-srimangal",
    name: "Srimangal",
    slug: "srimangal",
    district: "Moulvibazar",
    region: "Sylhet Division",
    shortDescription:
      "The Tea Capital of Bangladesh — misty tea estates, Lawachara rainforest, Baikka Beel birds, and seven-layer tea.",
    description:
      "Nestled in Moulvibazar, Srimangal is a serene retreat of manicured green tea slopes, rubber plantations, and biodiversity reserves. Wake up to gibbon calls in Lawachara National Park, cycle past lemon orchards, and watch migratory birds at Baikka Beel wetland.",
    coverImage: imageConfig.bangladeshDestinations.srimangal,
    coverAlt: "Terraced green tea gardens in Srimangal",
    gallery: [
      imageConfig.bangladeshDestinations.srimangal,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    attractions: [
      "Lawachara National Park",
      "Finlay & Ispahani Tea Estates",
      "Baikka Beel Wetland Sanctuary",
      "Madhabpur Lake",
      "Ham Ham Waterfall (seasonally accessible)",
      "Nilkantha Seven-Layer Tea Cabin",
    ],
    bestTimeToVisit: "October to March (ideal for birdwatching and forest walks)",
    travelTips: [
      "Enter Lawachara National Park early morning around 6:30–7:30 AM for wildlife spotting.",
      "Respect quiet zones inside tea estates and sanctuary trails.",
    ],
    estimatedBudget: "BDT 4,000 – 9,000 per person (Sample 2-day estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "Direct intercity trains and AC coaches from Dhaka take ~4–5 hours; private microbuses can reach Srimangal comfortably in one morning.",
    accommodationInfo:
      "Eco-cottages surrounded by tea gardens, boutique resorts, and clean town guesthouses.",
    faqs: [
      {
        question: "Is Srimangal family and couple friendly?",
        answer:
          "Yes, Srimangal's peaceful eco-resorts and gentle nature trails make it one of Bangladesh's top family and couple weekend retreats.",
      },
    ],
    mapPosition: { x: 74, y: 40 },
    isFeatured: true,
  },
  {
    id: "dest-saint-martins",
    name: "Saint Martin's Island",
    slug: "saint-martins-island",
    district: "Cox's Bazar",
    region: "Bay of Bengal",
    shortDescription:
      "Bangladesh's only coral island — crystal turquoise waters, coconut groves, Chera Dwip tidal islets, and starry beaches.",
    description:
      "Located in the northeastern Bay of Bengal, Saint Martin's Island (Narikel Jinjira) enchants visitors with translucent blue water, coral reefs, quiet bicycle paths, and fresh grilled seafood under star-filled skies.",
    coverImage: imageConfig.bangladeshDestinations.saintMartin,
    coverAlt: "Crystal turquoise coastal waters at Saint Martin's Island",
    gallery: [
      imageConfig.bangladeshDestinations.saintMartin,
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.nijhumDwip,
    ],
    attractions: [
      "Chera Dwip Coral Islet",
      "West Beach Sunset Promenade",
      "Uttar Para & Dakshin Para Coconut Groves",
      "Marine Life & Tide Pool Exploration",
    ],
    bestTimeToVisit: "November to February (calm sea & official ship season)",
    travelTips: [
      "Sailing schedules and visitor caps are regulated by authorities — confirm ship permits before departure.",
      "Avoid touching or collecting live corals; help keep the island plastic-free.",
    ],
    estimatedBudget: "BDT 8,000 – 14,500 per person (Sample 3-day estimate)",
    recommendedDuration: "3 Days / 2 Nights",
    transportationInfo:
      "Overnight bus or flight to Cox's Bazar / Teknaf, followed by government-approved tourist ships across the Naf River & Bay of Bengal.",
    accommodationInfo:
      "Sea-facing eco-resorts and beach cottages along West and North Beach.",
    faqs: [
      {
        question: "When are tourist ships to Saint Martin's Island open?",
        answer:
          "Tourist vessels typically operate between November and February/March, subject to sea weather and government environmental regulations.",
      },
    ],
    mapPosition: { x: 87, y: 92 },
    isFeatured: true,
  },
  {
    id: "dest-rangamati",
    name: "Rangamati",
    slug: "rangamati",
    district: "Rangamati",
    region: "Chattogram Hill Tracts",
    shortDescription:
      "The Lake City of Bangladesh — Kaptai Lake cruises, Shuvolong Waterfall, Hanging Bridge, and Chakma handicraft markets.",
    description:
      "Built around the vast emerald expanse of Kaptai Lake, Rangamati offers tranquil boat journeys past forested islands, the iconic Hanging Bridge, Shuvolong Waterfall, Rajbana Vihara, and vibrant tribal weaving markets.",
    coverImage: imageConfig.bangladeshDestinations.rangamati,
    coverAlt: "Emerald Kaptai Lake surrounded by forested hills in Rangamati",
    gallery: [
      imageConfig.bangladeshDestinations.rangamati,
      imageConfig.bangladeshDestinations.sajekValley,
      imageConfig.bangladeshDestinations.bandarban,
    ],
    attractions: [
      "Kaptai Lake Boat Cruise",
      "Rangamati Hanging Bridge (Jhulonto Bridge)",
      "Shuvolong Waterfall",
      "Rajbana Vihara Buddhist Monastery",
      "Polwel Park & Chakma Rajbari",
    ],
    bestTimeToVisit: "August to February (waterfalls full in late monsoon; crisp skies in winter)",
    travelTips: [
      "Reserve a private engine boat for a full-day Kaptai Lake & Shuvolong circuit.",
      "Visit local textile markets near Tabalchhari for handwoven Chakma fabrics.",
    ],
    estimatedBudget: "BDT 4,500 – 8,800 per person (Sample 2–3 day estimate)",
    recommendedDuration: "2–3 Days",
    transportationInfo:
      "Overnight coaches from Dhaka (~7–8 hours) or a 2-hour scenic drive from Chattogram city.",
    accommodationInfo:
      "Lakeside resorts, Parjatan Motel, and comfortable hill-view hotels.",
    faqs: [
      {
        question: "Is Kaptai Lake boat cruising safe for children and seniors?",
        answer:
          "Yes, covered tourist boats equipped with life jackets operate calm daily cruises across Kaptai Lake.",
      },
    ],
    mapPosition: { x: 83, y: 63 },
    isFeatured: false,
  },
  {
    id: "dest-khagrachari",
    name: "Khagrachari",
    slug: "khagrachari",
    district: "Khagrachari",
    region: "Chattogram Hill Tracts",
    shortDescription:
      "Mysterious Alutila Cave, Risang Waterfall cascades, Taraichhari hills, and the gateway to Sajek Valley.",
    description:
      "Often paired with Sajek Valley, Khagrachari boasts fascinating attractions of its own — from walking through the torch-lit Alutila natural cave and sliding down smooth Risang Waterfall rocks to exploring Tareng hilltop views and suspension bridges.",
    coverImage: imageConfig.bangladeshDestinations.khagrachari,
    coverAlt: "Misty green forest hills in Khagrachari",
    gallery: [
      imageConfig.bangladeshDestinations.khagrachari,
      imageConfig.bangladeshDestinations.sajekValley,
      imageConfig.bangladeshDestinations.rangamati,
    ],
    attractions: [
      "Alutila Mysterious Cave & Viewpoint",
      "Risang Waterfall",
      "Horticulture Park & Hanging Bridge",
      "Richhang & Tareng Sunset Ridges",
    ],
    bestTimeToVisit: "September to March",
    travelTips: [
      "Wear grip-sole sandals or water shoes for Alutila Cave and Risang Waterfall.",
      "Carry a small flashlight or purchase a traditional bamboo torch at Alutila gate.",
    ],
    estimatedBudget: "BDT 4,200 – 7,800 per person (Sample 2-day estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "Direct overnight buses from Dhaka (~7 hours) with local Chander Gari and CNG sightseeing.",
    accommodationInfo:
      "Hillside resorts, Zila Parishad rest houses, and town hotels.",
    faqs: [
      {
        question: "Can Khagrachari sights be covered on the return from Sajek?",
        answer:
          "Yes, most Sajek Valley itineraries include Alutila Cave, Risang Waterfall, and Horticulture Park on the final day before returning to Dhaka.",
      },
    ],
    mapPosition: { x: 81, y: 56 },
    isFeatured: false,
  },
  {
    id: "dest-kuakata",
    name: "Kuakata",
    slug: "kuakata",
    district: "Patuakhali",
    region: "Barishal Division",
    shortDescription:
      "The Daughter of the Sea — one of the rare beaches where both sunrise and sunset unfold over the Bay of Bengal.",
    description:
      "Located in southern Patuakhali, Kuakata offers an uncrowded 18-kilometer sandy coastline lined with mangrove forests, Rakhine heritage villages, Gangamati sunrise point, Fatra's Char eco-forest, and peaceful evening shores.",
    coverImage: imageConfig.bangladeshDestinations.kuakata,
    coverAlt: "Sunrise horizon over calm waves at Kuakata beach",
    gallery: [
      imageConfig.bangladeshDestinations.kuakata,
      imageConfig.bangladeshDestinations.coxsBazar,
      imageConfig.bangladeshDestinations.nijhumDwip,
    ],
    attractions: [
      "Gangamati Reserved Forest (Sunrise Point)",
      "Lebur Char & Jhau Forest (Sunset Point)",
      "Fatra's Char Mangrove Boat Trip",
      "Misripara Buddhist Temple & Rakhine Market",
      "Shutki Palli & Zero Point",
    ],
    bestTimeToVisit: "November to March",
    travelTips: [
      "Wake up by 5:15 AM and take a beach bike or local van to Gangamati for the unobstructed sunrise.",
      "Since Padma Bridge opened, road travel from Dhaka takes roughly 6–7 hours.",
    ],
    estimatedBudget: "BDT 4,500 – 8,500 per person (Sample 2-day estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "Comfortable AC/Non-AC buses from Dhaka via Padma Bridge (~6–7 hours) or overnight river launch to Patuakhali/Barishal + road transfer.",
    accommodationInfo:
      "Modern beach resorts, Parjatan cottages, and family hotels along the seafront.",
    faqs: [
      {
        question: "How long does it take to reach Kuakata from Dhaka via Padma Bridge?",
        answer:
          "Highway travel via Padma Bridge typically takes around 6 to 7 hours depending on traffic.",
      },
    ],
    mapPosition: { x: 48, y: 86 },
    isFeatured: false,
  },
  {
    id: "dest-sundarbans",
    name: "Sundarbans",
    slug: "sundarbans",
    district: "Khulna & Bagerhat",
    region: "Khulna Division",
    shortDescription:
      "UNESCO World Heritage Site — the world's largest mangrove forest, tidal creeks, spotted deer, and quiet cruiser safaris.",
    description:
      "Spanning an intricate maze of tidal rivers and mangrove islands, the Sundarbans is a sanctuary of extraordinary biodiversity. Multi-day tourist cruisers depart from Khulna or Mongla to visit Karamjal, Harbaria, Kotka, Kochikhali, and Dublar Char.",
    coverImage: imageConfig.bangladeshDestinations.sundarbans,
    coverAlt: "Dense green mangrove forest waterways in the Sundarbans",
    gallery: [
      imageConfig.bangladeshDestinations.sundarbans,
      imageConfig.bangladeshDestinations.ratargul,
      imageConfig.bangladeshDestinations.kuakata,
    ],
    attractions: [
      "Kotka Wildlife Sanctuary & Watchtower",
      "Jamtola Sea Beach & Mangrove Trail",
      "Harbaria Eco-Tourism Center",
      "Karamjal Crocodile & Deer Breeding Center",
      "Kochikhali & Dublar Char",
    ],
    bestTimeToVisit: "November to March (calm rivers & pleasant deck weather)",
    travelTips: [
      "Book only Forest Department-permitted tourist cruisers with armed forest guards.",
      "Carry binoculars, insect repellent, and muted earth-toned clothing.",
      "Follow silence guidelines inside narrow creeks to spot deer, kingfishers, and otters.",
    ],
    estimatedBudget: "BDT 9,500 – 18,000 per person (Sample 3-day cruiser estimate)",
    recommendedDuration: "3 Days / 2 Nights",
    transportationInfo:
      "Train or AC bus from Dhaka to Khulna (~4–5 hours via Padma Bridge), boarding dedicated tourist vessels at Jailkhana Ghat or Mongla.",
    accommodationInfo:
      "Private cabin berths aboard multi-deck tourist vessels with onboard dining.",
    faqs: [
      {
        question: "Do Sundarbans cruises require Forest Department permits?",
        answer:
          "Yes. Every visitor requires official Forest Department entry permits and licensed vessel escort arranged prior to boarding.",
      },
    ],
    mapPosition: { x: 31, y: 81 },
    isFeatured: true,
  },
  {
    id: "dest-jaflong",
    name: "Jaflong",
    slug: "jaflong",
    district: "Sylhet (Gowainghat)",
    region: "Sylhet Division",
    shortDescription:
      "Border river scenery beneath the Khasi Hills, Dauki suspension bridge views, crystal stone beds, and Khasia Punji.",
    description:
      "Situated along the Piyain River at the foot of India's Meghalaya plateau, Jaflong captivates travelers with misty mountain backdrops, colorful river stones, boat rides to Zero Point, and walks through Sangram Punji betel-leaf villages.",
    coverImage: imageConfig.bangladeshDestinations.jaflong,
    coverAlt: "Mountain river cascades and stone banks near Jaflong",
    gallery: [
      imageConfig.bangladeshDestinations.jaflong,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    attractions: [
      "Jaflong Zero Point & Dauki Bridge View",
      "Mayabi Waterfall (Sangram Punji)",
      "Piyain River Boat Crossing",
      "Khasia Tribal Village & Tea Estate Views",
    ],
    bestTimeToVisit: "June to February",
    travelTips: [
      "Wear water-friendly sandals for walking across wet river pebbles.",
      "Best visited early in the morning before midday excursion crowds arrive.",
    ],
    estimatedBudget: "BDT 3,800 – 7,500 per person (Sample Sylhet-Jaflong estimate)",
    recommendedDuration: "1–2 Days (typically paired with Sylhet)",
    transportationInfo:
      "1.5 to 2 hours scenic drive northeast from Sylhet city by private car, microbus, or CNG.",
    accommodationInfo:
      "Most travelers stay in Sylhet city hotels or eco-resorts near Jaintiapur.",
    faqs: [
      {
        question: "Can Jaflong be visited as a day trip from Sylhet?",
        answer:
          "Yes, Jaflong is about 60 km from Sylhet city and easily visited on a half-day or full-day excursion.",
      },
    ],
    mapPosition: { x: 78, y: 24 },
    isFeatured: false,
  },
  {
    id: "dest-tanguar-haor",
    name: "Tanguar Haor",
    slug: "tanguar-haor",
    district: "Sunamganj",
    region: "Sylhet Division",
    shortDescription:
      "Vast freshwater wetland basin framed by Meghalaya hills — houseboat stays, Watchtower views, and Niladri Lake.",
    description:
      "Tanguar Haor transforms into an inland emerald sea during monsoon and post-monsoon months, reflecting the towering Khasi-Jaintia hills on the horizon. Travelers cruise aboard wooden houseboats, climb the Watchtower amidst flooded hijal trees, and visit blue-water Niladri Lake (Shahid Siraj Lake).",
    coverImage: imageConfig.bangladeshDestinations.tanguarHaor,
    coverAlt: "Houseboat reflections and misty mountains at Tanguar Haor",
    gallery: [
      imageConfig.bangladeshDestinations.tanguarHaor,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.ratargul,
    ],
    attractions: [
      "Tanguar Haor Watchtower & Hijal Forest",
      "Niladri Lake (Shahid Siraj Lake) Tekerghat",
      "Shimul Bagan (Red Silk-Cotton Garden)",
      "Jadukata River & Barikka Tila",
    ],
    bestTimeToVisit: "July to October for houseboat cruising; December to February for migratory birds",
    travelTips: [
      "Bring a power bank, motion-sickness tablets if needed, and modest quick-dry clothing.",
      "Choose licensed eco-friendly houseboats with proper waste management.",
    ],
    estimatedBudget: "BDT 5,500 – 11,000 per person (Sample 2-day houseboat estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "Overnight AC/Non-AC bus from Dhaka to Sunamganj (~6–7 hours), followed by road transfer to Tahirpur Ghat to board houseboats.",
    accommodationInfo:
      "Overnight stays aboard modern semi-luxury or standard wooden haor houseboats.",
    faqs: [
      {
        question: "Do Tanguar Haor houseboats have private cabins and washrooms?",
        answer:
          "Yes, modern tourist houseboats in Sunamganj offer private/shared cabins, attached washrooms, dining decks, and life jackets.",
      },
    ],
    mapPosition: { x: 64, y: 23 },
    isFeatured: true,
  },
  {
    id: "dest-ratargul",
    name: "Ratargul Swamp Forest",
    slug: "ratargul-swamp-forest",
    district: "Sylhet (Gowainghat)",
    region: "Sylhet Division",
    shortDescription:
      "Bangladesh's iconic freshwater swamp forest — glide silently in wooden rowboats beneath submerged canopy trees.",
    description:
      "Located along the Gowain River near Sylhet, Ratargul is one of the world's rare freshwater swamp forests. During monsoon, water rises 15–20 feet among Koroch and Hijal trees, creating a tranquil green tunnel navigated solely by quiet non-motorized wooden boats.",
    coverImage: imageConfig.bangladeshDestinations.ratargul,
    coverAlt: "Submerged green forest canopy at Ratargul Swamp Forest",
    gallery: [
      imageConfig.bangladeshDestinations.ratargul,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.jaflong,
    ],
    attractions: [
      "Submerged Koroch & Hijal Forest Canals",
      "Ratargul Forest Watchtower",
      "Gowain River Wooden Boat Trail",
    ],
    bestTimeToVisit: "July to October (highest water levels inside the swamp)",
    travelTips: [
      "Morning boat rides (8:00–10:30 AM) offer the coolest light and calmest water.",
      "No plastic litter or loud music is allowed inside the protected forest.",
    ],
    estimatedBudget: "BDT 3,800 – 7,000 per person (paired with Sylhet)",
    recommendedDuration: "Half-Day (paired with 2-Day Sylhet tour)",
    transportationInfo:
      "Roughly 1 hour by car or CNG from Sylhet city to Motorghat / Chourangi Ghat, then a quiet wooden rowboat.",
    accommodationInfo:
      "Stay in Sylhet city hotels or nearby garden resorts.",
    faqs: [
      {
        question: "Is there water in Ratargul during winter?",
        answer:
          "Water levels recede significantly between December and March, allowing forest walking trails, while monsoon (July–October) offers full boat cruising.",
      },
    ],
    mapPosition: { x: 72, y: 27 },
    isFeatured: false,
  },
  {
    id: "dest-nafakhum",
    name: "Nafakhum Waterfall",
    slug: "nafakhum-waterfall",
    district: "Bandarban (Thanchi)",
    region: "Chattogram Hill Tracts",
    shortDescription:
      "Spectacular cascading waterfall on the Sangu River — reached via scenic river boats and thrilling Remakri trekking trails.",
    description:
      "Known as one of Bangladesh's largest waterfalls by volume, Nafakhum sits deep inside Thanchi Upazila along the Sangu River. Reaching it is an unforgettable adventure combining a dramatic boat ride past Boro Pathor boulders and a riverside trek from Remakri Bazaar.",
    coverImage: imageConfig.bangladeshDestinations.nafakhum,
    coverAlt: "Powerful cascading waterfall surrounded by lush canyon cliffs",
    gallery: [
      imageConfig.bangladeshDestinations.nafakhum,
      imageConfig.bangladeshDestinations.bandarban,
      imageConfig.bangladeshDestinations.jaflong,
    ],
    attractions: [
      "Nafakhum Waterfall Cascade",
      "Sangu River Boat Ride & Tindu Boro Pathor",
      "Remakri Falls & Marma Village",
      "Thanchi Valley Viewpoints",
    ],
    bestTimeToVisit: "October to December (safe water currents & clear trails)",
    travelTips: [
      "Trekking fitness and sturdy non-slip trekking sandals are essential.",
      "Original NID and registered local guides are mandatory at Thanchi checkpoint.",
    ],
    estimatedBudget: "BDT 6,500 – 10,500 per person (Sample 3-day trek estimate)",
    recommendedDuration: "3 Days / 2 Nights",
    transportationInfo:
      "Overnight bus to Bandarban or direct Chander Gari to Thanchi, followed by Sangu engine boat to Remakri and a 2.5–3 hour trek.",
    accommodationInfo:
      "Basic community wooden cottages in Remakri or Thanchi rest houses.",
    faqs: [
      {
        question: "Is Nafakhum suitable for first-time trekkers?",
        answer:
          "Travelers with moderate fitness can complete the Remakri-to-Nafakhum trail comfortably in the post-monsoon dry season (October–January) with an experienced local guide.",
      },
    ],
    mapPosition: { x: 90, y: 76 },
    isFeatured: false,
  },
  {
    id: "dest-nijhum-dwip",
    name: "Nijhum Dwip",
    slug: "nijhum-dwip",
    district: "Noakhali (Hatiya)",
    region: "Chattogram Division",
    shortDescription:
      "Remote island sanctuary at the Meghna estuary — mangrove deer herds, quiet mudflats, and starry coastal camping.",
    description:
      "Tucked at the southern edge of Hatiya in the Meghna delta, Nijhum Dwip ('Silent Island') is a serene haven of keora mangrove forests, roaming Chitra (spotted) deer, migratory shorebirds, and untouched sandy shores.",
    coverImage: imageConfig.bangladeshDestinations.nijhumDwip,
    coverAlt: "Tranquil coastal island shores at Nijhum Dwip",
    gallery: [
      imageConfig.bangladeshDestinations.nijhumDwip,
      imageConfig.bangladeshDestinations.sundarbans,
      imageConfig.bangladeshDestinations.kuakata,
    ],
    attractions: [
      "Chauddhuri Khal Deer Sanctuary Trail",
      "Namabazar Sea Beach",
      "Komolar Dwip & Mangrove Creeks",
      "Sunrise Mudflat Birdwatching",
    ],
    bestTimeToVisit: "November to February (calm river crossings & peak bird season)",
    travelTips: [
      "Bring flashlights, power banks, and layered clothing as island electricity is limited.",
      "Time river crossings carefully with Hatiya trawler and launch schedules.",
    ],
    estimatedBudget: "BDT 5,000 – 9,000 per person (Sample 3-day estimate)",
    recommendedDuration: "3 Days / 2 Nights",
    transportationInfo:
      "Overnight Sadarghat river launch to Hatiya (Tamuruddin Ghat) or road to Chairman Ghat + speedboat/trawler crossing to Nijhum Dwip.",
    accommodationInfo:
      "Simple island resorts and Forest Department / local guesthouses at Namabazar.",
    faqs: [
      {
        question: "What is the best time of day to spot deer in Nijhum Dwip?",
        answer:
          "Early morning around dawn and late afternoon near Chauddhuri Khal offer the best chances to see spotted deer calmly grazing.",
      },
    ],
    mapPosition: { x: 67, y: 82 },
    isFeatured: false,
  },
  {
    id: "dest-paharpur",
    name: "Paharpur (Somapura Mahavihara)",
    slug: "paharpur",
    district: "Naogaon",
    region: "Rajshahi Division",
    shortDescription:
      "UNESCO World Heritage archaeological site — ancient 8th-century Pala dynasty terracotta monastery and museum.",
    description:
      "Somapura Mahavihara at Paharpur is one of South Asia's most celebrated archaeological monuments. Built during the 8th-century Pala Empire under King Dharmapala, its massive cruciform terracotta stupa, 177 monastic cells, and onsite museum offer an extraordinary journey into ancient Bengal history.",
    coverImage: imageConfig.bangladeshDestinations.paharpur,
    coverAlt: "Ancient brick heritage architecture representing Paharpur monastery",
    gallery: [
      imageConfig.bangladeshDestinations.paharpur,
      imageConfig.bangladeshDestinations.sylhet,
      imageConfig.bangladeshDestinations.tanguarHaor,
    ],
    attractions: [
      "Somapura Mahavihara Central Stupa",
      "177 Monastic Courtyard Cells",
      "Paharpur Archaeological Museum",
      "Satyapir Bhita & Nearby Mahasthangarh (Bogura)",
    ],
    bestTimeToVisit: "November to February (cool northern winter days)",
    travelTips: [
      "Pair Paharpur with Mahasthangarh in Bogura or Kusumba Mosque for a rich northern heritage weekend.",
      "Visit the onsite archaeological museum before walking the ruins for historical context.",
    ],
    estimatedBudget: "BDT 4,000 – 7,500 per person (Sample 2-day heritage estimate)",
    recommendedDuration: "2 Days / 1 Night",
    transportationInfo:
      "Intercity train from Dhaka to Santahar / Jamalganj (~5–6 hours) or highway coach via Bogura/Joypurhat, followed by a short local transfer.",
    accommodationInfo:
      "Parjatan guesthouse near Paharpur or comfortable city hotels in Bogura / Joypurhat.",
    faqs: [
      {
        question: "Can Paharpur be visited alongside Mahasthangarh?",
        answer:
          "Yes, Bogura's Mahasthangarh and Behula's Lakshindar Basor Ghor are roughly 1.5 hours away, making a combined 2-day heritage tour ideal.",
      },
    ],
    mapPosition: { x: 25, y: 31 },
    isFeatured: false,
  },
];

export function getBangladeshDestinationBySlug(
  slug: string
): DomesticDestination | undefined {
  return bangladeshDestinationsData.find((d) => d.slug === slug);
}
