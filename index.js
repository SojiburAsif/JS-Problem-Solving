const Ludu = (max, min) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(Ludu(6, 1));
