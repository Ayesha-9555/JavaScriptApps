//promises chaining
const bookTicket = () => {
  return new Promise((resolve, reject) => {
    resolve("Book_ticket  ");
  });
};
const popcorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Buy_Popcorn ");
  });
};
const coke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "Get_coke ");
  });
};
bookTicket()
  .then((result) => {
    return popcorn(result);
  })
  .then((result) => {
    return coke(result);
  })
  .then((result) => {
    console.log("Wanna to go movie: " + result);
  })
  .catch((err) => {
    console.log(error);
  });
