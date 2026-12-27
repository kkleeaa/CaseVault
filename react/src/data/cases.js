const cases = [
    {
        id: "cookie-heist",
        number: "001",
        title: "The Great Cookie Heist",
        icon: "🍪",
        difficulty: "Easy",
        location: "Vera's Bakery, Old Town",
        summary: "Grandma Vera's prize-winning cookies vanished one hour before the town fair.",
        story: [
            "At 2:00 PM, Grandma Vera left a tray of her famous honey cookies cooling by the back window. They were meant for the town fair's baking contest at 3:00 PM.",
            "At 2:30 PM the tray was empty. Only crumbs were left behind.",
            "Vera has called Case Vault. Can you find the cookie thief before the fair begins?"
        ],
        suspects: [
            { name: "Toni Berisha", role: "Delivery driver", icon: "🚚", alibi: "I was delivering bread to the village across the river from 2 to 4.", motive: "Says Vera's cookies smell \"like a dream\"." },
            { name: "Mira Krasniqi", role: "Rival baker", icon: "👩‍🍳", alibi: "I've been at the fair setting up my stall since noon. Ask anyone!", motive: "Her cookies always finish second to Vera's." },
            { name: "Leo Gashi", role: "Apprentice", icon: "🧹", alibi: "I was sweeping the back room all afternoon. Alone. Didn't hear a thing.", motive: "Vera never lets him taste the cookies." },
            { name: "Biscuit", role: "Bakery dog", icon: "🐶", alibi: "Woof. (The vet says Biscuit was at a check-up from 1:30 to 3:00.)", motive: "Is a dog. Loves cookies." }
        ],
        evidence: [
            { name: "Paw prints", icon: "🐾", detail: "Floury paw prints by the door. The flour is dry and cracked — they are from this morning." },
            { name: "Delivery receipt", icon: "🧾", detail: "Toni's receipt is stamped 2:20 PM at a shop across the river, 20 minutes away by van." },
            { name: "Fair photo", icon: "📸", detail: "The fair's page posted a photo of Mira at her stall at 2:25 PM." },
            { name: "Crumb trail", icon: "🍯", detail: "A trail of crumbs leads from the window... straight to the back room door." },
            { name: "The broom", icon: "🧹", detail: "The broom from the back room has a sticky smear of honey on its handle." }
        ],
        hints: [
            "Some suspects have proof they were somewhere else at 2:00–2:30.",
            "One alibi can't be checked by anyone. Who was \"alone\" all afternoon?",
            "Look closely at what's stuck to the broom handle."
        ],
        culprit: "Leo Gashi",
        explanation: "Toni and Mira both have timestamped proof, and Biscuit was at the vet. Leo said he was sweeping alone, but the crumb trail leads into the back room and his broom is covered in honey. Leo confessed: \"I just wanted ONE.\" He's now on dish duty for a month."
    },
    {
        id: "exam-papers",
        number: "002",
        title: "The Vanishing Exam Papers",
        icon: "📄",
        difficulty: "Medium",
        featured: true,
        location: "Faculty building, Office 214",
        summary: "The final exam disappeared from a locked office. The keycard log points to the wrong person.",
        story: [
            "On Thursday evening, the final exam papers for \"Intro to Programming\" vanished from Professor Drini's locked office.",
            "The door only opens with a keycard, and every swipe is logged. The exam is on Monday.",
            "If the papers leak, 200 students have to retake it. The dean needs answers."
        ],
        suspects: [
            { name: "Arben Hoxha", role: "Student", icon: "🎒", alibi: "I was studying in the library until 9 PM. I signed the guest log.", motive: "He's failing the course." },
            { name: "Sara Leka", role: "Teaching assistant", icon: "👩‍🏫", alibi: "I was presenting at an online conference from 7:00 to 8:30 PM. It was livestreamed.", motive: "Wrote half the exam and wasn't credited." },
            { name: "Gent Morina", role: "Night janitor", icon: "🧽", alibi: "I was cleaning the second floor. I found Sara's lost keycard on Friday morning and returned it.", motive: "His nephew is in the class." },
            { name: "Prof. Drini", role: "Professor", icon: "👨‍🏫", alibi: "I went home at 6 PM. My wife can confirm.", motive: "Maybe he never finished writing the exam?" }
        ],
        evidence: [
            { name: "Keycard log", icon: "💳", detail: "Office 214 was opened at 7:42 PM using SARA LEKA's card." },
            { name: "Conference video", icon: "📺", detail: "The livestream shows Sara on camera, presenting live, from 7:00 to 8:30 PM." },
            { name: "Library guest log", icon: "📚", detail: "Arben signed in at 5:10 PM and out at 9:02 PM. The librarian remembers him." },
            { name: "Lost & found note", icon: "🗒️", detail: "Sara reported her keycard as lost on Wednesday afternoon." },
            { name: "Golden paper clip", icon: "📎", detail: "A golden paper clip — the kind Prof. Drini uses only for exams — was found in the janitor's cleaning cart." }
        ],
        hints: [
            "Sara's card opened the door, but could Sara herself have been there at 7:42?",
            "Someone had Sara's card on Thursday night. Who says they \"found\" it — and when?",
            "If the card was found on Friday, how was it used on Thursday? And what's in that cart?"
        ],
        culprit: "Gent Morina",
        explanation: "Sara's card opened the door while she was live on camera, so someone else had it. Sara lost it on Wednesday; Gent claimed he found it on Friday — yet it was used on Thursday night. The exam paper clip in his cart sealed it. He wanted to help his nephew. The exam was rewritten over the weekend."
    },
    {
        id: "library-ghost",
        number: "003",
        title: "The Library Ghost",
        icon: "👻",
        difficulty: "Medium",
        location: "Old City Library",
        summary: "Spooky noises, scattered books... and a 300-year-old map that is suddenly gone.",
        story: [
            "For three nights, staff at the Old City Library heard moaning noises and found books scattered on the floor. Everyone whispered about a ghost.",
            "On the fourth morning, the library's treasure — a 300-year-old hand-drawn map of the city — was gone from its glass case.",
            "Ghosts don't steal maps. Someone does."
        ],
        suspects: [
            { name: "Ilir Shala", role: "Night guard", icon: "🔦", alibi: "I was at the front desk all night. Check the cameras.", motive: "Underpaid and tired of night shifts." },
            { name: "Dafina Hasani", role: "Historian", icon: "📜", alibi: "I left at closing time, 8 PM. I was home writing my book.", motive: "Asked to borrow the map for her research. The library said no." },
            { name: "Bora Rama", role: "Ghost-hunting streamer", icon: "📱", alibi: "I was live-streaming from the castle in Prizren that night!", motive: "A real ghost video would make her famous." },
            { name: "Mr. Kola", role: "Head librarian", icon: "🤓", alibi: "I've been on holiday at the beach all week.", motive: "The map is insured for a lot of money." }
        ],
        evidence: [
            { name: "Camera footage", icon: "🎥", detail: "The front desk camera shows Ilir at his desk all night, eating sunflower seeds and doing crosswords." },
            { name: "Stream location", icon: "📍", detail: "Bora's stream was tagged in Prizren, and viewers saw the castle behind her live." },
            { name: "Hotel bill", icon: "🏖️", detail: "Mr. Kola's beach hotel charged him for room service at 1:15 AM that night." },
            { name: "Visitor log", icon: "📖", detail: "Last evening's log: \"D. Hasani — IN: 7:30 PM\". There is no OUT." },
            { name: "White bedsheet", icon: "🛏️", detail: "A \"ghost costume\" hidden behind the history shelf. Inside: a glasses case engraved \"D.H.\"" }
        ],
        hints: [
            "Ghosts don't sign visitor logs. Who came in and never left?",
            "Check whose initials are hidden inside the \"ghost costume\".",
            "Dafina says she left at 8 PM. The log disagrees."
        ],
        culprit: "Dafina Hasani",
        explanation: "Dafina signed in at 7:30 PM but never signed out — she hid between the shelves at closing time. For three nights she played \"ghost\" to keep the staff away from the history section, then took the map. Her engraved glasses case inside the sheet gave her away. The map is safely back in its case."
    },
    {
        id: "golden-mic",
        number: "004",
        title: "The Golden Microphone",
        icon: "🎤",
        difficulty: "Easy",
        location: "Café Melodia, karaoke night",
        summary: "The lights went out for 60 seconds. When they came back, the Golden Mic was gone.",
        story: [
            "Every Friday, Café Melodia hosts karaoke night, and the winner gets to sing with the famous Golden Microphone.",
            "This Friday, the power suddenly went out. When the lights came back 60 seconds later, the Golden Mic had disappeared from its stand.",
            "Four people were near the stage. One of them is a thief."
        ],
        suspects: [
            { name: "Dua", role: "Superfan singer", icon: "💃", alibi: "I was holding up my phone flashlight the whole time — look at my video!", motive: "Has lost karaoke night 11 times in a row." },
            { name: "Kushtrim", role: "DJ", icon: "🎧", alibi: "I ran to the fuse box to fix the power. Somebody had to!", motive: "Calls the Golden Mic \"old junk\" and wants a new one." },
            { name: "Nora", role: "Waitress", icon: "☕", alibi: "I was carrying a tray of six hot teas. Both hands full!", motive: "None that anyone knows of." },
            { name: "Mr. Petrit", role: "Café owner", icon: "🧔", alibi: "I was at the bar counting the money.", motive: "Has talked about selling the mic to a collector." }
        ],
        evidence: [
            { name: "Dua's video", icon: "📱", detail: "In the video, the mic stand is visible until second 40, when a hand in a black glove grabs the mic." },
            { name: "The fuse box", icon: "🔌", detail: "No fuse was blown. Someone switched the main power OFF by hand." },
            { name: "Six teas", icon: "🍵", detail: "All six teas reached their table. Not a single drop was spilled." },
            { name: "Bartender's word", icon: "🍸", detail: "The bartender says Mr. Petrit never left his stool during the blackout." },
            { name: "Black gloves", icon: "🧤", detail: "The DJ always wears black gloves to handle his records. Nobody else here wears gloves." }
        ],
        hints: [
            "The power cut wasn't an accident. Who was standing at the fuse box?",
            "Watch Dua's video closely. What was the hand wearing?",
            "Who in the café always wears black gloves?"
        ],
        culprit: "Kushtrim",
        explanation: "The blackout was no accident: Kushtrim switched the power off himself, ran to the stage in the dark and grabbed the mic with his gloved hand — caught on Dua's video. He hoped the café would buy a shiny new mic. The Golden Mic was found in his record bag."
    },
    {
        id: "robot-lab",
        number: "005",
        title: "The Locked Robotics Lab",
        icon: "🤖",
        difficulty: "Hard",
        location: "University robotics lab",
        summary: "The night before the big competition, the team's robot vanished from a locked lab.",
        story: [
            "The night before the national robotics competition, the university team's robot \"Bolt\" vanished from the robotics lab.",
            "The lab door has a smart lock that records every swipe and every key. Only two people have a physical key.",
            "The team captain is in tears and blames the rival team. But this lab is hiding more than one secret."
        ],
        suspects: [
            { name: "Rina Dema", role: "Team captain", icon: "🧑‍🔧", alibi: "I left at 9 PM and went straight home. This is a nightmare!", motive: "Bolt is her baby... why would she take it?" },
            { name: "Driton Vela", role: "Rival team captain", icon: "😎", alibi: "I was in our own lab all night fixing our robot. My whole team saw me.", motive: "Without Bolt, his team wins easily." },
            { name: "Ardit Zeka", role: "Lab technician", icon: "🔧", alibi: "I was at my sister's wedding until 3 AM.", motive: "Has the second key to the lab." },
            { name: "Elsa Mehmeti", role: "New team member", icon: "🆕", alibi: "I 3D-printed a part and left at 10:30. I swiped out at the door.", motive: "Nobody really knows her yet..." }
        ],
        evidence: [
            { name: "Smart lock", icon: "🚪", detail: "Elsa swiped out at 10:31 PM. At 11:48 PM, someone opened the door with a physical KEY. Only Rina and Ardit have keys." },
            { name: "3D printer log", icon: "🖨️", detail: "At 10:10 PM Elsa printed \"arm_hinge_v2\" — a spare part Rina had asked her to make." },
            { name: "Wedding photos", icon: "💒", detail: "Dozens of timestamped photos show Ardit dancing at the wedding all night." },
            { name: "Rival lab log", icon: "🕹️", detail: "Driton's door log and his teammates agree: he never left their lab." },
            { name: "Group chat", icon: "💬", detail: "At 9:55 PM Rina wrote: \"Don't worry about tomorrow, I'll handle everything 🙏\" — nine hours before anyone knew Bolt was missing." },
            { name: "Burnt smell", icon: "🔥", detail: "A burnt smell near the charging station, and a melted battery wrapper in the trash." }
        ],
        hints: [
            "Someone opened the lab with a key at 11:48 PM. Only two people have one.",
            "One of the key holders was dancing at a wedding all night.",
            "Why promise to \"handle everything\" before anything went wrong? And what burned?"
        ],
        culprit: "Rina Dema",
        explanation: "Only Rina and Ardit have keys, and Ardit was at the wedding. Rina accidentally fried Bolt's battery while testing that evening. In a panic, she came back at 11:48 PM, hid the broken robot and planned to blame the rival team. Her 9:55 PM message gave her away. The team fixed Bolt with Elsa's new hinge — and still finished third!"
    },
    {
        id: "smiling-painting",
        number: "006",
        title: "The Painting That Smiled",
        icon: "🖼️",
        difficulty: "Top Secret",
        locked: true,
        location: "National Gallery",
        summary: "The famous \"Lady in Blue\" has never smiled. Today, she is smiling.",
        story: [
            "Visitors at the National Gallery noticed something strange: the woman in the famous painting \"Lady in Blue\" is... smiling. She has never smiled before.",
            "Experts confirm it — the painting on the wall is a forgery. The real one was swapped on Sunday night.",
            "The gallery cameras show nothing but an empty hall. Someone planned this very carefully."
        ],
        suspects: [
            { name: "Lena Ahmeti", role: "Curator", icon: "👩‍💼", alibi: "I was at a gala until 1 AM, then took a taxi home.", motive: "Just found out the gallery is cutting her budget." },
            { name: "Besim Kurti", role: "Night guard", icon: "💂", alibi: "Quiet night. I did my rounds every hour.", motive: "Has been taking painting classes on weekends." },
            { name: "Nol Dervishi", role: "Art restorer", icon: "🎨", alibi: "I was in Vienna for a workshop all week.", motive: "Restored \"Lady in Blue\" last year and knows every brushstroke." },
            { name: "Yll Tahiri", role: "Art student", icon: "✏️", alibi: "I was at home studying.", motive: "His sketchbook is full of drawings of \"Lady in Blue\"." }
        ],
        evidence: [
            { name: "Camera loop", icon: "📹", detail: "From 2:00 to 2:20 AM the hall camera replayed the same minute over and over. That needs the admin password — known only by Lena and Besim." },
            { name: "Taxi + doorbell", icon: "🚕", detail: "Lena's taxi dropped her home at 1:15 AM. Her doorbell camera shows nobody left until 8 AM." },
            { name: "Flight tickets", icon: "✈️", detail: "Nol flew to Vienna on Wednesday and returned on Tuesday." },
            { name: "Sketchbook", icon: "📓", detail: "Yll's sketches are dated last year. They were a class assignment." },
            { name: "Wet paint", icon: "💧", detail: "The forgery's paint is still slightly soft — it was finished in the last few days." },
            { name: "Locker search", icon: "🧴", detail: "Besim's locker holds a tube of Prussian Blue paint (the dress colour!) and a brush with fresh blue paint." }
        ],
        hints: [
            "Someone faked the camera. Only two people know the password.",
            "One of them was home behind a doorbell camera all night.",
            "The forger needed blue paint. Who has been \"taking painting classes\"?"
        ],
        culprit: "Besim Kurti",
        explanation: "Only Lena and Besim knew the camera password, and Lena never left home. Besim had spent weeks secretly copying the painting in his classes — but he couldn't resist giving the lady a little smile. His locker had fresh Prussian Blue. The real \"Lady in Blue\" was found rolled up in his car."
    }
];

export default cases;
