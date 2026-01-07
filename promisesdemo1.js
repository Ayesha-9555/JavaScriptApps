const bubbleGame = new Promise((resolve, reject) => {
  const number = Math.floor(Math.random() * 10) + 1;
  console.log(number);
  if (number >= 5) {
    resolve("High Socre");
  } else {
    reject("low Score");
  }
});
bubbleGame
  .then((result) => {
    console.log("Random Number:", result);
  })
  .catch((result) => {
    console.log(result);
  });
