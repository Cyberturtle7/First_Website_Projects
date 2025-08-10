const promt = PromptSync();

class Entity{
    constructor(name, health){
        this._name = name;
        this._health = health;
        this._position = 0;
    }
}

    class LivingEntity extends Entity{
        constructor(name,health, speed, damage){
            super(name, health)
            this._speed = speed;
            this._damage = damage
    }
    attack(target){
        target._health -= this._damage;
        console.log(`${this._name} damaged ${target._name} which has now ${target._health} healthpoints.`)
    }}

        class Player extends LivingEntity{
            constructor(name,health,speed, damage){
                super(name, health,speed,damage)
                this._inventory = [];
        }

        }

        class Monster extends LivingEntity{
            constructor(name,health,speed, damage, lightlevel){
                super(name, health, speed,damage)
                this._lightlevel = lightlevel
                this._position = -5
            }}

const steve = new Player("Steve", 20, 2, 1)
const zombie = new Monster("Zombie", 20, 1, 3, 7)


while(alive){
    
}
console.log(steve.attack(zombie))

// function reverseString(string) {
//     let newString = '';
//     for (let i = 0; i < string.length; i++) {
//         newString = string[i] + newString;
//     }
//     return newString;
// }

// function isPalindrome(string){
//     for (i = 0; i < string.length; i++){
//         if (String(string[i]) !== String(string[string.length-(i + 1)])){
//             return false;
//         }
//     }
//     return true;
// }

// function findUnique(array){
    
//     for (i = 0; i < array.length; i++){
//         let counter = 0;
//         for (j = 0; j < array.length; j++){
//             if (array[i] !== array[j]){
//                 counter++;
//                 if (counter === array.length-1){
//                     return Number(array[i])
//                 }
//             }
//         }
//     }
// }

// console.log(findUnique([3, 3, 2, 2, 1]))
// //console.log(isPalindrome("maam"))