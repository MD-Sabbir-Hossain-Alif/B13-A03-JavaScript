//* Problem - 1 Solution:
//  TODO: New Price for Eid Sale

function newPrice(currentPrice, discount) {
    //here i check all conditions
    if(typeof currentPrice === "number" && typeof discount === "number" && discount >= 0 && discount <= 100) {
        const totaldiscount = (currentPrice * discount) / 100;
        const newPrice = currentPrice - totaldiscount;
        
        return newPrice.toFixed(3);
    }
    return "Invalid";
}