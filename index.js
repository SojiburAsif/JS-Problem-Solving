const Ludu = (max, min) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(Ludu(6, 1));


const  students = ["Anik", "Badhon", "Chayan", "Dihan", "Emon" , "Asif"];

console.log(students.sort());

const  roll = [1, 2, 3, 4, 5, 6];

const maxRoll= (roll)=>{
    return  roll.sort((a,b)=> a-b);

}
console.log(maxRoll(roll));