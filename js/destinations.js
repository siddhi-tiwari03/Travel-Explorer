const destinations = [
  {
    id: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    category: "Heritage",
    tagline: "Forts, palaces and bazaars in the Pink City",
    description: "Jaipur, the capital of Rajasthan, was founded in 1727 by Maharaja Sawai Jai Singh II and is known as the Pink City for the terracotta-pink walls of its old quarter. Visitors come for the honeycomb facade of the Hawa Mahal, the hilltop Amber Fort, the City Palace and the Jantar Mantar observatory, a UNESCO World Heritage Site. Its busy bazaars sell block-printed textiles, jewellery and handicrafts, and the city forms part of India's Golden Triangle with Delhi and Agra.",
    bestTime: "October to March",
    images: [
      { src: "images/jaipur/1.jpg", alt: "Jal Mahal palace standing in the lake at dusk, with the hills behind reflected in the water" },
      { src: "images/jaipur/2.jpg", alt: "Old fort walls winding along a hilltop above the city of Jaipur at sunset" },
      { src: "images/jaipur/3.jpg", alt: "Blue and white hand-painted hall with arched doorways and a patterned ceiling" },
      { src: "images/jaipur/4.jpg", alt: "Two visitors standing on a stone watchtower of a hill fort, with fort walls running along the ridge" },
      { src: "images/jaipur/5.jpg", alt: "Hawa Mahal lit up at dusk under a red sky, with a hilltop fort and a lake palace in the distance" },
      { src: "images/jaipur/6.jpg", alt: "Fort walls running along a ridge above the spread of Jaipur at dusk" },
      { src: "images/jaipur/7.jpg", alt: "Jal Mahal palace on the lake at sunset, with a bird flying overhead" },
      { src: "images/jaipur/8.jpg", alt: "Amber Fort on its hilltop, framed by a scalloped stone arch, with gardens and a walkway below" }
    ],
    youtubeId: "rm_j6O8y148",
    video: "",
    mapEmbed: ""
  },
  {
    id: "goa",
    name: "Goa",
    region: "Goa",
    category: "Beach",
    tagline: "Beaches, churches and Portuguese heritage on the Arabian Sea",
    description: "Goa is India's smallest state by area, stretching along the Arabian Sea on the country's west coast. It was a Portuguese territory until 1961, and that history shows in its whitewashed churches, the Fontainhas quarter of Panaji and its cuisine. The Churches and Convents of Goa, including the Basilica of Bom Jesus, are a UNESCO World Heritage Site. Beaches range from lively Baga and Calangute in the north to quieter Palolem in the south, and inland lie spice farms and the Dudhsagar Falls.",
    bestTime: "November to February",
    images: [
      { src: "images/goa/1.jpg", alt: "Palm-lined beach and rocky headland seen from a hillside garden above the sea" },
      { src: "images/goa/2.jpg", alt: "Carved wooden doorway framing coconut palms and the sea" },
      { src: "images/goa/3.jpg", alt: "Street of brightly painted houses with tiled roofs in an old Goan neighbourhood" },
      { src: "images/goa/4.jpg", alt: "Old laterite and whitewashed chapel in Old Goa, with a large white church behind" },
      { src: "images/goa/5.jpg", alt: "Yellow church at the end of a wet cobbled lane in the monsoon rain" },
      { src: "images/goa/6.jpg", alt: "Stone steps leading down between fort walls to the sea, lined with palm trees" },
      { src: "images/goa/7.jpg", alt: "Rocky beach below a green hillside at sunset, with waves washing over the rocks" },
      { src: "images/goa/8.jpg", alt: "Market stalls under a woven shade selling jewellery, brass ware and colourful textiles" }
    ],
    youtubeId: "BoFGjD9Bv-k",
    video: "",
    mapEmbed: ""
  },
  {
    id: "manali",
    name: "Manali",
    region: "Himachal Pradesh",
    category: "Mountains",
    tagline: "A Himalayan town of pine forests, rivers and snow",
    description: "Manali is a mountain town in the Kullu Valley of Himachal Pradesh, set along the Beas River and surrounded by pine and deodar forests. The wooden Hadimba Devi Temple, built in the 16th century, stands in a cedar grove above the town, while Old Manali has guesthouses and cafes. Nearby Solang Valley is popular for paragliding in summer and skiing in winter, and the road north leads through the Atal Tunnel towards Lahaul and on to Leh.",
    bestTime: "March to June",
    images: [
      { src: "images/manali/1.jpg", alt: "The Beas valley north of Manali, with pine forests below snow-capped Pir Panjal peaks", credit: "Biswarup Ganguly, edited by UnpetitproleX", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Beas_Valley_-_Palchan_-_Kullu_2014-05-10_2279_01.jpg" },
      { src: "images/manali/2.jpg", alt: "The wooden, pagoda-roofed Hadimba Devi Temple among tall deodar trees", credit: "Vinayaraj", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Hadimba_Devi_Temple,_Hidimba_Devi_Temple_Dhungari_Temple_Manali_and_around_vrtmrgmpksk_(40).jpg" },
      { src: "images/manali/3.jpg", alt: "A river running through a rocky valley below snowy mountains near Manali", credit: "Philip Nalangan", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Manali_India_5.jpg" },
      { src: "images/manali/4.jpg", alt: "A village in a forested valley below snow-covered peaks near Manali", credit: "Philip Nalangan", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Manali_India_4.jpg" },
      { src: "images/manali/5.jpg", alt: "Shops and hotels along Mall Road in Manali on a rainy day, with umbrellas and mountains behind", credit: "Ivishalbhutani", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Mall_Road,_Manali.jpg" },
      { src: "images/manali/6.jpg", alt: "A gurdwara's golden dome below forested slopes and snowy peaks in Manali", credit: "Ganesh Mohan T", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Manali_8.jpg" },
      { src: "images/manali/7.jpg", alt: "Gayatri Temple in Jagatsukh near Manali, built of stone and wood with a sloping roof", credit: "SpeakingArch", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Gayatri_Temple,_Jagatsukh,_Manali,_Himachal_Pradesh,_dating_to_circa_8th-9th_century_CE.jpg" },
      { src: "images/manali/8.jpg", alt: "A saddled yak standing in the snow, used for tourist rides in Manali", credit: "Shameer Thajudeen", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Yaks_on_Manali,_Himachal_Pradesh.jpg" }
    ],
    youtubeId: "XzQORdjDTLg",
    video: "",
    mapEmbed: ""
  },
  {
    id: "alleppey",
    name: "Alleppey",
    region: "Kerala",
    category: "Nature",
    tagline: "Houseboats on the backwaters of Kerala",
    description: "Alleppey, officially Alappuzha, is a town in Kerala known for its backwaters, a network of canals, rivers and lagoons linked to Vembanad Lake. The most popular way to see them is aboard a kettuvallam, a traditional rice barge converted into a houseboat, drifting past paddy fields, coconut palms and village life. The Nehru Trophy Boat Race, usually held in August, brings long snake boats to Punnamada Lake. The town also has a long sandy beach and a history in coir making.",
    bestTime: "November to February",
    images: [
      { src: "images/alleppey/1.jpg", alt: "Ruined pier posts at Alappuzha beach after sunset, the sea smoothed by a long exposure", credit: "Dey.sandip", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Ruined_Bridge,_Alleppy_Beach.jpg" },
      { src: "images/alleppey/2.jpg", alt: "A two-storey houseboat on the Alleppey backwaters", credit: "Saad Faruque", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Houseboat_in_Alleppey_(7063531243).jpg" },
      { src: "images/alleppey/3.jpg", alt: "A narrow backwater canal lined with coconut palms, with a canoe moored at the bank", credit: "Vyacheslav Argenberg", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Canal,_Palm_trees,_India.jpg" },
      { src: "images/alleppey/4.jpg", alt: "A canopied passenger boat moving through the backwaters past dense green trees", credit: "Joydeep Chakraborty", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Boat_in_Alleppy,_Kerala.jpg" },
      { src: "images/alleppey/5.jpg", alt: "A row of thatched houseboats moored along the bank, waiting for guests", credit: "McKay Savage", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:India_-_Kerala_-_001_-_houseboats_for_rent_in_Alleppey_(2068028927).jpg" },
      { src: "images/alleppey/6.jpg", alt: "Houseboats travelling along a palm-lined canal towards a footbridge", credit: "Saad Faruque", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Houseboat_in_Alleppey_(6911237390).jpg" },
      { src: "images/alleppey/7.jpg", alt: "Guests on the deck of a thatched houseboat cruising past coconut palms", credit: "Saad Faruque", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Houseboat_in_Alleppey_(7063534609).jpg" },
      { src: "images/alleppey/8.jpg", alt: "A small canoe on a wide stretch of the backwaters, with palms on the far shore", credit: "Sumeet Jain", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:A_boat_on_Alleppey_Kerala_India.jpg" }
    ],
    youtubeId: "oRuwmo5X_lw",
    video: "",
    mapEmbed: ""
  },
  {
    id: "varanasi",
    name: "Varanasi",
    region: "Uttar Pradesh",
    category: "Spiritual",
    tagline: "Ancient ghats along the Ganges",
    description: "Varanasi, also known as Kashi and Banaras, sits on the west bank of the Ganges in Uttar Pradesh and is often described as one of the oldest continuously inhabited cities in the world. It is among the holiest places in Hinduism, and its riverfront is lined with stone steps called ghats where pilgrims bathe at dawn. Each evening the Ganga Aarti is performed at Dashashwamedh Ghat. Sarnath, where the Buddha gave his first sermon, lies just outside the city.",
    bestTime: "October to March",
    images: [
      { src: "images/varanasi/1.jpg", alt: "Stone ghats and old buildings of Varanasi rising above the Ganges, seen from the river", credit: "Marcin Białek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Varanasi_Munshi_Ghat3.jpg" },
      { src: "images/varanasi/2.jpg", alt: "Ahilyabai Ghat and riverside temples, with wooden boats moored in front", credit: "Marcin Białek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Varanasi_2010_Ahilyabai_Ghat.jpg" },
      { src: "images/varanasi/3.jpg", alt: "Priests performing an evening puja on the ghats, with lamps and rising incense smoke", credit: "Jorge Royan", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:India_-_Varanasi_puja_ceremony_-_1772.jpg" },
      { src: "images/varanasi/4.jpg", alt: "Temple spires and colourful umbrellas on Dashashwamedh Ghat, with boats on the river", credit: "Sulagna Halder", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:DASHASHWAMEDH_GHAT,_VARANASI.jpg" },
      { src: "images/varanasi/5.jpg", alt: "Dashashwamedh Ghat at dusk, its temples lit up and boats gathered on the river", credit: "Hiroki Ogawa", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Dashashwamedh_Ghat_Ganges_River_Varanasi_India_-_panoramio.jpg" },
      { src: "images/varanasi/6.jpg", alt: "A boat carrying passengers on the Ganges in front of the ghats", credit: "Marcin Białek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Varanasi_2010_ghats4.JPG" },
      { src: "images/varanasi/7.jpg", alt: "Morning light on the tall stone buildings along Munshi Ghat", credit: "Marcin Białek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Varanasi_2010_Munshi_Ghat2.jpg" },
      { src: "images/varanasi/8.jpg", alt: "Strings of prayer beads in many colours hanging in a shop in Varanasi", credit: "Suyash Dwivedi", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Different_types_of_Japa_mala_(prayer_beads)_selling_in_Varanasi,_India.jpg" }
    ],
    youtubeId: "2lUkBy4UgLQ",
    video: "",
    mapEmbed: ""
  },
  {
    id: "udaipur",
    name: "Udaipur",
    region: "Rajasthan",
    category: "Heritage",
    tagline: "Lakeside palaces in the hills of Mewar",
    description: "Udaipur, known as the City of Lakes, was founded in 1559 by Maharana Udai Singh II as the new capital of the Mewar kingdom. Set among the Aravalli hills in Rajasthan, it is built around a series of artificial lakes. The City Palace complex rises along the shore of Lake Pichola, where the Lake Palace and Jag Mandir sit on islands. Boat rides at sunset, Fateh Sagar Lake and the Saheliyon-ki-Bari garden are among its most popular sights.",
    bestTime: "October to March",
    images: [
      { src: "images/udaipur/1.jpg", alt: "Ghats and old houses on the bank of Lake Pichola, with the City Palace rising behind", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:20191207_Lake_Pichola,_City_Palace,_Udaipur,_1516_7254.jpg" },
      { src: "images/udaipur/2.jpg", alt: "The white Lake Palace on Lake Pichola seen from above, with hills on the far shore", credit: "Vyacheslav Argenberg", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Lake_Palace_on_Lake_Pichola.jpg" },
      { src: "images/udaipur/3.jpg", alt: "An island palace surrounded by trees on Lake Pichola, with hills in the distance", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Lake_Pichola,_Udaipur,_20191207_0428_6870.jpg" },
      { src: "images/udaipur/4.jpg", alt: "Old lakeside houses and a domed pavilion on the bank of Lake Pichola", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Brzeg_jeziora_Pichola_w_Udajpurze,_20191207_1415_7171.jpg" },
      { src: "images/udaipur/5.jpg", alt: "Lake Pichola at sunset, with lit-up palaces reflected in the water", credit: "Pallav.journo", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Udaipur_Lake_Pichola_Sunset.jpg" },
      { src: "images/udaipur/6.jpg", alt: "The domed towers of Shiv Niwas Palace above Lake Pichola", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Shiv_Niwas_Palace,_Udaipur,_20191207_1411_7156.jpg" },
      { src: "images/udaipur/7.jpg", alt: "A red tourist boat on Lake Pichola", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:20191207_%C5%81%C3%B3d%C5%BA_turystyczna_na_Jeziorze_Pichola_1406_7139.jpg" },
      { src: "images/udaipur/8.jpg", alt: "Old lakeside buildings with balconies rising straight out of Lake Pichola", credit: "Jakub Hałun", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Lake_Pichola,_Udaipur,_20191206_1221_6826.jpg" }
    ],
    youtubeId: "xEj6ynkwnZE",
    video: "",
    mapEmbed: ""
  }
];
