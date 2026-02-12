
// ===== consts =====
const thunder_description = "Lightning flashes and thunder crashes. All creatures are partially obscured if they are more than 20 feet from you. If you travel for 4 or more hours during a Thunderstorm, roll a d20. On a 1, you are struck by a lightning bolt dealing 3d12 lightning damage. Lightning and Thunder damage rolls have a +2. Also has the effect of Rain, High Winds, Heavy Clouds."
const rain_description = "Unpleasant to travel in. If you have wagons, your travel pace is slowed by half. If you attempt to take a long rest without cover, you must make a DC 12 Constitution saving throw gain the benefits for a long rest. All fire damage rolls have a –2. Also has the effect of Heavy Clouds."


const seasons = {
    summer: [
        {
            min: 1,
            max: 1,
            name: "Thunderstorm",
            emoji: "🌩️",
            description: "Lightning flashes and thunder crashes. All creatures are partially obscured if they are more than 20 feet from you. If you travel for 4 or more hours during a Thunderstorm, roll a d20. On a 1, you are struck by a lightning bolt dealing 3d12 lightning damage. Lightning and Thunder damage rolls have a +2. Also has the effect of Rain, High Winds, and Heavy Clouds.",
            flavor: "Dark clouds roll in as thunder shakes the sky. Rain lashes down in sheets while lightning splits the horizon."
        },

        {
            min: 2,
            max: 5,
            name: "Rain",
            emoji: "🌧️",
            description: "Unpleasant to travel in. If you have wagons, your travel pace is slowed by half. If you attempt to take a long rest without cover, you must make a DC 12 Constitution saving throw to gain the benefits of a long rest. All fire damage rolls have a −2. Also has the effect of Heavy Clouds.",
            flavor: "A steady rain soaks the land, turning roads slick and spirits damp."
        },

        {
            min: 6,
            max: 30,
            name: "Light Clouds",
            emoji: "🌥️",
            description: "The sky is dotted with drifting clouds. No mechanical effects are applied.",
            flavor: "Soft clouds drift lazily overhead, offering brief moments of shade from the sun."
        },

        {
            min: 31,
            max: 80,
            name: "Clear Skies",
            emoji: "☀️",
            description: "Clear skies and bright light during the day, with a clear view of the stars and moon at night. No modifiers are added to play.",
            flavor: "The sun shines brightly in a clear sky, and the day passes without hindrance."
        },

        {
            min: 81,
            max: 85,
            name: "High Winds",
            emoji: "💨",
            description: "Turbulent gusts sweep across the land. Select a wind direction or roll a d4. Flying creatures gain +10 ft movement when moving with the wind and −10 ft when moving against it. All ranged weapon attacks suffer −2 to attack rolls, and their range is halved when shooting into the wind.",
            flavor: "Strong winds howl across the terrain, tugging at cloaks and making every step feel uncertain."
        },

        {
            min: 86,
            max: 99,
            name: "Scorching Heat",
            emoji: "🔥",
            description: "Blistering heat makes travel exhausting. Creatures traveling during daylight hours require twice the normal water. Creatures that travel for 4 or more hours or perform heavy activity for 1 or more hour must succeed on a DC 10 Constitution saving throw or gain one level of exhaustion. All fire damage rolls gain +2. All cold damage rolls suffer −2.",
            flavor: "The sun beats down relentlessly, turning the air thick and oppressive."
        },

        {
            min: 100,
            max: 100,
            name: "Strange Phenomena",
            emoji: "☄️",
            description: "Something rare and unnatural occurs. Roll or choose a strange phenomenon such as ashfall, strange lights, meteor showers, or a wild magic storm. Effects vary widely and may have dramatic consequences.",
            flavor: "The world feels… wrong. The sky shifts in unsettling ways, and something unnatural stirs in the air."
        }
    ]
};


// ===== helpers =====
const rollDie = (dieSize) =>
    Math.floor(Math.random() * (dieSize) + 1)

const generateWeather = (seasonName) => {
    const roll = rollDie(100);

    const season = seasons[seasonName];
    if (!season) {
        throw new Error(`Unknown season: ${seasonName}`);
    }

    return season.find(w => roll >= w.min && roll <= w.max);
};
    

// ===== main =====
on("ready", () => {
    log("Test script with args loaded");
});

on("chat:message", (msg) => {
    // Only react to API commands
    if (msg.type !== "api") return;

    // Split the message by spaces
    const parts = msg.content.split(" ");

    // The command itself (!test)
    const command = parts[0];

    // Everything after the command is arguments
    const args = parts.slice(1);

    if (command === "!weather") {
        if (args.length === 0) {
            // no arguments, default
            const weather = generateWeather("summer")
            
            sendChat(
  "Weather",
  "/w gm " +
  "<div style=\"border: 1px solid #6b7280; background-color: #f9fafb; padding: 8px; border-radius: 6px; width: 95%; font-size: 13px;\">" +
    "<div style=\"color: #000000; font-weight: bold; font-size: 14px; margin-bottom: 4px;\">" +
      weather.emoji + " Weather: " +
        "<span class=\"showtip\" title=\"" + weather.description + "\">" +
            weather.name +
        "</span>"+
    "</div>" +
    "<div style=\"color: #374151;\">" +
      weather.flavor +
    "</div>" +
  "</div>"
);


        } else {
            sendChat(
                "Test Script",
                "You ran !test with arguments: " + args.join(", ")
            );
        }
    }
});