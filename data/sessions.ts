export type Prompt = {
  id: number;
  phrase: string;
  phoneme: string;
  translationDesc: string;
  tip: string;
  ageGroup: string;
};

export type Session = {
  sessionNumber: number;
  title: string;
  focusSound: string;
  description: string;
  ageGroup: string;
  emoji: string;
  colorClass: string;
  prompts: Prompt[];
};

export const sessions: Session[] = [
  {
    sessionNumber: 1,
    title: 'Primary Sounds (Bilabials)',
    focusSound: '/m/, /b/, /p/',
    description: 'Focus on primary closing lips sounds. These are typically the earliest speech sounds mastered by toddlers.',
    ageGroup: '12-18m',
    emoji: '👶',
    colorClass: 'rose',
    prompts: [
      { id: 101, phrase: 'Mama', phoneme: '/m/', translationDesc: 'Calling mother or caregiver', tip: "Make prolonged lip contact. Prompt: 'M-m-mama!'", ageGroup: '12-18m' },
      { id: 102, phrase: 'Ball', phoneme: '/b/', translationDesc: 'Round play toy', tip: "Emphasize the sudden burst sound when lips open. Prompt: 'B-b-ball!'", ageGroup: '12-18m' },
      { id: 103, phrase: 'Baby', phoneme: '/b/', translationDesc: 'The young infant or self reference', tip: 'Point to a baby doll or infant photo while pronouncing.', ageGroup: '12-18m' },
      { id: 104, phrase: 'Papa', phoneme: '/p/', translationDesc: 'Father or male caregiver', tip: 'Frictionless burst of puff air when sound releases.', ageGroup: '12-18m' },
      { id: 105, phrase: 'More', phoneme: '/m/', translationDesc: 'Requesting additional item', tip: 'Combine lip closure with sign language (tapping fingertips together).', ageGroup: '12-18m' },
    ],
  },
  {
    sessionNumber: 2,
    title: 'Alveolar Speech Focus',
    focusSound: '/d/, /t/, /n/',
    description: 'Focus on tongue-to-roof alveolar contact patterns. Essential for word structuring.',
    ageGroup: '18-24m',
    emoji: '🐶',
    colorClass: 'amber',
    prompts: [
      { id: 201, phrase: 'Dada', phoneme: '/d/', translationDesc: 'Father figure', tip: 'Show caregiver tongue rising behind teeth on roof of mouth.', ageGroup: '18-24m' },
      { id: 202, phrase: 'Toy', phoneme: '/t/', translationDesc: 'Play objects', tip: "Encourage sharp voiceless tap. Say 'T-T-Toy!'", ageGroup: '18-24m' },
      { id: 203, phrase: 'No', phoneme: '/n/', translationDesc: 'Nasal negation expression', tip: 'Express nasal passage tone clearly.', ageGroup: '18-24m' },
      { id: 204, phrase: 'Dog', phoneme: '/d/', translationDesc: 'Barking pet animal', tip: 'Pant or Bark playfully to motivate responses.', ageGroup: '18-24m' },
      { id: 205, phrase: 'Two', phoneme: '/t/', translationDesc: 'Counting symbol of repetition', tip: 'Hold up two fingers to prompt counting rhythm.', ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 3,
    title: 'Velar & Back Mouth Sounds',
    focusSound: '/k/, /g/',
    description: 'These sounds require using the back of the tongue. Improves complex vocal control.',
    ageGroup: '18-24m',
    emoji: '🐈',
    colorClass: 'emerald',
    prompts: [
      { id: 301, phrase: 'Cat', phoneme: '/k/', translationDesc: 'Meowing kitten animal', tip: "Make a soft coughing/clicking sound in back of throat. 'C-C-Cat!'", ageGroup: '18-24m' },
      { id: 302, phrase: 'Go', phoneme: '/g/', translationDesc: 'Action of moving forward', tip: "Accentuate heavy back throat contact. Exaggerate: 'G-G-Go!'", ageGroup: '18-24m' },
      { id: 303, phrase: 'Cookie', phoneme: '/k/', translationDesc: 'Sweet chocolate chip snack', tip: 'Show a real cookie biscuit or make biting action as visual reward.', ageGroup: '18-24m' },
      { id: 304, phrase: 'Car', phoneme: '/k/', translationDesc: 'Beeping wheel transport', tip: "Imitate roaring motor engine sounds 'Vroom! Car!'", ageGroup: '18-24m' },
      { id: 305, phrase: 'Cup', phoneme: '/k/', translationDesc: 'Water drinking accessory', tip: 'Tilt hand to mouth as mock drinking to prompt the word.', ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 4,
    title: 'Daily Social Routines',
    focusSound: 'Greetings',
    description: 'Simple routine words spoken in family households to build emotional context.',
    ageGroup: '12-24m',
    emoji: '👋',
    colorClass: 'blue',
    prompts: [
      { id: 401, phrase: 'Hi', phoneme: '/h/', translationDesc: 'Friendly greeting', tip: 'Wave hand vigorously and blow warm air from throat.', ageGroup: '12-24m' },
      { id: 402, phrase: 'Bye Bye', phoneme: '/b/', translationDesc: 'Departure greeting', tip: "Repeat 'Bye' twice with slow open wave gesture.", ageGroup: '12-24m' },
      { id: 403, phrase: 'Please', phoneme: '/p/', translationDesc: 'Polite gesture of demand', tip: 'Trace hand in a circular motion over your chest.', ageGroup: '12-24m' },
      { id: 404, phrase: 'Yes', phoneme: '/j/', translationDesc: 'Agreement confirmation', tip: 'Nod head up and down repeatedly while looking directly.', ageGroup: '12-24m' },
      { id: 405, phrase: 'Thank You', phoneme: '/th/', translationDesc: 'Appreciative feedback', tip: 'Blow kiss from lips outward towards the child.', ageGroup: '12-24m' },
    ],
  },
  {
    sessionNumber: 5,
    title: 'Familiar Animals & Copycat',
    focusSound: '/b/, /m/, /k/',
    description: 'Toddlers love animals! Animal vocables make mimicking interactive and playful.',
    ageGroup: '12-18m',
    emoji: '🦁',
    colorClass: 'violet',
    prompts: [
      { id: 501, phrase: 'Moo', phoneme: '/m/', translationDesc: 'Cow sound', tip: "Pucker lips long for: 'Mooo-ooo.'", ageGroup: '12-18m' },
      { id: 502, phrase: 'Baa', phoneme: '/b/', translationDesc: 'Sheep sound', tip: "Open mouth wide into 'Ah' shape after burst lip.", ageGroup: '12-18m' },
      { id: 503, phrase: 'Quack', phoneme: '/k/', translationDesc: 'Duck sound', tip: "Make a duck bill gesture with hands 'Quack, quack!'", ageGroup: '12-18m' },
      { id: 504, phrase: 'Meow', phoneme: '/m/', translationDesc: 'Cat copy sound', tip: 'Pitch voice higher to sound like a playful kitten.', ageGroup: '12-18m' },
      { id: 505, phrase: 'Woof', phoneme: '/w/', translationDesc: 'Dog copy sound', tip: "Exhale quick short 'W' puffs.", ageGroup: '12-18m' },
    ],
  },
  {
    sessionNumber: 6,
    title: 'Action Verbs Level 1',
    focusSound: '/e/, /u/, /a/',
    description: 'Action phrases to link words with kinetic motor actions.',
    ageGroup: '18-24m',
    emoji: '🏃',
    colorClass: 'orange',
    prompts: [
      { id: 601, phrase: 'Eat', phoneme: '/i/', translationDesc: 'Ingesting food routine', tip: 'Pretend spoonfeeding with an empty playful spoon.', ageGroup: '18-24m' },
      { id: 602, phrase: 'Up', phoneme: '/p/', translationDesc: 'Wanting to be lifted', tip: "Extend arms high towards sky. Exaggerate lip pop in 'U-p!'" , ageGroup: '18-24m' },
      { id: 603, phrase: 'Stop', phoneme: '/p/', translationDesc: 'Halt ongoing action', tip: 'Hold up flat palm as a visual stop sign.', ageGroup: '18-24m' },
      { id: 604, phrase: 'Run', phoneme: '/r/', translationDesc: 'Fast locomotor sprint', tip: 'Tap knees rapidly to mimic running footsteps.', ageGroup: '18-24m' },
      { id: 605, phrase: 'Jump', phoneme: '/dzh/', translationDesc: 'Leaping off ground', tip: 'Bounce a small toy up and down while speaking.', ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 7,
    title: 'Body Parts Identification',
    focusSound: '/n/, /m/, /aa/',
    description: 'Helps toddlers name parts of themselves to boost self-awareness.',
    ageGroup: '18-24m',
    emoji: '👁️',
    colorClass: 'pink',
    prompts: [
      { id: 701, phrase: 'Nose', phoneme: '/n/', translationDesc: 'Nostril breathing organ', tip: "Gently boop toddler's nose while saying 'N-n-nose!'", ageGroup: '18-24m' },
      { id: 702, phrase: 'Mouth', phoneme: '/m/', translationDesc: 'Vocal and speech source', tip: 'Tap your lips and point explicitly to open cavity.', ageGroup: '18-24m' },
      { id: 703, phrase: 'Eye', phoneme: '/ay/', translationDesc: 'Sight sensor organ', tip: "Pretend to play Peek-a-boo: 'Where is your eye?'", ageGroup: '18-24m' },
      { id: 704, phrase: 'Ear', phoneme: '/ir/', translationDesc: 'Hearing canal sensor', tip: 'Whisper softly or touch earlobe when prompted.', ageGroup: '18-24m' },
      { id: 705, phrase: 'Hand', phoneme: '/h/', translationDesc: 'Five fingered waving palm', tip: "Trace toddler's hand with your finger while chanting.", ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 8,
    title: 'Household Objects',
    focusSound: '/ch/, /sh/, /b/',
    description: 'Common objects encountered throughout the house every day.',
    ageGroup: '18-24m',
    emoji: '🏠',
    colorClass: 'indigo',
    prompts: [
      { id: 801, phrase: 'Chair', phoneme: '/ch/', translationDesc: 'Sailable structure seat', tip: "Emphasize high pressure 'ch' sound context.", ageGroup: '18-24m' },
      { id: 802, phrase: 'Book', phoneme: '/b/', translationDesc: 'Paper story reading bound', tip: 'Open and close hands like a book cover.', ageGroup: '18-24m' },
      { id: 803, phrase: 'Shoe', phoneme: '/sh/', translationDesc: 'Walking apparel cover', tip: "Make a dynamic 'Shhh' sound before the vowel.", ageGroup: '18-24m' },
      { id: 804, phrase: 'Spoon', phoneme: '/sp/', translationDesc: 'Eating carrier tool', tip: 'Make clinking metal sounds with a real spoon.', ageGroup: '18-24m' },
      { id: 805, phrase: 'Door', phoneme: '/d/', translationDesc: 'Rotatable room entrance', tip: "Knock three times on a wooden surface: 'D-d-door!'", ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 9,
    title: 'Yummy Food Words',
    focusSound: '/b/, /m/, /u/',
    description: 'Words expressing food requests. Great for motivating direct responses.',
    ageGroup: '12-18m',
    emoji: '🍌',
    colorClass: 'teal',
    prompts: [
      { id: 901, phrase: 'Banana', phoneme: '/b/', translationDesc: 'Yellow peeling fruit', tip: "Say 'Ba-na-na' with three distinct rhythm beats.", ageGroup: '12-18m' },
      { id: 902, phrase: 'Milk', phoneme: '/m/', translationDesc: 'Nourishing white infant drink', tip: "Rub tummy to state satisfaction: 'Mmm, milk!'", ageGroup: '12-18m' },
      { id: 903, phrase: 'Apple', phoneme: '/æ/', translationDesc: 'Crunchy orchard orchard fruit', tip: 'Bite into fake apple with audible crunches.', ageGroup: '12-18m' },
      { id: 904, phrase: 'Water', phoneme: '/w/', translationDesc: 'Base hydration fluid', tip: 'Blow gentle bubbles into cup using straw.', ageGroup: '12-18m' },
      { id: 905, phrase: 'Juice', phoneme: '/dzh/', translationDesc: 'Sweet squeezed drink option', tip: 'Point to juicebox straw nozzle to focus child attention.', ageGroup: '12-18m' },
    ],
  },
  {
    sessionNumber: 10,
    title: 'Natural Environments',
    focusSound: '/s/, /t/, /r/',
    description: 'Bringing speech practice outdoors to capture natural objects.',
    ageGroup: '18-24m',
    emoji: '🌳',
    colorClass: 'cyan',
    prompts: [
      { id: 1001, phrase: 'Sun', phoneme: '/s/', translationDesc: 'Bright shining solar star', tip: "Draw circle in the air with hand, emphasize 'S-S-Sun.'", ageGroup: '18-24m' },
      { id: 1002, phrase: 'Tree', phoneme: '/tr/', translationDesc: 'Tall green leaf plant', tip: "Exaggerate the blended 'Tr' start with wide teeth snap.", ageGroup: '18-24m' },
      { id: 1003, phrase: 'Star', phoneme: '/st/', translationDesc: 'Twinkling cosmic night light', tip: "Sing 'Twinkle Twinkle' opening bars to trigger memory.", ageGroup: '18-24m' },
      { id: 1004, phrase: 'Rain', phoneme: '/r/', translationDesc: 'Falling grey liquid drops', tip: 'Flutter fingers downwards like rainfall.', ageGroup: '18-24m' },
      { id: 1005, phrase: 'Flower', phoneme: '/fl/', translationDesc: 'Fragrant garden blossom', tip: 'Pretend to sniff a deep breath of pleasant scent.', ageGroup: '18-24m' },
    ],
  },
  {
    sessionNumber: 11,
    title: 'Color Identification Boost',
    focusSound: '/r/, /b/, /g/',
    description: 'Visual prompts paired with bright toys to encourage adjective naming.',
    ageGroup: '24-30m',
    emoji: '🎨',
    colorClass: 'purple',
    prompts: [
      { id: 1101, phrase: 'Red', phoneme: '/r/', translationDesc: 'Bright warning crayon color', tip: 'Point to a vibrant red object like an apple.', ageGroup: '24-30m' },
      { id: 1102, phrase: 'Blue', phoneme: '/bl/', translationDesc: 'Ocean and sky color', tip: 'Hold up blue building blocks side-by-side.', ageGroup: '24-30m' },
      { id: 1103, phrase: 'Green', phoneme: '/gr/', translationDesc: 'Grass park color tone', tip: "Show a green leaf and encourage repeating 'G-G-Green!'", ageGroup: '24-30m' },
      { id: 1104, phrase: 'Yellow', phoneme: '/j/', translationDesc: 'Warm solar block tone', tip: "Emphasize 'Y' opening sound: 'Ye-ye-yellow.'", ageGroup: '24-30m' },
      { id: 1105, phrase: 'Pink', phoneme: '/p/', translationDesc: 'Blush flower color shade', tip: "Pop lips on 'p' sound while pointing to blush cheeks.", ageGroup: '24-30m' },
    ],
  },
  {
    sessionNumber: 12,
    title: 'Common Shape Names',
    focusSound: '/ck/, /st/, /r/',
    description: 'Abstract spatial shapes to grow visual-verbal mapping.',
    ageGroup: '24-30m',
    emoji: '📐',
    colorClass: 'sky',
    prompts: [
      { id: 1201, phrase: 'Ball', phoneme: '/b/', translationDesc: 'Circle representation shape', tip: 'Trace circular boundary with index finger.', ageGroup: '24-30m' },
      { id: 1202, phrase: 'Box', phoneme: '/b/', translationDesc: 'Square container display', tip: "Exaggerate final 'x' click: 'B-o-ks!'", ageGroup: '24-30m' },
      { id: 1203, phrase: 'Star', phoneme: '/st/', translationDesc: 'Five pointed celestial star', tip: 'Draw a five-pointed star in the blank space.', ageGroup: '24-30m' },
      { id: 1204, phrase: 'Ring', phoneme: '/r/', translationDesc: 'Round finger loop or hoop', tip: "Circle hand over ankle as ring. Point out. 'Ring!'", ageGroup: '24-30m' },
      { id: 1205, phrase: 'Hat', phoneme: '/h/', translationDesc: 'Cone head gear geometry', tip: 'Wear a funny bucket hat or paper crown as visual prompt.', ageGroup: '24-30m' },
    ],
  },
  {
    sessionNumber: 13,
    title: 'Toybox Playtime',
    focusSound: '/b/, /t/, /d/',
    description: 'Favorite play box contents for strong emotional connection.',
    ageGroup: '12-24m',
    emoji: '🧩',
    colorClass: 'lime',
    prompts: [
      { id: 1301, phrase: 'Block', phoneme: '/bl/', translationDesc: 'Building block brick', tip: 'Stack blocks and let them crash to grab focus.', ageGroup: '12-24m' },
      { id: 1302, phrase: 'Doll', phoneme: '/d/', translationDesc: 'Mimic representation figure', tip: 'Hug a clean baby doll when requesting response.', ageGroup: '12-24m' },
      { id: 1303, phrase: 'Train', phoneme: '/tr/', translationDesc: 'Chugging track conductor', tip: "Mimic rapid train whistle: 'Choo Choo! Train!'", ageGroup: '12-24m' },
      { id: 1304, phrase: 'Bubbles', phoneme: '/b/', translationDesc: 'Floating soapy liquid glass', tip: 'Blow standard playground soap bubbles into air.', ageGroup: '12-24m' },
      { id: 1305, phrase: 'Bear', phoneme: '/b/', translationDesc: 'Fuzzy teddy bear friend', tip: 'Squeeze teddy bear to prompt a growling laugh.', ageGroup: '12-24m' },
    ],
  },
  {
    sessionNumber: 14,
    title: 'Emotions & Expressions',
    focusSound: '/h/, /s/, /m/',
    description: 'Teaches toddlers vocabulary to communicate their emotional states.',
    ageGroup: '24-30m',
    emoji: '🙂',
    colorClass: 'fuchsia',
    prompts: [
      { id: 1401, phrase: 'Happy', phoneme: '/h/', translationDesc: 'Smiling state of mind', tip: 'Smile widely and tap cheeks. Giggle context.', ageGroup: '24-30m' },
      { id: 1402, phrase: 'Sad', phoneme: '/s/', translationDesc: 'Gloomy tear of sorrow', tip: 'Make a pouty bottom lip faces, voice descending pitch.', ageGroup: '24-30m' },
      { id: 1403, phrase: 'Sleepy', phoneme: '/sl/', translationDesc: 'Fatigued need for rest', tip: 'Rest head sideways on folded pillow palms. Yawn.', ageGroup: '24-30m' },
      { id: 1404, phrase: 'Hot', phoneme: '/h/', translationDesc: 'Elevated temperature feel', tip: "Blow rapid steam air from open jaw: 'H-H-Hot!'", ageGroup: '24-30m' },
      { id: 1405, phrase: 'Cold', phoneme: '/k/', translationDesc: 'Shivering cold sensation', tip: 'Hug yourself and shiver visibly, teeth chattering.', ageGroup: '24-30m' },
    ],
  },
  {
    sessionNumber: 15,
    title: 'Master Speech Graduation',
    focusSound: 'Mix Sounds',
    description: 'The ultimate milestone! Multi-sound syllables to prove core mastery.',
    ageGroup: '24-36m',
    emoji: '🎓',
    colorClass: 'emerald',
    prompts: [
      { id: 151, phrase: 'I Love You', phoneme: 'Sentences', translationDesc: 'Heartfelt family sentence', tip: 'Say with a soft heart tap for each word.', ageGroup: '24-36m' },
      { id: 152, phrase: 'Big Balloon', phoneme: 'Double Blend', translationDesc: 'Gargantuan floating ball', tip: 'Spread arms extremely wide apart. "Big!"', ageGroup: '24-36m' },
      { id: 153, phrase: 'Yummy Foods', phoneme: 'Mixed Bilabial', translationDesc: 'Delightful warm dinner', tip: 'Lick lips and rub tummy repeatedly.', ageGroup: '24-36m' },
      { id: 154, phrase: 'Golden Sun', phoneme: 'Sibilant Alveolar', translationDesc: 'Sparkling outer star yellow', tip: 'Point directly up to ceiling fixtures.', ageGroup: '24-36m' },
      { id: 155, phrase: 'Happy Baby', phoneme: 'Aesthetic Duo', translationDesc: 'Smiling cute kid figure', tip: 'Tickle toddler’s cute toes to prompt immediate giggle.', ageGroup: '24-36m' },
    ],
  },
];
