function getShippingCost(country){

    const chinaShiping = 100;
    const chileShiping = 250;
    const australiaShiping = 170;
    const jamaicaShiping = 120;
    
    
    switch(country){

        case "China":
            return `Shipping to ${country} will cost ${chinaShiping} credits`;
            break;
        
        case "Chile":
            return `Shipping to ${country} will cost ${chileShiping} credits`;
            break;

        case "Australia":
            return `Shipping to ${country} will cost ${australiaShiping} credits`;
            break;

        case "Jamaica":
            return `Shipping to ${country} will cost ${jamaicaShiping} credits`;
            break;

        default:
        
        return "Sorry, there is no delivery to your country";
    }
}

console.log(getShippingCost("Australia")); // "Shipping to Australia will cost 170 credits"
console.log(getShippingCost("Germany")); // "Sorry, there is no delivery to your country"
console.log(getShippingCost("China")); // "Shipping to China will cost 100 credits"
console.log(getShippingCost("Chile")); // "Shipping to Chile will cost 250 credits"
console.log(getShippingCost("Jamaica")); // "Shipping to Jamaica will cost 120 credits"
console.log(getShippingCost("Sweden")); // "Sorry, there is no delivery to your country"
