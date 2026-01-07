//bind method
const movieInfo = {
  movieDetails: function () {
    return this.heroName + " " + this.villianName;
  },
};
const pushpa = {
  heroName: "Allu Arjun",
  villianName: "Fahad fassil",
};
let movie = movieInfo.movieDetails.bind(pushpa);
console.log(movie());
