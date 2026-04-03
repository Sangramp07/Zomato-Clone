const restaurant=[];
const images=["first","second","third","forth","fifth","sixth","seventh","eighth","nineth","tenth" ]
const rest_name = [
  "Spice Garden",
  "Urban Tandoor",
  "The Food Factory",
  "Golden Spoon",
  "Royal Biryani House",
  "The Hungry Fork",
  "Taste of India",
  "Ocean Delight",
  "The Curry Palace",
  "Midnight Munchies",
  "Green Leaf Café",
  "The Grill Station",
  "Blue Lagoon Bistro",
  "Desi Flavors",
  "Saffron Kitchen",
  "City Lights Diner",
  "Flame & Feast",
  "The Rustic Plate",
  "Bombay Bites",
  "Sunset Bar & Grill"
];
const foodTypes = [
  "Pizza",
  "Burger",
  "Biryani",
  "Pasta",
  "Sushi",
  "Fried Rice",
  "Sandwich",
  "Ice Cream",
  "Noodles",
  "Tacos"
];
const Locations = [
  "Shivajinagar",
  "Kothrud",
  "Hinjewadi",
  "Viman Nagar",
  "Koregaon Park",
  "Baner",
  "Wakad",
  "Hadapsar",
  "Aundh",
  "Camp"
];
for(let i=0; i<100;i++){
    const obj = {};
    obj["image"]=images[Math.floor(Math.random()*10)]
    obj["name"]=rest_name[Math.floor(Math.random()*20)]
    obj["rating"]=Math.floor(Math.random()*5+1);
    obj["foodTypes"]=foodTypes[Math.floor(Math.random()*10)]
    obj["price_fpr_two"]=Math.floor(Math.random()*2401+100);
    obj["locations"]=Locations[Math.floor(Math.random()*10)];
    obj["distance_from_customer_house"]=(Math.random()*10+1).toFixed(1);
    obj["offers"]=Math.floor(Math.random()*30)
    obj["alcohol"]=Math.random()>0.7
    obj["restaurant_open_time"]=Math.floor(Math.random()*24);
    obj["restaurant_close_time"]=(obj["restaurant_open_time"]+12)%24
    
    restaurant.push(obj)
}   
const fs = require("fs");

fs.writeFileSync(
  "restaurants.json",
  JSON.stringify(restaurant, null, 2)
);
//array is converted into json file
console.log("JSON file created successfully!");
