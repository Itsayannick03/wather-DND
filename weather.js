
// ===== consts =====
const WEATHER_HELP = "Weather Generator | Usage: !weather [season] [days] [public] | Description: Generates randomized daily weather based on the chosen season. Each day is rolled independently and may include mechanical effects and flavor text. | Seasons: summer, fall, winter, spring | Arguments: season (optional, default: summer), days (optional positive integer, default: 1), public (optional flag to show weather to players). | Examples: !weather | !weather winter | !weather fall 5 | !weather spring 3 public | Notes: Weather is rolled separately for each day. Some weather types include additional random effects such as wind direction.";


const thunderstorm = {
            min: 1,
            max: 1,
            name: "Thunderstorm",
            emoji: "🌩️",
            description: "Lightning flashes and thunder crashes. All creatures are partially obscured if they are more than 20 feet from you. If you travel for 4 or more hours during a Thunderstorm, roll a d20. On a 1, you are struck by a lightning bolt dealing 3d12 lightning damage. Lightning and Thunder damage rolls have a +2. Also has the effect of Rain, High Winds, and Heavy Clouds.",
            flavor: "Dark clouds roll in as thunder shakes the sky. Rain lashes down in sheets while lightning splits the horizon."
}

const rain = {
            min: 2,
            max: 5,
            name: "Rain",
            emoji: "🌧️",
            description: "Unpleasant to travel in. If you have wagons, your travel pace is slowed by half. If you attempt to take a long rest without cover, you must make a DC 12 Constitution saving throw to gain the benefits of a long rest. All fire damage rolls have a −2. Also has the effect of Heavy Clouds.",
            flavor: "A steady rain soaks the land, turning roads slick and spirits damp."

}

const light_clouds = 
{
            min: 6,
            max: 30,
            name: "Light Clouds",
            emoji: "🌥️",
            description: "The sky is dotted with drifting clouds. No mechanical effects are applied.",
            flavor: "Soft clouds drift lazily overhead, offering brief moments of shade from the sun."
}

const clear_skies = 
{
            min: 31,
            max: 80,
            name: "Clear Skies",
            emoji: "☀️",
            description: "Clear skies and bright light during the day, with a clear view of the stars and moon at night. No modifiers are added to play.",
            flavor: "The sun shines brightly in a clear sky, and the day passes without hindrance."
}

const high_winds =
{
            min: 81,
            max: 85,
            name: "High Winds",
            emoji: "💨",
            description: "Turbulent gusts sweep across the land. Select a wind direction or roll a d4. Flying creatures gain +10 ft movement when moving with the wind and −10 ft when moving against it. All ranged weapon attacks suffer −2 to attack rolls, and their range is halved when shooting into the wind.",
            flavor: "Strong winds howl across the terrain, tugging at cloaks and making every step feel uncertain.",
            direction: ""
}

const scorching_heat = 
{
            min: 86,
            max: 99,
            name: "Scorching Heat",
            emoji: "🔥",
            description: "Blistering heat makes travel exhausting. Creatures traveling during daylight hours require twice the normal water. Creatures that travel for 4 or more hours or perform heavy activity for 1 or more hour must succeed on a DC 10 Constitution saving throw or gain one level of exhaustion. All fire damage rolls gain +2. All cold damage rolls suffer −2.",
            flavor: "The sun beats down relentlessly, turning the air thick and oppressive."
}

const strange_phenomena =
{
            min: 100,
            max: 100,
            name: "Strange Phenomena",
            emoji: "☄️",
            description: "Something rare and unnatural occurs. Roll or choose a strange phenomenon such as ashfall, strange lights, meteor showers, or a wild magic storm. Effects vary widely and may have dramatic consequences.",
            flavor: "The world feels… wrong. The sky shifts in unsettling ways, and something unnatural stirs in the air."
}

const snow = {
    min: 1,
    max: 10,
    description: "Unpleasant to travel in. All travel speed is halved. If snow occurs for two days in row, all terrain is difficult terrain and wagon travel is impossible until one day without snow passes. Also has the the effect of Heavy Clouds and Freezing Cold. Replace with Rain when in climates without snow. If you attempt to take a long rest without cover and heat, you must make a DC 15 Constitution saving throw gain the benefits for a long rest. If you fail by 5 or more, you gain an additional level of Exhaustion. All cold damage rolls have a +2. The sky is blocked. High flying aerial creatures have total cover, and outdoor light does not count as sunlight (for the purposes of sunlight sensitivity and similar traits). Checks using Navigation Tools to determine your location based on celestial observation are made with disadvantage.",
    emoji: "❄️",
    flavor: "Let it snow",
    name: "snow"
}

const snow_rain = {
    min: 3,
    max: 10,
    name: "snow/rain"
}

const heavy_clouds = {
    min: 11,
    max: 20,
    name: "heavy clouds",
    description: "The sky is blocked. High flying aerial creatures have total cover, and outdoor light does not count as sunlight (for the purposes of sunlight sensitivity and similar traits). Checks using Navigation Tools to determine your location based on celestial observation are made with disadvantage.",
    flavor: "many clouds",
    emoji: "☁️"
}

const freezing_cold = {
    min: 1,
    max: 1,
    name: "Freezing Cold",
    emoji: "🥶",
    description: "The cold is biting and dangerous. Creatures traveling for 4 or more hours or performing heavy activity for 1 or more hour must succeed on a DC 10 Constitution saving throw or gain one level of exhaustion. Creatures without cold-weather gear or a source of heat make this save with disadvantage. All cold damage rolls gain +2. All fire damage rolls suffer −2.",
    flavor: "Your breath hangs in the air like smoke, and even metal feels painful to touch."
};

const blizzard = {
    min: 1,
    max: 1,
    name: "Blizzard",
    emoji: "🌨️",
    description: "A violent snowstorm rages. All travel speed is halved. Visibility is severely limited: creatures more than 20 feet away are heavily obscured, and ranged weapon attacks are made with disadvantage. Flying creatures gain +10 ft movement when moving with the wind and −10 ft when moving against it; ranged weapon attacks suffer −2 to hit and have half range when firing into the wind. The sky is blocked: outdoor light does not count as sunlight, and celestial navigation checks are made with disadvantage. If you attempt to take a long rest without cover and heat, you must make a DC 15 Constitution saving throw to gain the benefits of a long rest; if you fail by 5 or more, you gain an additional level of exhaustion. All cold damage rolls gain +2 and all fire damage rolls suffer −2. If the blizzard lasts two days in a row, all terrain becomes difficult terrain and wagon travel is impossible until one day without heavy snow passes.",
    flavor: "The world disappears behind swirling white. Wind screams through every crack, and the cold feels alive."
};

const heavy_rain = {
    min: 1,
    max: 1,
    name: "Heavy Rain",
    emoji: "🌧️",
    description: "Rain pours down in relentless sheets. All normal rain effects apply: wagons move at half speed, attempting a long rest without shelter requires a DC 12 Constitution saving throw to gain its benefits, and all fire damage rolls suffer −2. In addition, visibility is reduced: creatures more than 60 feet away are lightly obscured. Checks made to track creatures or navigate difficult terrain are made with disadvantage.",
    flavor: "The rain hammers the ground without mercy, turning paths into rivers and drowning out all but the loudest sounds."
};



const seasons = {
    summer: [ 
        thunderstorm, 
        rain, 
        light_clouds, 
        clear_skies, 
        high_winds, 
        scorching_heat
    ],
    fall: [
    { ...thunderstorm, min: 1, max: 2 },
    { ...snow_rain, min: 3, max: 10 },
    { ...heavy_clouds, min: 11, max: 20 },
    { ...light_clouds, min: 21, max: 50 },
    { ...clear_skies, min: 51, max: 70 },
    { ...high_winds, min: 71, max: 90 },
    { ...scorching_heat, min: 91, max: 99 },
    { ...strange_phenomena, min: 100, max: 100 }
    ],
     winter: [
        { ...blizzard,         min: 1,  max: 1  },
        { ...snow,             min: 2,  max: 20 },
        { ...freezing_cold,    min: 21, max: 30 },
        { ...heavy_clouds,     min: 31, max: 40 },
        { ...light_clouds,     min: 41, max: 60 },
        { ...clear_skies,      min: 61, max: 90 },
        { ...strange_phenomena,min: 100,max: 100 }
    ],
     spring: [
        { ...thunderstorm,     min: 1,  max: 2  },
        { ...heavy_rain,       min: 3,  max: 5 },
        { ...rain,             min: 6, max: 20 },
        { ...light_clouds,     min: 21, max: 50 },
        { ...clear_skies,      min: 51, max: 80 },
        { ...high_winds,       min: 81, max: 90 },
        { ...scorching_heat,   min: 91, max: 99 },
        { ...strange_phenomena,min: 100,max: 100 }
    ]

};


// ===== helpers =====
const rollDie = (dieSize) =>
    Math.floor(Math.random() * (dieSize) + 1)

const generateWeather = (seasonName, days) => {
    output = []
    var tempMax
    var tempMin
    var idx

    const season = seasons[seasonName];
    if (!season) 
    {
        throw new Error(`Unknown season: ${seasonName}`);
    }

    for(i = 0; i < days; i++)
    {
        var roll = rollDie(100);
        if(i != 0)
        {
            if(roll > tempMax)
            {
                if(idx === season.length - 1)
                    weath = season[idx]
                else
                {
                    weath = season[idx+1]
                    idx = idx + 1
                }
                    

            }

            if(roll < tempMin)
            {
                if(idx === 0)
                    weath = season[0]
                else
                {
                    weath = season[idx - 1]
                    idx = idx - 1
                }
                    
            }

            else
            {
                weath = season[idx]
            }
        }
        else
            var weath = season.find(w => roll >= w.min && roll <= w.max);

        if (weath.name == "High Winds")
        {
            var direction_roll = rollDie(4)
            switch (direction_roll) {
                case 1:
                    weath.direction = "North"
                    break;
                case 2:
                    weath.direction = "East"
                    break;
                case 3:
                    weath.direction = "South"
                    break;
                case 4:
                    weath.direction = "West"
                    break;
                default:
                    weath.direction = "North"
                    break;
            }
            
        }

        if(weath.name == "snow/rain")
        {
            roll = rollDie(2)
            switch (roll) {
                case 1:
                    weth = snow
                    break;
                case 2:
                    weth = rain
                default:
                    break;
            }
        }

        tempMax = weath.max
        tempMin = weath.min
        idx = season.findIndex(x => x.name === weath.name)
        output.push(weath)
    }
    

    return output
};


// ===== main =====
on("ready", () => {
    log("Weather script loaded");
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

    var season = "summer"
    var days = 1
    var public = false
    var help = false

    if (command === "!weather") {
        if (args.length != 0) {
            
            if(args.includes("-help"))
            {
                    sendChat(
                    "Weather", 
                    (public ? "" : "/w gm ") +
                    "<div style=\"border: 1px solid #6b7280; background-color: #f9fafb; padding: 8px; border-radius: 6px; width: 95%; font-size: 13px;\">" +
                        "<div style=\"color: #000000; font-weight: bold; font-size: 14px; margin-bottom: 4px;\">" +
                        
                            "<div style=\"color: #374151;\">" +
                                WEATHER_HELP +
                            "</div>" +
                        "</div>" +
            
                    "</div>"
                );
                return;
            }
                
            else
            {
                if(seasons[args[0]])
                    season = args[0]

                if(Number.isInteger(parseInt(args[1], 10)))
                    days = parseInt(args[1], 10);
                if (args.includes("public"))
                    public = true
            }

        } 
        if(help == false)
        {
            var weather_array = generateWeather(season, days)

            for(i = 1; i <= days; i++)
            {
                var weather = weather_array[i-1]
                sendChat(
                    "Weather", 
                    (public ? "" : "/w gm ") +
                    "<div style=\"border: 1px solid #6b7280; background-color: #f9fafb; padding: 8px; border-radius: 6px; width: 95%; font-size: 13px;\">" +
                        "<div style=\"color: #000000; font-weight: bold; font-size: 14px; margin-bottom: 4px;\">" +
                         "day " + String(i) + ": " +
                            "<span class=\"showtip\" title=\"" + weather.description + "\">" +
                                weather.name + weather.emoji +
                            "</span>"+
                        "</div>" +
                        "<div style=\"color: #374151;\">" +
                        weather.flavor +
                        "</div>" +
                    "</div>"
                );
            }
        }
      
        


       
    }
});