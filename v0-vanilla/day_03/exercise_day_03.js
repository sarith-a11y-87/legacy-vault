const assets = [
    { id: 1, name: "Colombo Villa", category: "property", value: 2500000, currency: "USD", heir: "Nimal" },
    { id: 2, name: "Toyota Land Cruiser", category: "property", value: 85000, currency: "USD", heir: "Kamal" },
    { id: 3, name: "Stock Portfolio", category: "investments", value: 150000, currency: "USD", heir: "Saman" },
    { id: 4, name: "Government Bonds", category: "investments", value: 75000, currency: "USD", heir: "Nimal" },
    { id: 5, name: "ABC Holdings", category: "business", value: 500000, currency: "USD", heir: "Kamal" },
    { id: 6, name: "Tech Startup", category: "business", value: 300000, currency: "USD", heir: "Saman" },
    { id: 7, name: "Gold Collection", category: "collectibles", value: 45000, currency: "USD", heir: "Nimal" },
    { id: 8, name: "Rare Paintings", category: "collectibles", value: 120000, currency: "USD", heir: "Kamal" }
];


function totalNetWorth(assets) {
    return assets.reduce((total, asset) => {
        return total + asset.value;
    }, 0);
}

function byCategory(assets, category) {
    return assets.filter(asset => asset.category === category);
}

function sortByValue(assets) {
    return [...assets].sort((a, b) => b.value - a.value);
}

function assetNames(assets) {
    return assets.map(asset => asset.name);
}

console.log("Total Net Worth:");
console.log(totalNetWorth(assets));

console.log("Property Assets:");
console.log(byCategory(assets, "property"));

console.log("Investment Assets:");
console.log(byCategory(assets, "investments"));

console.log("Business Assets:");
console.log(byCategory(assets, "business"));

console.log("Collectibles:");
console.log(byCategory(assets, "collectibles"));

console.log("Assets Sorted by Value (Highest to Lowest):");
console.log(sortByValue(assets));

console.log("Asset Names:");
console.log(assetNames(assets));