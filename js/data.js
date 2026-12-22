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
]