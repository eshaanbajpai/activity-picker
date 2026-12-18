// The built-in pool of activities. This includes indoor and outdoor activities.
// All the activities are at or near Purdue in West Lafayette, and in residence hall / dorm room.
//
// time:    "10 minutes", "1 hour" or "An afternoon"
// energy:  one or more of "low", "medium" and "high"
// outdoor: true for outdoor activities (no true flag for indoor ones)
//
// There is nothing for 10 minutes + high energy, so that combination
// shows the "Nothing fits" message until someone adds an activity for it.

const builtInActivities = [
  // In your hall and everyday campus life
  { name: "Say hi to someone new on your floor", description: "Ask what they're studying or where they're from.", time: "10 minutes", energy: ["low", "medium"] },
  { name: "Read the flyers around your hall", description: "Pick one event you'd actually go to.", time: "10 minutes", energy: ["low", "medium"] },
  { name: "Find one Purdue club to try", description: "Look up when it meets and add it to your calendar.", time: "10 minutes", energy: ["low"] },
  { name: "Message a classmate about studying together", description: "Suggest a day and a place.", time: "10 minutes", energy: ["low"] },
  { name: "Stretch in your room", description: "Good after a long lecture or a long study session.", time: "10 minutes", energy: ["low"] },
  { name: "Clear off your dorm desk", description: "Your next study session will start easier.", time: "10 minutes", energy: ["medium"] },

  { name: "Watch an episode with your roommate", description: "Take turns choosing the show.", time: "1 hour", energy: ["low"] },
  { name: "Start a card game in your hall lounge", description: "Leave a seat open for anyone walking by.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Do laundry and call home", description: "The call makes the wash go faster.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Eat at a dining court you rarely visit", description: "Try one thing you've never had there.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Cook something in your hall kitchen", description: "If your hall doesn't have one, try a microwave recipe.", time: "1 hour", energy: ["medium"] },
  { name: "Deep clean your dorm room", description: "Put on a playlist and get your roommate to join.", time: "1 hour", energy: ["high"] },
  { name: "Play frisbee on Memorial Mall", description: "Bring a few people from your floor.", time: "1 hour", energy: ["high"], outdoor: true },

  { name: "Have a movie marathon in your hall lounge", description: "Let your floor vote on the movies.", time: "An afternoon", energy: ["low"] },
  { name: "Read for fun in a campus library", description: "Choose one you don't usually study in.", time: "An afternoon", energy: ["low"] },
  { name: "Run a game tournament on your floor", description: "Video games, board games or cards all work.", time: "An afternoon", energy: ["medium"] },
  { name: "Plan a potluck with your floor", description: "Ask everyone to bring a snack from home or the store.", time: "An afternoon", energy: ["medium"] },
  { name: "Walk across the river to downtown Lafayette", description: "Stop somewhere you've never been.", time: "An afternoon", energy: ["medium", "high"], outdoor: true },
  { name: "Rearrange your dorm room", description: "Check with your roommate first.", time: "An afternoon", energy: ["high"] },
  { name: "Get a pickup game together at the CoRec", description: "Basketball and volleyball are easy to start. Everyone needs their Purdue ID.", time: "An afternoon", energy: ["high"] },

  // Places on and near campus. Check opening hours before you go.
  { name: "Find the moon footprints at Armstrong Hall", description: "They're on the ground near the Neil Armstrong statue.", time: "10 minutes", energy: ["low", "medium"], outdoor: true },
  { name: "Take a break by the Engineering Fountain", description: "Sit for a few minutes and people-watch.", time: "10 minutes", energy: ["low"], outdoor: true },
  { name: "Find your building on the campus model map", description: "It's in the Great Hall at the Purdue Memorial Union.", time: "10 minutes", energy: ["low", "medium"] },
  { name: "Go bowling at Union Rack and Roll", description: "It's in the Union basement. Classes can fill the lanes on weekday afternoons.", time: "1 hour", energy: ["medium"] },
  { name: "Play billiards at Union Rack and Roll", description: "Find the tables next to the bowling lanes in the Union basement.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Play a game at Boiler Game Mine", description: "The gaming center is in the Union basement, across from the bowling lanes.", time: "1 hour", energy: ["low"] },
  { name: "See an exhibit at the Ringel Gallery", description: "It's free and inside Stewart Center.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Try the bouldering wall at the CoRec", description: "Bring your Purdue ID and sign the free climbing waiver first.", time: "1 hour", energy: ["high"] },
  { name: "Run laps on the CoRec indoor track", description: "Good for days when it's too cold outside.", time: "1 hour", energy: ["high"] },
  { name: "Explore Horticulture Park", description: "It's part of the Purdue Arboretum and free to visit.", time: "An afternoon", energy: ["low", "medium"], outdoor: true },
  { name: "Look for birds at Celery Bog Nature Area", description: "Follow the trails along the marsh and through the woods.", time: "An afternoon", energy: ["medium"], outdoor: true },
  { name: "Take Purdue's self-guided walking tour", description: "See how many landmarks you've walked past without noticing.", time: "An afternoon", energy: ["medium"], outdoor: true },
  { name: "Hike part of the Wabash Heritage Trail", description: "You can join the trail at Tapawingo Park.", time: "An afternoon", energy: ["high"], outdoor: true },
  { name: "Visit the Amelia Earhart statue", description: "It's at Earhart Hall.", time: "10 minutes", energy: ["low", "medium"], outdoor: true },
  { name: "Stop by Loeb Fountain", description: "You'll find it in Founders Park.", time: "10 minutes", energy: ["low"], outdoor: true },
  { name: "Walk up Slayter Hill", description: "Take a photo when you get to the top.", time: "10 minutes", energy: ["medium"], outdoor: true },
  { name: "Swim at the CoRec", description: "Bring your Purdue ID and check the pool hours first.", time: "1 hour", energy: ["medium", "high"] },
  { name: "See the art at the Rueff Galleries", description: "They're in Pao Hall and free to visit.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Visit the Black Cultural Center", description: "Go inside to see the art on display.", time: "1 hour", energy: ["low", "medium"] },
  { name: "Walk through the Jules Janick Horticulture Garden", description: "Best when it's warm enough for things to be growing.", time: "1 hour", energy: ["low", "medium"], outdoor: true },
  { name: "Visit all three Purdue galleries", description: "Go on a weekday to see Degas, Ringel and Rueff in one trip.", time: "An afternoon", energy: ["low", "medium"] },
  { name: "Do a Purdue landmark photo hunt", description: "Get a photo at every fountain and statue you can reach on foot.", time: "An afternoon", energy: ["high"], outdoor: true },
  { name: "Read a chapter on Memorial Mall", description: "Find a patch of grass or a bench.", time: "1 hour", energy: ["low"], outdoor: true },
  { name: "Walk a full loop around campus", description: "Go a way you don't take to class.", time: "1 hour", energy: ["medium"], outdoor: true },
  { name: "Go for a run around campus", description: "Run past as many landmarks as you can.", time: "1 hour", energy: ["high"], outdoor: true },
  { name: "Have a picnic on Slayter Hill", description: "Pick up food first and bring a blanket.", time: "An afternoon", energy: ["low", "medium"], outdoor: true },
];
