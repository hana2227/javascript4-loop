
let count = 0;
let i = 1;

for (i; i <= 200; i++) {
  if (i % 7 === 0) {
    console.log(i);
    
    count++;
  }
}

console.log("Total numbers divisible by 7: " + count);