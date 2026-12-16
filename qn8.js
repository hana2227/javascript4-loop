

for (let i = 1; i <= 10; i++) {
  let units = Math.floor(Math.random() * 100) + 1; 
  let bill;

  if (units <= 30) {
    bill = units * 10;
  } else if ( units > 30 && units <= 60) {
    bill = units * 15;
  } else {
    bill = units * 20;
  }

  console.log("Customer " + i + " - Units: " + units + ", Bill: Rs. " + bill);
}