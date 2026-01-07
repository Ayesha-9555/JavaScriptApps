//Async Await logic
const movieRating = () => {
  return new Promise((resolve, reject) => {
    let rating = 3;
    if (rating > 4) {
      resolve("Good movie");
    } else {
      resolve("Waste of time");
    }
  });
};
//How to call promise with async await
const movieResult = async () => {
  try {
    const res = await movieRating();
    console.log(res);
  } catch (err) {
    console.log(err);
  }
};
movieResult();
