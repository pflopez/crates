// Each puzzle: 4 groups, easiest first, of 4 [title, artist, MusicBrainz release-group ID].
// link = English answer, es = Spanish answer. level: "easy"; puzzles without one are hard.
const PUZZLES = [
 {
  "id": "music-1b",
  "groups": [
   {
    "link": "Released in 1994",
    "es": "Discos de 1994",
    "items": [
     [
      "Ready to Die",
      "The Notorious B.I.G.",
      "5afcfeac-118a-35e6-af0d-35ec9003354d"
     ],
     [
      "Illmatic",
      "Nas",
      "28298e2c-4d70-3eed-a0f5-a3280c662b3d"
     ],
     [
      "Definitely Maybe",
      "Oasis",
      "451dca98-c118-32e1-9244-c47ca9c3c0f9"
     ],
     [
      "Dookie",
      "Green Day",
      "314cffd4-daa5-3337-85e5-e54165a96113"
     ]
    ]
   },
   {
    "link": "Duos",
    "es": "D\u00faos",
    "items": [
     [
      "Random Access Memories",
      "Daft Punk",
      "aa997ea0-2936-40bd-884d-3af8a0e064dc"
     ],
     [
      "Elephant",
      "The White Stripes",
      "d85b9684-4277-3565-b89b-115c8b4b7fd3"
     ],
     [
      "Bookends",
      "Simon & Garfunkel",
      "f4a26672-dcd8-342d-ad09-2b612d91c9fb"
     ],
     [
      "Stankonia",
      "OutKast",
      "00d2cd53-21c9-3738-b683-56847b7b0040"
     ]
    ]
   },
   {
    "link": "Australian artists",
    "es": "Artistas australianos",
    "items": [
     [
      "Back in Black",
      "AC/DC",
      "d3bc1a64-7561-3787-b680-0003aa50f8f1"
     ],
     [
      "Currents",
      "Tame Impala",
      "08aa7a6c-3e43-4459-87b2-e47faf3a088a"
     ],
     [
      "Kick",
      "INXS",
      "ec6bc9d7-01e1-3d58-8e79-960611b26f44"
     ],
     [
      "Fever",
      "Kylie Minogue",
      "d691b0b0-33c2-393a-bc63-dbb681ee662c"
     ]
    ]
   },
   {
    "link": "Heavy metal",
    "es": "Heavy metal",
    "items": [
     [
      "Paranoid",
      "Black Sabbath",
      "cc053745-c447-3566-8f27-bed5438c9133"
     ],
     [
      "The Number of the Beast",
      "Iron Maiden",
      "4ebfe175-e7ed-34cd-8e91-67c7e4a53579"
     ],
     [
      "British Steel",
      "Judas Priest",
      "5bd56af7-2bd6-392e-a815-b39354e3780d"
     ],
     [
      "Holy Diver",
      "Dio",
      "4e7b34de-0d87-356a-a3da-b21f769b7d4d"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-8",
  "groups": [
   {
    "link": "Disco",
    "es": "M\u00fasica disco",
    "items": [
     [
      "C'est Chic",
      "Chic",
      "db46b19c-0e97-30de-ba53-7e823104d14a"
     ],
     [
      "Bad Girls",
      "Donna Summer",
      "f7568cc7-4c09-3a47-abbc-593e7aaac7d6"
     ],
     [
      "Voulez-Vous",
      "ABBA",
      "7401fb97-46e6-32cd-bd59-6c49debaa3ae"
     ],
     [
      "Spirits Having Flown",
      "Bee Gees",
      "4d9d85b2-ebf8-3693-9f8f-fc6b701b5926"
     ]
    ]
   },
   {
    "link": "Punk",
    "es": "Punk",
    "items": [
     [
      "London Calling",
      "The Clash",
      "8d73e45e-7ca1-3cb4-ae28-6da76196c17c"
     ],
     [
      "Damned Damned Damned",
      "The Damned",
      "3ed0e51d-62a4-3957-ab42-579c6f8c148b"
     ],
     [
      "Fresh Fruit for Rotting Vegetables",
      "Dead Kennedys",
      "3495fca0-ce60-3342-93f2-23fd525d8069"
     ],
     [
      "...And Out Come the Wolves",
      "Rancid",
      "5e85636b-0a09-377e-a37c-2fe8ab52d49f"
     ]
    ]
   },
   {
    "link": "Country music",
    "es": "M\u00fasica country",
    "items": [
     [
      "Red Headed Stranger",
      "Willie Nelson",
      "b51ba291-2490-3132-a85d-2094de795b63"
     ],
     [
      "Coat of Many Colors",
      "Dolly Parton",
      "2c98f21a-e2af-3412-a253-de9a1e06d7f7"
     ],
     [
      "Golden Hour",
      "Kacey Musgraves",
      "56713bde-f9de-4097-bbe3-41d9d7af32c4"
     ],
     [
      "Traveller",
      "Chris Stapleton",
      "69a03496-ba64-4d55-a01e-2f2f34f36a61"
     ]
    ]
   },
   {
    "link": "Irish artists",
    "es": "Artistas irlandeses",
    "items": [
     [
      "No Need to Argue",
      "The Cranberries",
      "5ece0c50-bb0b-3cdf-90e2-287a60136d69"
     ],
     [
      "I Do Not Want What I Haven't Got",
      "Sin\u00e9ad O'Connor",
      "9747bcfe-7c42-35ac-8c3e-7ecac9f1227b"
     ],
     [
      "Jailbreak",
      "Thin Lizzy",
      "d55dae0d-835d-3756-8805-196e41bacc2f"
     ],
     [
      "Hozier",
      "Hozier",
      "06af18b0-1f97-4282-8a4d-af53ae8d9377"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-2",
  "groups": [
   {
    "link": "Bands from Seattle",
    "es": "Bandas de Seattle",
    "items": [
     [
      "Ten",
      "Pearl Jam",
      "cea5d18a-1924-3cda-bebc-38933834b25d"
     ],
     [
      "Dirt",
      "Alice in Chains",
      "92d8f0c4-8c64-3bee-bee1-812a70e77efa"
     ],
     [
      "The Colour and the Shape",
      "Foo Fighters",
      "7822977a-984d-358d-823f-426139c0eaba"
     ],
     [
      "Superunknown",
      "Soundgarden",
      "8300fe9c-0022-3c55-8a3e-8dc61f282e8c"
     ]
    ]
   },
   {
    "link": "Led by trumpet players",
    "es": "Liderados por trompetistas",
    "items": [
     [
      "Kind of Blue",
      "Miles Davis",
      "8e8a594f-2175-38c7-a871-abb68ec363e7"
     ],
     [
      "Chet Baker Sings",
      "Chet Baker",
      "a0aabd83-2341-335d-a0d6-e0ea609b0b3f"
     ],
     [
      "The Sidewinder",
      "Lee Morgan",
      "24d2fedc-7976-3b88-bb91-b49a05f26e55"
     ],
     [
      "Hello, Dolly!",
      "Louis Armstrong",
      "0435d127-cf55-3c6e-b487-e764ebd8cc24"
     ]
    ]
   },
   {
    "link": "Trip hop",
    "es": "Trip hop",
    "items": [
     [
      "Blue Lines",
      "Massive Attack",
      "8b6f133a-2fdf-3cc2-b84d-1c889adc0939"
     ],
     [
      "Dummy",
      "Portishead",
      "48140466-cff6-3222-bd55-63c27e43190d"
     ],
     [
      "Maxinquaye",
      "Tricky",
      "9fd2415f-182f-39c1-aa02-5acb36f99bef"
     ],
     [
      "Big Calm",
      "Morcheeba",
      "033ad45d-fdf5-3a94-ba34-d50e3716cf95"
     ]
    ]
   },
   {
    "link": "The lead singer plays bass",
    "es": "Quien canta toca el bajo",
    "items": [
     [
      "Synchronicity",
      "The Police",
      "f6df6292-fd40-37c3-bd61-22c53abfe773"
     ],
     [
      "Moving Pictures",
      "Rush",
      "40e30dc1-55ac-33e1-85d3-1f1508140bfc"
     ],
     [
      "Ace of Spades",
      "Mot\u00f6rhead",
      "51d51de2-0312-4798-8529-bed2ae2581c6"
     ],
     [
      "Band on the Run",
      "Paul McCartney & Wings",
      "2b678170-1c4e-3e61-b18c-f889fc1537b3"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-10",
  "groups": [
   {
    "link": "Released in 1984",
    "es": "Discos de 1984",
    "items": [
     [
      "Purple Rain",
      "Prince",
      "b93a7c47-a6d4-33f2-9034-53fdd991f4ba"
     ],
     [
      "Born in the U.S.A.",
      "Bruce Springsteen",
      "3c39a076-8e52-38f2-8076-260d0672fb23"
     ],
     [
      "Like a Virgin",
      "Madonna",
      "b69580b9-7050-3994-b544-4407a22c097a"
     ],
     [
      "Diamond Life",
      "Sade",
      "af2a0c41-e612-3232-949d-bdca340c407c"
     ]
    ]
   },
   {
    "link": "Pop punk",
    "es": "Pop punk",
    "items": [
     [
      "Enema of the State",
      "blink-182",
      "cd367c59-eb86-384b-bbc7-62f6d2d677b9"
     ],
     [
      "All Killer No Filler",
      "Sum 41",
      "dd2c168f-41a6-37f5-a727-6e188bf22c6e"
     ],
     [
      "Riot!",
      "Paramore",
      "ebd19544-9af0-317a-a2d3-f0c57ddd79f7"
     ],
     [
      "Take This to Your Grave",
      "Fall Out Boy",
      "35c38964-b632-33d2-a30d-59fea09c989d"
     ]
    ]
   },
   {
    "link": "German artists",
    "es": "Artistas alemanes",
    "items": [
     [
      "Autobahn",
      "Kraftwerk",
      "f73729e8-4501-3088-aa20-44945296036e"
     ],
     [
      "Mutter",
      "Rammstein",
      "833a9e1a-62c0-32f6-ab47-7797c4d83b07"
     ],
     [
      "Blackout",
      "Scorpions",
      "b00fbf7c-ebaf-3ec0-91d6-5eaad124d58f"
     ],
     [
      "Ege Bamyas\u0131",
      "Can",
      "a4b405a6-0577-3b77-b46d-06af1b98fbd2"
     ]
    ]
   },
   {
    "link": "Shoegaze",
    "es": "Shoegaze",
    "items": [
     [
      "Loveless",
      "My Bloody Valentine",
      "cb76227e-3ac0-3002-9a10-615a5b73cc59"
     ],
     [
      "Souvlaki",
      "Slowdive",
      "46482030-ef12-319c-9c5a-5d04c39d574b"
     ],
     [
      "Nowhere",
      "Ride",
      "4ff18a50-33fa-37aa-a355-ea2a70e35ae3"
     ],
     [
      "Spooky",
      "Lush",
      "11cdf8e5-6ff5-351c-82ab-7971ae8b468b"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-4",
  "groups": [
   {
    "link": "Released in 1977",
    "es": "Discos de 1977",
    "items": [
     [
      "Rumours",
      "Fleetwood Mac",
      "416bb5e5-c7d1-3977-8fd7-7c9daf6c2be6"
     ],
     [
      "Never Mind the Bollocks, Here's the Sex Pistols",
      "Sex Pistols",
      "e959a4b3-6306-3c45-9df6-e7241dae9ea3"
     ],
     [
      "Aja",
      "Steely Dan",
      "8588c5a5-b491-37a4-8d51-2227346a072e"
     ],
     [
      "Marquee Moon",
      "Television",
      "2b9f99d8-becf-3fc3-86a6-2bdd4cef93fe"
     ]
    ]
   },
   {
    "link": "Reggae",
    "es": "Reggae",
    "items": [
     [
      "Uprising",
      "Bob Marley",
      "6dd29c00-7539-319d-98e0-b2f07e861497"
     ],
     [
      "Marcus Garvey",
      "Burning Spear",
      "2b649670-7d2d-3287-9b40-5b88fb4e1f35"
     ],
     [
      "Legalize It",
      "Peter Tosh",
      "3f4929bc-c88d-3f41-910b-5c1c308da8f2"
     ],
     [
      "Funky Kingston",
      "Toots & The Maytals",
      "dc7f2fc9-19ff-33e9-aa0d-3c81f91ca633"
     ]
    ]
   },
   {
    "link": "French artists",
    "es": "Artistas franceses",
    "items": [
     [
      "Discovery",
      "Daft Punk",
      "48117b90-a16e-34ca-a514-19c702df1158"
     ],
     [
      "Moon Safari",
      "Air",
      "b0bf2b77-b8cf-32f6-8893-9741d757b400"
     ],
     [
      "Wolfgang Amadeus Phoenix",
      "Phoenix",
      "32304f6e-5b80-3818-a66b-47f09efff0d9"
     ],
     [
      "Histoire de Melody Nelson",
      "Serge Gainsbourg",
      "431ae137-315a-3faa-8005-c959fc0d57e9"
     ]
    ]
   },
   {
    "link": "Bands with brothers in them",
    "es": "Bandas con hermanos",
    "items": [
     [
      "(What's the Story) Morning Glory?",
      "Oasis",
      "cc7e6348-cc55-31fa-aeb2-748a46a81cb3"
     ],
     [
      "Pet Sounds",
      "The Beach Boys",
      "fdd96703-7b21-365e-bdea-38029fbeb84e"
     ],
     [
      "Only by the Night",
      "Kings of Leon",
      "7a23bc7e-d7bd-3a22-a38d-7d1f793bae1c"
     ],
     [
      "The Kinks Are the Village Green Preservation Society",
      "The Kinks",
      "4516a30e-939c-3b2b-a8ea-f94ae418d3a6"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-9",
  "groups": [
   {
    "link": "Girl groups",
    "es": "Grupos femeninos",
    "items": [
     [
      "Spice",
      "Spice Girls",
      "4180845c-8700-3fda-af8f-0b9f3a932009"
     ],
     [
      "CrazySexyCool",
      "TLC",
      "3d886c06-a4c7-3431-be87-2b2940f07acd"
     ],
     [
      "The Writing's on the Wall",
      "Destiny's Child",
      "7bfda0d3-5747-3f7c-a60f-065b6ea29db1"
     ],
     [
      "Where Did Our Love Go",
      "The Supremes",
      "87a0f11f-2c56-37af-a05b-a3efcd2f98f0"
     ]
    ]
   },
   {
    "link": "Swedish artists",
    "es": "Artistas suecos",
    "items": [
     [
      "Arrival",
      "ABBA",
      "e464e167-83ab-3b59-88bd-262cf552056e"
     ],
     [
      "Body Talk",
      "Robyn",
      "1e151a63-e906-4903-b108-b3ecf21218b4"
     ],
     [
      "First Band on the Moon",
      "The Cardigans",
      "33a35fc0-1126-30c2-a046-b2803116f882"
     ],
     [
      "The Final Countdown",
      "Europe",
      "da4f2d37-3eb9-3d62-800d-88d345551ec9"
     ]
    ]
   },
   {
    "link": "Blues",
    "es": "Blues",
    "items": [
     [
      "Born Under a Bad Sign",
      "Albert King",
      "022e4221-f872-39e2-bac5-d924c849a52d"
     ],
     [
      "Folk Singer",
      "Muddy Waters",
      "7cd640e8-7009-3217-a085-08384da9e49a"
     ],
     [
      "Howlin' Wolf",
      "Howlin' Wolf",
      "8619edca-cb46-355d-a3a0-d27ca32fab2d"
     ],
     [
      "Texas Flood",
      "Stevie Ray Vaughan",
      "ee31030f-a226-309b-b29c-3b51deb771df"
     ]
    ]
   },
   {
    "link": "Prog rock",
    "es": "Rock progresivo",
    "items": [
     [
      "Close to the Edge",
      "Yes",
      "5a59b948-1961-32ff-80d9-e970c7d4ebe9"
     ],
     [
      "In the Court of the Crimson King",
      "King Crimson",
      "a50636b5-5233-3329-a7f3-dba3d0e00ef7"
     ],
     [
      "Selling England by the Pound",
      "Genesis",
      "1fadec3d-7451-32e8-9194-ad7e5312cb9b"
     ],
     [
      "Brain Salad Surgery",
      "Emerson, Lake & Palmer",
      "94e2aefb-d3f8-37bd-8412-130b158ab40b"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-3",
  "groups": [
   {
    "link": "Bands from Greater Manchester",
    "es": "Bandas del \u00e1rea de M\u00e1nchester",
    "items": [
     [
      "Unknown Pleasures",
      "Joy Division",
      "42352def-1aab-3000-b548-895ebd869cb6"
     ],
     [
      "The Stone Roses",
      "The Stone Roses",
      "88b86fe0-26f5-3949-817a-8082145e704d"
     ],
     [
      "Power, Corruption & Lies",
      "New Order",
      "16cc9dfc-594d-3fb9-b789-3e1bfcb6f9f8"
     ],
     [
      "The Queen Is Dead",
      "The Smiths",
      "d8dde278-482c-3cc8-a530-fea70476f3a5"
     ]
    ]
   },
   {
    "link": "1970s funk",
    "es": "Funk de los 70",
    "items": [
     [
      "Mothership Connection",
      "Parliament",
      "cb69bfc6-a15c-34cd-b1af-76b6481bf09a"
     ],
     [
      "Head Hunters",
      "Herbie Hancock",
      "322f18bb-5491-38e9-9044-c0a468651eec"
     ],
     [
      "There's a Riot Goin' On",
      "Sly & the Family Stone",
      "d8b8448a-2634-3e92-ac86-cf55e018f825"
     ],
     [
      "Superfly",
      "Curtis Mayfield",
      "3f68cf91-b4f0-39ef-8318-93dc064a53ba"
     ]
    ]
   },
   {
    "link": "Debut albums",
    "es": "Discos debut",
    "items": [
     [
      "Boston",
      "Boston",
      "f0371fc4-3e22-3d8d-8ce3-4af873ea6f1c"
     ],
     [
      "Licensed to Ill",
      "Beastie Boys",
      "57f5e7c8-2a6e-34a0-b4cd-0e77695bc36f"
     ],
     [
      "The Velvet Underground & Nico",
      "The Velvet Underground",
      "5cbd9d7b-597a-3c5e-bfd1-c2b364215560"
     ],
     [
      "Ramones",
      "Ramones",
      "7de1e321-4a53-3feb-b83e-f1dab88bf952"
     ]
    ]
   },
   {
    "link": "Final studio albums",
    "es": "\u00daltimos discos de estudio",
    "items": [
     [
      "Let It Be",
      "The Beatles",
      "bff544a7-56e0-3ed6-9e0f-3b676cca9111"
     ],
     [
      "Bridge Over Troubled Water",
      "Simon & Garfunkel",
      "c39f7f80-d42f-3669-9653-230f8e922083"
     ],
     [
      "Blackstar",
      "David Bowie",
      "1fd18f5b-9a92-41fd-a590-da6b5cc60d85"
     ],
     [
      "Pearl",
      "Janis Joplin",
      "99878359-e736-3cdc-a225-548ad17d1c76"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-11",
  "groups": [
   {
    "link": "New York hip-hop",
    "es": "Hip-hop de Nueva York",
    "items": [
     [
      "Enter the Wu-Tang (36 Chambers)",
      "Wu-Tang Clan",
      "610fb60f-900a-3c42-ac7d-f6b6aa8035f9"
     ],
     [
      "The Low End Theory",
      "A Tribe Called Quest",
      "c3733436-fcba-3c08-b082-d548df5c5139"
     ],
     [
      "Raising Hell",
      "Run\u2010D.M.C.",
      "a209c0a5-e9b2-37ff-a76d-df5bc405a0e8"
     ],
     [
      "Paid in Full",
      "Eric B. & Rakim",
      "e124668d-731c-3d2f-bd38-facf91df5e27"
     ]
    ]
   },
   {
    "link": "Soul",
    "es": "Soul",
    "items": [
     [
      "I Never Loved a Man the Way I Love You",
      "Aretha Franklin",
      "7d8f07a7-4c64-3afb-8daf-8f1d4df89a78"
     ],
     [
      "Let's Stay Together",
      "Al Green",
      "eed9ffe2-5731-3b9a-9906-01728a083d1d"
     ],
     [
      "Back to Black",
      "Amy Winehouse",
      "6eac2e57-ee50-36f8-b0c4-c4c847a2c098"
     ],
     [
      "Talking Book",
      "Stevie Wonder",
      "58c6d809-bfa7-3b25-acf3-a99d53402b08"
     ]
    ]
   },
   {
    "link": "Synth-pop",
    "es": "Synth-pop",
    "items": [
     [
      "Violator",
      "Depeche Mode",
      "71f1482e-e63f-3b2c-811b-939f62708f2a"
     ],
     [
      "Dare",
      "The Human League",
      "e8e7999e-0b87-3298-947d-2ad22717fc27"
     ],
     [
      "The Pleasure Principle",
      "Gary Numan",
      "2ba66802-18a7-3bf4-958c-db871a6e7f34"
     ],
     [
      "Actually",
      "Pet Shop Boys",
      "6de9a233-13dd-30b5-ad30-61c5814774c5"
     ]
    ]
   },
   {
    "link": "Scottish artists",
    "es": "Artistas escoceses",
    "items": [
     [
      "Franz Ferdinand",
      "Franz Ferdinand",
      "c145ca26-2556-3780-828f-82729de51f7b"
     ],
     [
      "The Bones of What You Believe",
      "CHVRCHES",
      "b2cbaa83-cb77-4961-8ca3-816b24e5204f"
     ],
     [
      "Psychocandy",
      "The Jesus and Mary Chain",
      "7534461f-d5ed-3ab0-b5a8-48d7f9b49c70"
     ],
     [
      "Sunshine on Leith",
      "The Proclaimers",
      "c5f4c42e-aafd-3817-9c41-0e00ee5fc63e"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-6",
  "groups": [
   {
    "link": "Thrash metal",
    "es": "Thrash metal",
    "items": [
     [
      "Master of Puppets",
      "Metallica",
      "3d00fb45-f8ab-3436-a8e1-b4bfc4d66913"
     ],
     [
      "Reign in Blood",
      "Slayer",
      "dbf1b3c0-1efb-4e5f-9fe1-4c42b144aa24"
     ],
     [
      "Rust in Peace",
      "Megadeth",
      "19e7c9f3-7c4c-3a56-ba50-4156b39f76ca"
     ],
     [
      "Among the Living",
      "Anthrax",
      "413bc69f-9391-3fe3-802b-5bf4922f6066"
     ]
    ]
   },
   {
    "link": "Released in 2016",
    "es": "Discos de 2016",
    "items": [
     [
      "Lemonade",
      "Beyonc\u00e9",
      "c1f22e07-7bdf-4a4f-8b50-7747c1091ef6"
     ],
     [
      "ANTI",
      "Rihanna",
      "0c482acd-35a2-466b-b833-ef5f2f1297d4"
     ],
     [
      "A Moon Shaped Pool",
      "Radiohead",
      "bbce0087-d386-4246-a51d-dbcdfdbe8fb2"
     ],
     [
      "A Seat at the Table",
      "Solange",
      "331a7ba1-fae2-4881-b434-554f46c13746"
     ]
    ]
   },
   {
    "link": "The singer plays piano",
    "es": "Quien canta toca el piano",
    "items": [
     [
      "Goodbye Yellow Brick Road",
      "Elton John",
      "80df0f1b-4ce7-348a-aa1b-0d31ebff111a"
     ],
     [
      "The Stranger",
      "Billy Joel",
      "735bcee6-6be6-3957-af15-d21ba2bd355b"
     ],
     [
      "Tapestry",
      "Carole King",
      "6e4f39e6-3403-39d7-81c6-8e61a990d509"
     ],
     [
      "Little Earthquakes",
      "Tori Amos",
      "cb10018e-e795-3b62-b9d6-f143d188e496"
     ]
    ]
   },
   {
    "link": "Canadian artists",
    "es": "Artistas canadienses",
    "items": [
     [
      "Blue",
      "Joni Mitchell",
      "42d725fb-a8b7-388c-8866-3b02789af326"
     ],
     [
      "Harvest",
      "Neil Young",
      "b25419cf-71bf-3a54-8cd4-2161c61056a0"
     ],
     [
      "Funeral",
      "Arcade Fire",
      "05affa96-5959-32da-8d75-1c9eb985ca59"
     ],
     [
      "Songs of Leonard Cohen",
      "Leonard Cohen",
      "34291a49-8df9-304e-bd39-16b11d829d5f"
     ]
    ]
   }
  ]
 },
 {
  "id": "music-5",
  "groups": [
   {
    "link": "Rock operas and concept albums",
    "es": "\u00d3peras rock y discos conceptuales",
    "items": [
     [
      "Tommy",
      "The Who",
      "0e587339-406a-3d21-8678-73e46e250379"
     ],
     [
      "The Wall",
      "Pink Floyd",
      "f2026101-945b-3d05-9ef4-aa718fc3feef"
     ],
     [
      "American Idiot",
      "Green Day",
      "de9bf827-a9b0-348b-a7c9-556c03c3fb07"
     ],
     [
      "The Black Parade",
      "My Chemical Romance",
      "bcba43e7-2f72-3b60-b234-577e77fd2d9e"
     ]
    ]
   },
   {
    "link": "Britpop",
    "es": "Britpop",
    "items": [
     [
      "Parklife",
      "Blur",
      "67461c8e-d864-3910-9bf4-39e44357aac9"
     ],
     [
      "Different Class",
      "Pulp",
      "88f69eab-8f07-343b-847c-b944ad33dfcf"
     ],
     [
      "Elastica",
      "Elastica",
      "f1cbf448-c205-3642-a4c5-6042989d8ed4"
     ],
     [
      "I Should Coco",
      "Supergrass",
      "6e796029-272d-3fe2-8ad0-d8a10ef80a66"
     ]
    ]
   },
   {
    "link": "Made their name in Detroit",
    "es": "Se hicieron famosos en Detroit",
    "items": [
     [
      "Night Moves",
      "Bob Seger",
      "3f337f18-d7d9-3752-b3de-83a5c10286ea"
     ],
     [
      "What's Going On",
      "Marvin Gaye",
      "c1fa4d2c-ec62-37d5-b01d-6df7f8fd2c90"
     ],
     [
      "The Marshall Mathers LP",
      "Eminem",
      "b0fa91c8-0996-38f1-ab84-797f58d7c4eb"
     ],
     [
      "White Blood Cells",
      "The White Stripes",
      "c5a0411f-374e-360d-9364-3ddec3007162"
     ]
    ]
   },
   {
    "link": "Brazilian artists",
    "es": "Artistas brasile\u00f1os",
    "items": [
     [
      "Constru\u00e7\u00e3o",
      "Chico Buarque",
      "5da13507-7e60-3dec-b2e7-0e75dba03997"
     ],
     [
      "Acabou chorare",
      "Novos Baianos",
      "65790705-6d7b-3596-a427-fe5b8ab6481d"
     ],
     [
      "\u00c1frica Brasil",
      "Jorge Ben",
      "a5e2f270-c00e-3309-84d1-2c4285565ee3"
     ],
     [
      "Roots",
      "Sepultura",
      "f625cd30-9427-360b-b63d-e294d23b1980"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-1b",
  "level": "easy",
  "groups": [
   {
    "link": "60s British rock",
    "es": "Rock brit\u00e1nico de los 60",
    "items": [
     [
      "My Generation",
      "The Who",
      "00c3da9f-309b-3f78-ba23-6a753fd6313d"
     ],
     [
      "Abbey Road",
      "The Beatles",
      "9162580e-5df4-32de-80cc-f45a8d8a9b1d"
     ],
     [
      "Let It Bleed",
      "The Rolling Stones",
      "784c0edd-0f37-33a2-9ca5-dff87b4f999c"
     ],
     [
      "The Kinks Are the Village Green Preservation Society",
      "The Kinks",
      "4516a30e-939c-3b2b-a8ea-f94ae418d3a6"
     ]
    ]
   },
   {
    "link": "Grunge",
    "es": "Grunge",
    "items": [
     [
      "Nevermind",
      "Nirvana",
      "1b022e01-4da6-387b-8658-8678046e4cef"
     ],
     [
      "Ten",
      "Pearl Jam",
      "cea5d18a-1924-3cda-bebc-38933834b25d"
     ],
     [
      "Dirt",
      "Alice in Chains",
      "92d8f0c4-8c64-3bee-bee1-812a70e77efa"
     ],
     [
      "Core",
      "Stone Temple Pilots",
      "6ca130f1-8f1f-3aa2-8cfb-6cfda3ed5d21"
     ]
    ]
   },
   {
    "link": "Women solo singers",
    "es": "Cantantes solistas mujeres",
    "items": [
     [
      "21",
      "Adele",
      "e4174758-d333-4a8e-a31f-dd0edd51518e"
     ],
     [
      "1989",
      "Taylor Swift",
      "4d9ec1c2-58ec-48a4-aa0a-916718adead0"
     ],
     [
      "The Fame",
      "Lady Gaga",
      "e5495719-b3ad-3eea-a533-fb70af43c23d"
     ],
     [
      "Back to Black",
      "Amy Winehouse",
      "6eac2e57-ee50-36f8-b0c4-c4c847a2c098"
     ]
    ]
   },
   {
    "link": "Electronic music",
    "es": "M\u00fasica electr\u00f3nica",
    "items": [
     [
      "Discovery",
      "Daft Punk",
      "48117b90-a16e-34ca-a514-19c702df1158"
     ],
     [
      "The Fat of the Land",
      "The Prodigy",
      "ac9138ce-6331-3f8d-86d7-69f13e4ab4f4"
     ],
     [
      "Dig Your Own Hole",
      "The Chemical Brothers",
      "69f4aa7f-d760-3890-bd2a-902fb9abe40b"
     ],
     [
      "Play",
      "Moby",
      "7f6a4e72-9fee-39db-8817-63425f97a0f5"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-2b",
  "level": "easy",
  "groups": [
   {
    "link": "Prog rock",
    "es": "Rock progresivo",
    "items": [
     [
      "The Dark Side of the Moon",
      "Pink Floyd",
      "f5093c06-23e3-404f-aeaa-40f72885ee3a"
     ],
     [
      "In the Court of the Crimson King",
      "King Crimson",
      "a50636b5-5233-3329-a7f3-dba3d0e00ef7"
     ],
     [
      "Moving Pictures",
      "Rush",
      "40e30dc1-55ac-33e1-85d3-1f1508140bfc"
     ],
     [
      "Aqualung",
      "Jethro Tull",
      "204cc47e-2e1a-3877-8e1e-d14bfffd19aa"
     ]
    ]
   },
   {
    "link": "80s glam metal",
    "es": "Glam metal de los 80",
    "items": [
     [
      "Slippery When Wet",
      "Bon Jovi",
      "f07346e6-c889-33b8-83c8-ad987d7b14f6"
     ],
     [
      "Dr. Feelgood",
      "M\u00f6tley Cr\u00fce",
      "2fc8cf0a-2370-3238-b4f3-0fcea1511c12"
     ],
     [
      "Hysteria",
      "Def Leppard",
      "12fa3845-7c62-36e5-a8da-8be137155a72"
     ],
     [
      "Look What the Cat Dragged In",
      "Poison",
      "b7737860-3f1a-35b0-b917-75c66b2ffd07"
     ]
    ]
   },
   {
    "link": "Rock in Spanish",
    "es": "Rock en espa\u00f1ol",
    "items": [
     [
      "Canci\u00f3n animal",
      "Soda Stereo",
      "fdf231ee-2d2b-3238-8adc-352475606e6a"
     ],
     [
      "\u00bfD\u00f3nde jugar\u00e1n los ni\u00f1os?",
      "Man\u00e1",
      "91115d43-88ca-385b-8e69-1ea89c7874f0"
     ],
     [
      "Senderos de traici\u00f3n",
      "H\u00e9roes del Silencio",
      "5e0ebe19-fed7-3379-a1cd-3e038f511821"
     ],
     [
      "El silencio",
      "Caifanes",
      "af9eec57-eef7-3091-9a1b-2ebc6fdd88da"
     ]
    ]
   },
   {
    "link": "Jazz",
    "es": "Jazz",
    "items": [
     [
      "Kind of Blue",
      "Miles Davis",
      "8e8a594f-2175-38c7-a871-abb68ec363e7"
     ],
     [
      "Time Out",
      "The Dave Brubeck Quartet",
      "035a7881-3e2c-39d2-b110-fe26a4de94e5"
     ],
     [
      "Ella and Louis",
      "Ella Fitzgerald",
      "6a8ec885-544e-3b31-859a-a73289a01421"
     ],
     [
      "Mingus Ah Um",
      "Charles Mingus",
      "48ec720b-2fc2-35dd-8130-5b186c4abcbc"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-3b",
  "level": "easy",
  "groups": [
   {
    "link": "70s hard rock",
    "es": "Hard rock de los 70",
    "items": [
     [
      "Physical Graffiti",
      "Led Zeppelin",
      "116c9490-6af4-3827-8261-2d5b1f508fe7"
     ],
     [
      "Toys in the Attic",
      "Aerosmith",
      "d03bb6b1-d7b4-38ea-974e-847cbb31dca4"
     ],
     [
      "Machine Head",
      "Deep Purple",
      "d00243c5-adcf-3018-9aa7-1957d7a5a774"
     ],
     [
      "Van Halen",
      "Van Halen",
      "43a0e8b5-6059-397f-81e6-b8df5a648496"
     ]
    ]
   },
   {
    "link": "80s pop",
    "es": "Pop de los 80",
    "items": [
     [
      "Thriller",
      "Michael Jackson",
      "f32fab67-77dd-3937-addc-9062e28e4c37"
     ],
     [
      "She's So Unusual",
      "Cyndi Lauper",
      "46d415e9-39b7-3978-9e3d-d9d8a32c6751"
     ],
     [
      "Faith",
      "George Michael",
      "4e61585f-f341-3174-85cf-afad8df46fbe"
     ],
     [
      "Whitney",
      "Whitney Houston",
      "4f5bfc50-7a41-385e-9961-3db0feaec430"
     ]
    ]
   },
   {
    "link": "2000s indie rock",
    "es": "Indie rock de los 2000",
    "items": [
     [
      "Is This It",
      "The Strokes",
      "efea26d1-a016-30f6-b8e2-bc8c02336b0a"
     ],
     [
      "Whatever People Say I Am, That's What I'm Not",
      "Arctic Monkeys",
      "6c9c4985-3628-3070-b956-b538f30c9bea"
     ],
     [
      "Hot Fuss",
      "The Killers",
      "e8c09b4e-33ae-368b-8f70-24b4e14fb9ad"
     ],
     [
      "Franz Ferdinand",
      "Franz Ferdinand",
      "c145ca26-2556-3780-828f-82729de51f7b"
     ]
    ]
   },
   {
    "link": "Hip-hop",
    "es": "Hip-hop",
    "items": [
     [
      "The Marshall Mathers LP",
      "Eminem",
      "b0fa91c8-0996-38f1-ab84-797f58d7c4eb"
     ],
     [
      "All Eyez on Me",
      "2Pac",
      "e2621417-9236-36b4-9f9e-376c416dc4b0"
     ],
     [
      "Get Rich or Die Tryin'",
      "50 Cent",
      "f624ead2-e4ba-4e52-bea5-4362b1c67b14"
     ],
     [
      "The Miseducation of Lauryn Hill",
      "Lauryn Hill",
      "8691d12c-abd8-385c-b1eb-d841190124f7"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-4b",
  "level": "easy",
  "groups": [
   {
    "link": "New wave",
    "es": "New wave",
    "items": [
     [
      "Rio",
      "Duran Duran",
      "3c638420-8208-3c01-b723-f061b10e3f3a"
     ],
     [
      "The Cars",
      "The Cars",
      "36172f3d-9b55-37f1-9fd4-0cbd2f3af0ce"
     ],
     [
      "Remain in Light",
      "Talking Heads",
      "f6b1b900-6108-32f0-abbd-2855af9151eb"
     ],
     [
      "The B-52's",
      "The B-52's",
      "68699ffe-f5fd-337a-8bb9-8a196157afa8"
     ]
    ]
   },
   {
    "link": "Movie soundtracks",
    "es": "Bandas sonoras de pel\u00edculas",
    "items": [
     [
      "Grease",
      "Various Artists",
      "61cb81de-fc03-3437-8ba0-216730ff9c03"
     ],
     [
      "Dirty Dancing",
      "Various Artists",
      "8f693eb5-d2f0-39fc-9e2f-b5b210d492fa"
     ],
     [
      "The Bodyguard",
      "Whitney Houston",
      "95a67a17-5253-4b76-b84d-cdc0c76f547f"
     ],
     [
      "Pulp Fiction",
      "Various Artists",
      "1703cd63-9401-33c0-87c6-50c4ba2e0ba8"
     ]
    ]
   },
   {
    "link": "Bands from California",
    "es": "Bandas de California",
    "items": [
     [
      "Californication",
      "Red Hot Chili Peppers",
      "ca5dfcc3-83fb-3eee-9061-c27296b77b2c"
     ],
     [
      "The Doors",
      "The Doors",
      "8ebffd15-06c3-3b88-a761-ec18c5513287"
     ],
     [
      "Hotel California",
      "Eagles",
      "836f349a-0434-3e8b-a0bc-261f77a9f99c"
     ],
     [
      "Pet Sounds",
      "The Beach Boys",
      "fdd96703-7b21-365e-bdea-38029fbeb84e"
     ]
    ]
   },
   {
    "link": "Live albums",
    "es": "Discos en vivo",
    "items": [
     [
      "MTV Unplugged in New York",
      "Nirvana",
      "fb3770f6-83fb-32b7-85c4-1f522a92287e"
     ],
     [
      "At Folsom Prison",
      "Johnny Cash",
      "6b4ea595-3378-3019-be5f-058412670791"
     ],
     [
      "Live at Leeds",
      "The Who",
      "0ba3b960-9b4b-3191-bcc5-1e51169e5955"
     ],
     [
      "Frampton Comes Alive!",
      "Peter Frampton",
      "cbf9819e-4a0b-35f1-9b1c-ab34764cf10c"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-5b",
  "level": "easy",
  "groups": [
   {
    "link": "90s alternative rock",
    "es": "Rock alternativo de los 90",
    "items": [
     [
      "OK Computer",
      "Radiohead",
      "b1392450-e666-3926-a536-22c65f834433"
     ],
     [
      "Siamese Dream",
      "The Smashing Pumpkins",
      "a159e102-18bb-42ca-a59e-5f96a7eff241"
     ],
     [
      "Weezer",
      "Weezer",
      "c7b245c9-8099-32ea-af95-893acedde2cf"
     ],
     [
      "Automatic for the People",
      "R.E.M.",
      "c86c6af9-d10e-3079-b34b-30b682a797eb"
     ]
    ]
   },
   {
    "link": "Boy bands",
    "es": "Boy bands",
    "items": [
     [
      "Millennium",
      "Backstreet Boys",
      "a8fb6ac6-a659-320f-8736-87b52ad65e3a"
     ],
     [
      "No Strings Attached",
      "*NSYNC",
      "a648d0c2-1438-33d0-87d2-5fbab3c0990a"
     ],
     [
      "Up All Night",
      "One Direction",
      "efba7763-a237-4bba-85e7-ba94f59f8c2c"
     ],
     [
      "Hangin' Tough",
      "New Kids on the Block",
      "6cdfe30c-1548-3206-90e3-f1442097bb42"
     ]
    ]
   },
   {
    "link": "Heavy metal",
    "es": "Heavy metal",
    "items": [
     [
      "Ace of Spades",
      "Mot\u00f6rhead",
      "51d51de2-0312-4798-8529-bed2ae2581c6"
     ],
     [
      "Blizzard of Ozz",
      "Ozzy Osbourne",
      "1c318024-66cc-32f5-8e06-b06dc511b42c"
     ],
     [
      "Vulgar Display of Power",
      "Pantera",
      "814e0b20-6884-31c5-9d99-d215f048cfd6"
     ],
     [
      "Screaming for Vengeance",
      "Judas Priest",
      "40f3885e-7158-3154-826d-676f2b79c6fb"
     ]
    ]
   },
   {
    "link": "Folk",
    "es": "Folk",
    "items": [
     [
      "The Freewheelin' Bob Dylan",
      "Bob Dylan",
      "169b62aa-c3a5-3ed9-bed1-cc47c4bc51ad"
     ],
     [
      "Blue",
      "Joni Mitchell",
      "42d725fb-a8b7-388c-8866-3b02789af326"
     ],
     [
      "Pink Moon",
      "Nick Drake",
      "740ec10a-e887-38a6-a04d-fe2069c9e2a7"
     ],
     [
      "Songs of Leonard Cohen",
      "Leonard Cohen",
      "34291a49-8df9-304e-bd39-16b11d829d5f"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-6b",
  "level": "easy",
  "groups": [
   {
    "link": "60s psychedelic rock",
    "es": "Rock psicod\u00e9lico de los 60",
    "items": [
     [
      "Sgt. Pepper's Lonely Hearts Club Band",
      "The Beatles",
      "9f7a4c28-8fa2-3113-929c-c47a9f7982c3"
     ],
     [
      "Surrealistic Pillow",
      "Jefferson Airplane",
      "e6440cd2-5e8e-367d-bc49-cc042b5ef524"
     ],
     [
      "The Piper at the Gates of Dawn",
      "Pink Floyd",
      "6792b6d1-4e65-3c3c-9d20-d08aa1dcfc60"
     ],
     [
      "Disraeli Gears",
      "Cream",
      "bbd66e31-ac27-3432-81a7-0d4b4b4c5de5"
     ]
    ]
   },
   {
    "link": "Emo",
    "es": "Emo",
    "items": [
     [
      "The Black Parade",
      "My Chemical Romance",
      "bcba43e7-2f72-3b60-b234-577e77fd2d9e"
     ],
     [
      "A Fever You Can't Sweat Out",
      "Panic! at the Disco",
      "4c2e4e78-6b0f-3ca1-8131-06906e5b56e9"
     ],
     [
      "Bleed American",
      "Jimmy Eat World",
      "a92d9f5f-60a3-3e7d-a0a3-e028c29e5ca5"
     ],
     [
      "Tell All Your Friends",
      "Taking Back Sunday",
      "ef77620a-39e5-3e9b-9c1c-f276ae31182c"
     ]
    ]
   },
   {
    "link": "Latin pop",
    "es": "Pop latino",
    "items": [
     [
      "\u00bfD\u00f3nde est\u00e1n los ladrones?",
      "Shakira",
      "3197ee5d-696e-374f-8df3-042f1c0fd3a5"
     ],
     [
      "Ricky Martin",
      "Ricky Martin",
      "d1555594-914e-33e9-b35c-077c6d500cd2"
     ],
     [
      "Romance",
      "Luis Miguel",
      "6db57c92-e40f-36ab-9090-a51438b06e9e"
     ],
     [
      "Enrique Iglesias",
      "Enrique Iglesias",
      "ae84d0ad-26e4-359c-a611-068080dd5b1b"
     ]
    ]
   },
   {
    "link": "Southern rock",
    "es": "Rock sure\u00f1o",
    "items": [
     [
      "(Pronounced 'L\u0115h-'n\u00e9rd 'Skin-'n\u00e9rd)",
      "Lynyrd Skynyrd",
      "33446893-8c9f-30b6-aa73-d719df371430"
     ],
     [
      "Brothers and Sisters",
      "The Allman Brothers Band",
      "e939fa86-d7bc-38a7-b6f9-d12fc3f9f22e"
     ],
     [
      "Tres Hombres",
      "ZZ Top",
      "3aee7fe4-813e-3f04-8280-8d25f066f143"
     ],
     [
      "Molly Hatchet",
      "Molly Hatchet",
      "bd6d88d5-c959-38aa-92e2-cbffd469a049"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-7b",
  "level": "easy",
  "groups": [
   {
    "link": "70s glam rock",
    "es": "Glam rock de los 70",
    "items": [
     [
      "The Rise and Fall of Ziggy Stardust and the Spiders From Mars",
      "David Bowie",
      "6c9ae3dd-32ad-472c-96be-69d0a3536261"
     ],
     [
      "Electric Warrior",
      "T. Rex",
      "e53310bf-8ccc-3d7f-a0b7-5ca4dbababcb"
     ],
     [
      "Roxy Music",
      "Roxy Music",
      "3ff6284f-88b0-3285-895a-61c733e6d4ca"
     ],
     [
      "New York Dolls",
      "New York Dolls",
      "4cdd4c59-e38f-382b-b01c-e69829faa69c"
     ]
    ]
   },
   {
    "link": "Nu metal",
    "es": "Nu metal",
    "items": [
     [
      "Meteora",
      "Linkin Park",
      "09474d62-17dd-3a4f-98fb-04c65f38a479"
     ],
     [
      "Toxicity",
      "System of a Down",
      "f50fbcb4-bfcd-3784-b4c9-44f4793e66b2"
     ],
     [
      "Infest",
      "Papa Roach",
      "0193355a-cdfb-3936-afd2-44d651eb006d"
     ],
     [
      "Iowa",
      "Slipknot",
      "082c68eb-d993-36cf-9b32-6663cba2d052"
     ]
    ]
   },
   {
    "link": "Guitar heroes",
    "es": "H\u00e9roes de la guitarra",
    "items": [
     [
      "Are You Experienced",
      "The Jimi Hendrix Experience",
      "da40e720-2097-3730-8a7f-0c2ddbff4a96"
     ],
     [
      "Abraxas",
      "Santana",
      "43424c73-fc58-36b0-b9cf-f8b057ac0603"
     ],
     [
      "Texas Flood",
      "Stevie Ray Vaughan",
      "ee31030f-a226-309b-b29c-3b51deb771df"
     ],
     [
      "Surfing With the Alien",
      "Joe Satriani",
      "309938f0-e46c-3f8c-bded-07a60a198dd2"
     ]
    ]
   },
   {
    "link": "Crooners",
    "es": "Crooners",
    "items": [
     [
      "In the Wee Small Hours",
      "Frank Sinatra",
      "5a5d9938-38a9-3f32-b03b-8f14f62b880a"
     ],
     [
      "Love Is the Thing",
      "Nat King Cole",
      "708197ed-9f7f-3bac-9578-17cc4ce48ffc"
     ],
     [
      "Dream With Dean",
      "Dean Martin",
      "1a9763d9-90a7-4a97-84e5-086e4904dc49"
     ],
     [
      "It's Time",
      "Michael Bubl\u00e9",
      "3c8d9511-10d0-3a57-aaa3-da5ec9136bdd"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-8b",
  "level": "easy",
  "groups": [
   {
    "link": "Christmas albums",
    "es": "Discos navide\u00f1os",
    "items": [
     [
      "Merry Christmas",
      "Mariah Carey",
      "ea885664-bf25-3e52-8ce0-15a84aed4a83"
     ],
     [
      "Christmas",
      "Michael Bubl\u00e9",
      "dd8ce39e-9a37-4905-a7d0-41ad6b05f9a7"
     ],
     [
      "A Charlie Brown Christmas",
      "Vince Guaraldi Trio",
      "b6b1c43f-71be-4865-8472-3a55a1d9fb9b"
     ],
     [
      "Wrapped in Red",
      "Kelly Clarkson",
      "4e9e6bb3-88da-4ef8-a897-e6da1424bda5"
     ]
    ]
   },
   {
    "link": "80s rock",
    "es": "Rock de los 80",
    "items": [
     [
      "The Joshua Tree",
      "U2",
      "6f3e9fa6-be7a-3de8-a2b2-2072ece8a54d"
     ],
     [
      "Born in the U.S.A.",
      "Bruce Springsteen",
      "3c39a076-8e52-38f2-8076-260d0672fb23"
     ],
     [
      "Disintegration",
      "The Cure",
      "494bf606-d2f7-36d0-8340-eadad8601d2b"
     ],
     [
      "Brothers in Arms",
      "Dire Straits",
      "b02f651e-32a1-30ae-bc23-070b59170278"
     ]
    ]
   },
   {
    "link": "Bands with a woman singer",
    "es": "Bandas con cantante mujer",
    "items": [
     [
      "Parallel Lines",
      "Blondie",
      "0c1a4d70-5926-3ae8-aa25-466fe65639fe"
     ],
     [
      "Tragic Kingdom",
      "No Doubt",
      "04b0b075-bed7-388b-b44b-cf34077ad96c"
     ],
     [
      "Fallen",
      "Evanescence",
      "2187d248-1a3b-35d0-a4ec-bead586ff547"
     ],
     [
      "Garbage",
      "Garbage",
      "dcad245f-9d95-3751-9e69-d50ca399b46a"
     ]
    ]
   },
   {
    "link": "50s rock 'n' roll",
    "es": "Rock and roll de los 50",
    "items": [
     [
      "Elvis Presley",
      "Elvis Presley",
      "2ebeec96-6ef7-3d4d-943c-0b4a2af1d7cc"
     ],
     [
      "Here's Little Richard",
      "Little Richard",
      "a987042b-4fe0-35bb-9cca-7ff44b1ff5b4"
     ],
     [
      "Buddy Holly",
      "Buddy Holly",
      "01522dff-0f0a-4540-a4d3-b9d22b0c12e5"
     ],
     [
      "After School Session",
      "Chuck Berry",
      "5afd7290-cd77-3a52-afac-01043240db5a"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-9b",
  "level": "easy",
  "groups": [
   {
    "link": "Arena rock",
    "es": "Rock de estadio",
    "items": [
     [
      "A Night at the Opera",
      "Queen",
      "6b47c9a0-b9e1-3df9-a5e8-50a6ce0dbdbd"
     ],
     [
      "Boston",
      "Boston",
      "f0371fc4-3e22-3d8d-8ce3-4af873ea6f1c"
     ],
     [
      "Escape",
      "Journey",
      "89ed7ed6-4292-3892-b0de-c9c27005c08d"
     ],
     [
      "4",
      "Foreigner",
      "b29a37cd-e84f-435e-a671-fd7541f65c53"
     ]
    ]
   },
   {
    "link": "Country music",
    "es": "M\u00fasica country",
    "items": [
     [
      "Come On Over",
      "Shania Twain",
      "45bcf3e0-a274-3bdd-9130-299a5ef780ea"
     ],
     [
      "No Fences",
      "Garth Brooks",
      "d4377787-0d92-3902-997a-feb75f4dee2d"
     ],
     [
      "Jolene",
      "Dolly Parton",
      "e13af55a-84e8-31d5-a4cd-f5681616235b"
     ],
     [
      "The Gambler",
      "Kenny Rogers",
      "8c318de7-c3f5-37cd-9906-5fc38d238c40"
     ]
    ]
   },
   {
    "link": "Nu metal",
    "es": "Nu metal",
    "items": [
     [
      "Hybrid Theory",
      "Linkin Park",
      "b5b4bb4b-8ba5-3acf-88cb-4cae2699d8da"
     ],
     [
      "Follow the Leader",
      "Korn",
      "e47ad139-89f6-39e8-aa84-fe84c45aeb7d"
     ],
     [
      "Significant Other",
      "Limp Bizkit",
      "2234d0c4-5ee5-3388-8baa-49bcb23ebbbd"
     ],
     [
      "Slipknot",
      "Slipknot",
      "5140eef4-5b5d-309c-a3aa-5c5da107b1da"
     ]
    ]
   },
   {
    "link": "Hip-hop",
    "es": "Hip-hop",
    "items": [
     [
      "Straight Outta Compton",
      "N.W.A",
      "fed1608d-80b7-38d2-aeb8-c6357f0d4c23"
     ],
     [
      "good kid, m.A.A.d city",
      "Kendrick Lamar",
      "499c19c8-0dab-4824-884b-6191d145e95b"
     ],
     [
      "The Chronic",
      "Dr. Dre",
      "ad444843-7160-33d7-b0c9-fc99f2c14a99"
     ],
     [
      "The Documentary",
      "The Game",
      "59e16e18-b446-3ccf-a67f-ca447f610ed9"
     ]
    ]
   }
  ]
 },
 {
  "id": "easy-10b",
  "level": "easy",
  "groups": [
   {
    "link": "80s metal",
    "es": "Metal de los 80",
    "items": [
     [
      "Master of Puppets",
      "Metallica",
      "3d00fb45-f8ab-3436-a8e1-b4bfc4d66913"
     ],
     [
      "The Number of the Beast",
      "Iron Maiden",
      "4ebfe175-e7ed-34cd-8e91-67c7e4a53579"
     ],
     [
      "Holy Diver",
      "Dio",
      "4e7b34de-0d87-356a-a3da-b21f769b7d4d"
     ],
     [
      "Reign in Blood",
      "Slayer",
      "dbf1b3c0-1efb-4e5f-9fe1-4c42b144aa24"
     ]
    ]
   },
   {
    "link": "Punk",
    "es": "Punk",
    "items": [
     [
      "Ramones",
      "Ramones",
      "7de1e321-4a53-3feb-b83e-f1dab88bf952"
     ],
     [
      "London Calling",
      "The Clash",
      "8d73e45e-7ca1-3cb4-ae28-6da76196c17c"
     ],
     [
      "Never Mind the Bollocks, Here's the Sex Pistols",
      "Sex Pistols",
      "e959a4b3-6306-3c45-9df6-e7241dae9ea3"
     ],
     [
      "Dookie",
      "Green Day",
      "314cffd4-daa5-3337-85e5-e54165a96113"
     ]
    ]
   },
   {
    "link": "Britpop",
    "es": "Britpop",
    "items": [
     [
      "(What's the Story) Morning Glory?",
      "Oasis",
      "cc7e6348-cc55-31fa-aeb2-748a46a81cb3"
     ],
     [
      "Parklife",
      "Blur",
      "67461c8e-d864-3910-9bf4-39e44357aac9"
     ],
     [
      "Different Class",
      "Pulp",
      "88f69eab-8f07-343b-847c-b944ad33dfcf"
     ],
     [
      "Urban Hymns",
      "The Verve",
      "3dd0c8e4-af53-3605-9c20-f27c7635fb60"
     ]
    ]
   },
   {
    "link": "Disco",
    "es": "M\u00fasica disco",
    "items": [
     [
      "C'est Chic",
      "Chic",
      "db46b19c-0e97-30de-ba53-7e823104d14a"
     ],
     [
      "Bad Girls",
      "Donna Summer",
      "f7568cc7-4c09-3a47-abbc-593e7aaac7d6"
     ],
     [
      "Saturday Night Fever",
      "Various Artists",
      "6e9a06a8-c8bb-3ea9-877a-417e74bb1c2e"
     ],
     [
      "Love Tracks",
      "Gloria Gaynor",
      "73c7828a-8549-3447-96cf-777be057829e"
     ]
    ]
   }
  ]
 }
];
