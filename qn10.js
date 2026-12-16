
for (let i = 1; i <= 10; i++) {
  let amount = Math.floor(Math.random() * 60001); 

  if (amount === 0) {
    console.log("Transaction " + i + ": Rs. " + amount + "  Invalid Amount");
  } 

  else if (amount <= 50000) {
    console.log("Transaction " + i + ": Rs. " + amount + "  Withdrawal Allowed");
  } 

  else {
    console.log("Transaction " + i + ": Rs. " + amount + "  Limit Exceeded");
  }
}