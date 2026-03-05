const RAWG_KEY = "e5ff0a2f899447a3b93440e4c715bf75";

const gameData = [
  { name: "Cyberpunk 2077",          price: "$29.99",  stores: "Steam, GOG, Epic Games" },
  { name: "Elden Ring",              price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "GTA V",                   price: "$29.99",  stores: "Steam, Epic Games, Rockstar Store, PlayStation Store, Xbox Store" },
  { name: "Red Dead Redemption 2",   price: "$39.99",  stores: "Steam, Rockstar Store, PlayStation Store, Xbox Store" },
  { name: "Minecraft",               price: "$26.95",  stores: "Minecraft.net, Xbox Store" },
  { name: "Fortnite",                price: "Free",    stores: "Epic Games, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Call of Duty MW3",        price: "$69.99",  stores: "Steam, Battle.net, PlayStation Store, Xbox Store" },
  { name: "Warzone",                 price: "Free",    stores: "Steam, Battle.net, PlayStation Store, Xbox Store" },
  { name: "Apex Legends",            price: "Free",    stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Valorant",                price: "Free",    stores: "Riot Games (PC only)" },
  { name: "CS2",                     price: "Free",    stores: "Steam" },
  { name: "Dota 2",                  price: "Free",    stores: "Steam" },
  { name: "League of Legends",       price: "Free",    stores: "Riot Games (PC only)" },
  { name: "God of War",              price: "$39.99",  stores: "Steam, PlayStation Store" },
  { name: "The Witcher 3",           price: "$39.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store" },
  { name: "Skyrim",                  price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Hogwarts Legacy",         price: "$49.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Starfield",               price: "$69.99",  stores: "Steam, Xbox Store (PC Game Pass)" },
  { name: "Baldur's Gate 3",         price: "$59.99",  stores: "Steam, GOG, PlayStation Store" },
  { name: "Spider-Man 2",            price: "$69.99",  stores: "PlayStation Store (PS5 exclusive)" },
  { name: "Assassin's Creed Valhalla", price: "$39.99", stores: "Ubisoft Store, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Far Cry 6",               price: "$39.99",  stores: "Ubisoft Store, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Resident Evil 4",         price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "FIFA 24",                 price: "$39.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "NBA 2K24",                price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Rocket League",           price: "Free",    stores: "Epic Games, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Terraria",                price: "$9.99",   stores: "Steam, GOG, PlayStation Store, Xbox Store" },
  { name: "Among Us",                price: "Free",    stores: "Steam, iOS, Android, Nintendo Switch" },
  { name: "Fall Guys",               price: "Free",    stores: "Epic Games, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Destiny 2",               price: "Free",    stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Battlefield 2042",        price: "$29.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Monster Hunter World",    price: "$29.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Forza Horizon 5",         price: "$59.99",  stores: "Steam, Xbox Store, PC Game Pass" },
  { name: "Gran Turismo 7",          price: "$59.99",  stores: "PlayStation Store (PS4/PS5)" },
  { name: "Dark Souls 3",            price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Bloodborne",              price: "$19.99",  stores: "PlayStation Store (PS4 exclusive)" },
  { name: "Sekiro",                  price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Hades",                   price: "$24.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Dead Cells",              price: "$24.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Cuphead",                 price: "$19.99",  stores: "Steam, Xbox Store, Nintendo Switch, PlayStation Store" },
  { name: "Halo Infinite",           price: "Free",    stores: "Steam, Xbox Store, PC Game Pass" },
  { name: "Overwatch 2",             price: "Free",    stores: "Battle.net, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "The Sims 4",              price: "Free",    stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Subnautica",              price: "$29.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Ark Survival",            price: "$19.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "No Man's Sky",            price: "$59.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store" },
  { name: "Rust",                    price: "$39.99",  stores: "Steam" },
  { name: "DayZ",                    price: "$44.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Payday 3",                price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Watch Dogs Legion",       price: "$29.99",  stores: "Ubisoft Store, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Control",                 price: "$29.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Alan Wake 2",             price: "$49.99",  stores: "Epic Games, PlayStation Store, Xbox Store" },
  { name: "Dying Light 2",           price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "The Last of Us",          price: "$49.99",  stores: "Steam, PlayStation Store" },
  { name: "Uncharted 4",             price: "$49.99",  stores: "Steam, PlayStation Store" },
  { name: "Ghost of Tsushima",       price: "$49.99",  stores: "Steam, PlayStation Store" },
  { name: "Mass Effect",             price: "$39.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Dragon Age Inquisition",  price: "$19.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Persona 5",               price: "$39.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Final Fantasy XV",        price: "$24.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Kingdom Hearts 3",        price: "$29.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Diablo 4",                price: "$39.99",  stores: "Battle.net, PlayStation Store, Xbox Store" },
  { name: "Borderlands 3",           price: "$29.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Fallout 4",               price: "$19.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store" },
  { name: "Outer Worlds",            price: "$39.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Cities Skylines",         price: "$29.99",  stores: "Steam, Xbox Store, PlayStation Store" },
  { name: "SimCity",                 price: "$19.99",  stores: "EA App" },
  { name: "Planet Zoo",              price: "$39.99",  stores: "Steam" },
  { name: "Planet Coaster",          price: "$44.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Kerbal Space Program",    price: "$39.99",  stores: "Steam, GOG" },
  { name: "Stardew Valley",          price: "$14.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Slay the Spire",          price: "$24.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Hollow Knight",           price: "$14.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Undertale",               price: "$9.99",   stores: "Steam, GOG, PlayStation Store, Nintendo Switch" },
  { name: "Inside",                  price: "$19.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Limbo",                   price: "$9.99",   stores: "Steam, GOG, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "It Takes Two",            price: "$39.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "A Way Out",               price: "$29.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Phasmophobia",            price: "$13.99",  stores: "Steam" },
  { name: "Lethal Company",          price: "$9.99",   stores: "Steam" },
  { name: "Genshin Impact",          price: "Free",    stores: "HoYoverse, PlayStation Store, iOS, Android" },
  { name: "PUBG",                    price: "Free",    stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "The Division 2",          price: "$9.99",   stores: "Ubisoft Store, Steam, PlayStation Store, Xbox Store" },
  { name: "Anthem",                  price: "$9.99",   stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Titanfall 2",             price: "$9.99",   stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "Metro Exodus",            price: "$29.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Far Cry 5",               price: "$29.99",  stores: "Ubisoft Store, Steam, PlayStation Store, Xbox Store" },
  { name: "Hitman 3",                price: "$39.99",  stores: "Steam, Epic Games, PlayStation Store, Xbox Store" },
  { name: "Tomb Raider",             price: "$19.99",  stores: "Steam, GOG, PlayStation Store, Xbox Store" },
  { name: "Just Cause 4",            price: "$19.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Mortal Kombat 1",         price: "$49.99",  stores: "Steam, PlayStation Store, Xbox Store, Nintendo Switch" },
  { name: "Tekken 8",                price: "$59.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Street Fighter 6",        price: "$49.99",  stores: "Steam, PlayStation Store, Xbox Store" },
  { name: "Need for Speed Heat",     price: "$19.99",  stores: "Steam, EA App, PlayStation Store, Xbox Store" },
  { name: "The Crew 2",              price: "$19.99",  stores: "Ubisoft Store, PlayStation Store, Xbox Store" }
];

const gameStores = {
    "Cyberpunk 2077": "https://store.steampowered.com/app/1091500/",
    "Elden Ring": "https://store.steampowered.com/app/1245620/",
    "GTA V": "https://store.rockstargames.com/game/buy-grand-theft-auto-v",
    "Red Dead Redemption 2": "https://store.steampowered.com/app/1174180/",
    "Minecraft": "https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc",
    "Fortnite": "https://www.epicgames.com/fortnite/en-US/home",
    "Call of Duty MW3": "https://store.steampowered.com/app/2519060/",
    "Warzone": "https://store.steampowered.com/app/2619580/",
    "Apex Legends": "https://store.steampowered.com/app/1172470/",
    "Valorant": "https://playvalorant.com/en-us/",
    "CS2": "https://store.steampowered.com/app/730/",
    "Dota 2": "https://store.steampowered.com/app/570/",
    "League of Legends": "https://signup.leagueoflegends.com/en-us/signup/redownload",
    "God of War": "https://store.steampowered.com/app/1593500/",
    "The Witcher 3": "https://store.steampowered.com/app/292030/",
    "Skyrim": "https://store.steampowered.com/app/489830/",
    "Hogwarts Legacy": "https://store.steampowered.com/app/990080/",
    "Starfield": "https://store.steampowered.com/app/1716740/",
    "Baldur's Gate 3": "https://store.steampowered.com/app/1086940/",
    "Spider-Man 2": "https://store.playstation.com/en-us/concept/10004388",
    "Assassin's Creed Valhalla": "https://store.ubisoft.com/us/assassins-creed-valhalla",
    "Far Cry 6": "https://store.ubisoft.com/us/far-cry-6",
    "Resident Evil 4": "https://store.steampowered.com/app/2050650/",
    "FIFA 24": "https://store.steampowered.com/app/2195250/",
    "NBA 2K24": "https://store.steampowered.com/app/2338770/",
    "Rocket League": "https://store.steampowered.com/app/252950/",
    "Terraria": "https://store.steampowered.com/app/105600/",
    "Among Us": "https://store.steampowered.com/app/945360/",
    "Fall Guys": "https://store.steampowered.com/app/1097150/",
    "Destiny 2": "https://store.steampowered.com/app/1085660/",
    "Battlefield 2042": "https://store.steampowered.com/app/1517290/",
    "Monster Hunter World": "https://store.steampowered.com/app/582010/",
    "Forza Horizon 5": "https://www.xbox.com/en-US/games/store/forza-horizon-5/9NKX70BBCDRN",
    "Gran Turismo 7": "https://store.playstation.com/en-us/concept/233455217",
    "Dark Souls 3": "https://store.steampowered.com/app/374320/",
    "Bloodborne": "https://store.playstation.com/en-us/product/UP9000-CUSA00207_00-BLOODBORNE0000EU",
    "Sekiro": "https://store.steampowered.com/app/814380/",
    "Hades": "https://store.steampowered.com/app/1145360/",
    "Dead Cells": "https://store.steampowered.com/app/588650/",
    "Cuphead": "https://store.steampowered.com/app/268910/",
    "Halo Infinite": "https://store.steampowered.com/app/1240440/",
    "Overwatch 2": "https://overwatch.blizzard.com/en-us/",
    "The Sims 4": "https://store.steampowered.com/app/1222670/",
    "Subnautica": "https://store.steampowered.com/app/264710/",
    "Ark Survival": "https://store.steampowered.com/app/346110/",
    "No Man's Sky": "https://store.steampowered.com/app/496920/",
    "Rust": "https://store.steampowered.com/app/252490/",
    "DayZ": "https://store.steampowered.com/app/221100/",
    "Payday 3": "https://store.steampowered.com/app/1272080/",
    "Watch Dogs Legion": "https://store.ubisoft.com/us/watch-dogs-legion",
    "Control": "https://store.steampowered.com/app/870780/",
    "Alan Wake 2": "https://store.epicgames.com/en-US/p/alan-wake-2",
    "Dying Light 2": "https://store.steampowered.com/app/534380/",
    "The Last of Us": "https://store.steampowered.com/app/1888930/",
    "Uncharted 4": "https://store.steampowered.com/app/1659420/",
    "Ghost of Tsushima": "https://store.steampowered.com/app/2215430/",
    "Mass Effect": "https://store.steampowered.com/app/1328670/",
    "Dragon Age Inquisition": "https://store.steampowered.com/app/1222690/",
    "Persona 5": "https://store.steampowered.com/app/1687950/",
    "Final Fantasy XV": "https://store.steampowered.com/app/637650/",
    "Kingdom Hearts 3": "https://store.steampowered.com/app/997772/",
    "Diablo 4": "https://us.battle.net/shop/en/product/diablo4",
    "Borderlands 3": "https://store.steampowered.com/app/397540/",
    "Fallout 4": "https://store.steampowered.com/app/377160/",
    "Outer Worlds": "https://store.steampowered.com/app/673950/",
    "Cities Skylines": "https://store.steampowered.com/app/255710/",
    "SimCity": "https://www.ea.com/games/simcity",
    "Planet Zoo": "https://store.steampowered.com/app/703080/",
    "Planet Coaster": "https://store.steampowered.com/app/493340/",
    "Kerbal Space Program": "https://store.steampowered.com/app/220200/",
    "Stardew Valley": "https://store.steampowered.com/app/413150/",
    "Slay the Spire": "https://store.steampowered.com/app/646570/",
    "Hollow Knight": "https://store.steampowered.com/app/367520/",
    "Undertale": "https://store.steampowered.com/app/391540/",
    "Inside": "https://store.steampowered.com/app/304430/",
    "Limbo": "https://store.steampowered.com/app/48000/",
    "It Takes Two": "https://store.steampowered.com/app/1426210/",
    "A Way Out": "https://store.steampowered.com/app/1222700/",
    "Phasmophobia": "https://store.steampowered.com/app/739630/",
    "Lethal Company": "https://store.steampowered.com/app/1966720/",
    "Genshin Impact": "https://genshin.hoyoverse.com/en/download",
    "PUBG": "https://store.steampowered.com/app/578080/",
    "The Division 2": "https://store.ubisoft.com/us/tom-clancys-the-division-2",
    "Anthem": "https://store.steampowered.com/app/1222730/",
    "Titanfall 2": "https://store.steampowered.com/app/1237970/",
    "Metro Exodus": "https://store.steampowered.com/app/412020/",
    "Far Cry 5": "https://store.ubisoft.com/us/far-cry-5",
    "Hitman 3": "https://store.steampowered.com/app/1659040/",
    "Tomb Raider": "https://store.steampowered.com/app/203160/",
    "Just Cause 4": "https://store.steampowered.com/app/517630/",
    "Mortal Kombat 1": "https://store.steampowered.com/app/1971870/",
    "Tekken 8": "https://store.steampowered.com/app/1778820/",
    "Street Fighter 6": "https://store.steampowered.com/app/1794960/",
    "Need for Speed Heat": "https://store.steampowered.com/app/1222680/",
    "The Crew 2": "https://store.ubisoft.com/us/the-crew-2"
};

const imageCache = {};

async function getGameImage(name) {
    if (imageCache[name]) return imageCache[name];
    try {
        const res = await fetch(`https://api.rawg.io/api/games?key=${RAWG_KEY}&search=${encodeURIComponent(name)}&page_size=1`);
        const data = await res.json();
        const img = data.results?.[0]?.background_image || "";
        imageCache[name] = img;
        return img;
    } catch {
        return "";
    }
}


function getPriceColor(price) {
    return price === "Free" ? "text-green-400" : "text-blue-400";
}

function createGameCard(game) {
    const card = document.createElement("div");
    card.className = "bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition";
    const priceColor = getPriceColor(game.price);
    card.innerHTML = `
        <div class="relative w-full h-48 bg-gray-700">
            <img src=""
                 data-name="${game.name}"
                 class="game-img w-full h-48 object-cover opacity-0 transition-opacity duration-700 absolute inset-0">
            <div class="loading-placeholder w-full h-full flex items-center justify-center">
                <span class="text-gray-500 text-xs">Loading image...</span>
            </div>
        </div>
        <div class="p-4">
            <h2 class="text-lg font-bold mb-1">${game.name}</h2>
            <p class="${priceColor} font-bold text-xl mb-3">${game.price}</p>
            <a href="${gameStores[game.name] || '#'}"
               target="_blank"
               class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded inline-block transition">
               Find Store
            </a>
            <p class="text-gray-400 text-sm mt-3">📥 <span class="text-gray-300">Available on:</span></p>
            <p class="text-white text-sm font-semibold">${game.stores}</p>
        </div>
    `;
    return card;
}

async function renderGames(list, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    list.forEach(game => container.appendChild(createGameCard(game)));

    const imgs = container.querySelectorAll(".game-img");
    imgs.forEach(img => {
        const name = img.getAttribute("data-name");
        getGameImage(name).then(src => {
            if (src) {
                img.src = src;
                img.onload = () => {
                    img.classList.remove("opacity-0");
                    const placeholder = img.nextElementSibling;
                    if (placeholder) placeholder.style.display = "none";
                };
            }
        });
    });
}

function navigate(section) {
    document.getElementById("games").classList.add("hidden");
    document.getElementById("search").classList.add("hidden");
    document.getElementById("support").classList.add("hidden");
    document.getElementById(section).classList.remove("hidden");
    if (section === "games") renderGames(gameData, "game-container");
}

document.getElementById("searchInput").addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const filtered = gameData.filter(g => g.name.toLowerCase().includes(query));
    renderGames(filtered, "search-results");
});

window.onload = () => renderGames(gameData, "game-container");