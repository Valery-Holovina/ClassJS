//Class

// 1. функціональний стилб <ES6
/*
let Person = function(){
    console.log("Create")
}

let person = new Person()
*/

//2. стиль класів => class
/*
class className [extends parentClass]{
    constructor(arg1,arg2...){
    properties}
    methods() public,static
    get(),set()
}
*/

//----------------------------

class Person{
    //properties

    #secretCode = 'abd72728lhg' //private
    static counter = 0;//static


    constructor(firstName, lastName){
        this.firstName = firstName || "Ivan";
        this.lastName = lastName || "Ivanov";
        Person.counter++;
        this._protected = 'protected data' // !!!

    }
    #privateMethod2(){
         console.log("This is private method")
    }
    fullName(){ // public method
        alert(`Create person = ${this.firstName}. ${this.lastName}`)
    }

    //static
    static hello(){
        console.log("hello")
    }
    static getCounter(){
        return Person.counter
    }

    get fullNameGet(){
        return this.firstName + ' '+ this.lastName
    }
    set newFullName(value){
        const[firstName, lastName] = value.split(' ');
        if(firstName){
            this.firstName = firstName
        }
        if(lastName){
            this.lastName = lastName
        }

        
    }
}

// //object
// let person = new Person('Arron', 'Warner');
// person.fullName(); //public method
// // Person.hello();
// alert(person.fullNameGet) //get

// person.newFullName = 'Jacks'//set
// alert(person.fullNameGet)

// alert(Person.counter) //static




//----------------------------

//Private
//1. Symbol
const secret = Symbol('secret')
class MyClass{
    constructor(){
        this[secret] = 'private data'
    }
    getSecret(){
        return this[secret]
    }
}

// let obj = new MyClass()
// console.log(obj.getSecret())

//2. WeakMap
//3. #
class MyClass2{
    #secret2 = 'private data 2'
    #privateMethod(){
        console.log("This is private method")
    }
    publicMethod(){
        this.#privateMethod();
        console.log(this.#secret2)
    }
}
// let obj2 = new MyClass2()
// obj2.publicMethod();


//------------
// Inheritance = extends
class Student extends Person{
    constructor(firstName, lastName, subject){
        //first,last names => Person
        super(firstName,lastName) // parent class
        this.subject = subject || 'js'

    }
    //поліморфізм
    fullName(){
        super.fullName();
        alert(`Subject = ${this.subject}`)

    }
}

let student = new Student('Aaron', 'Warner', 'Business')
// student.fullName();

//-------------------------
//JSDoc - documentation

/**
 * What func or class does
 * @param {number} width - width (gets parameter)
 * @returns {number} - returns S
 * 
 * @property {string} names
 * @returns {void}
 * 
 * @example
 * square(4)
 * 
 * @constant
 * @class
 * @constructor
 */
//-------------------------

/**
 * Реалізувати клас PrintMachine
 * @class
 */
class PrintMachine{
    /**
     * налаштування шрифта і тегу для відображення тексту
     * @param {string} tag - тег
     * @param {string} fontSize - розмір шрифта
     * @param {string} color - колір
     * @param {string} familyFont - шрифт
     */

    constructor(tag,fontSize,color,familyFont ){
        this.tag = tag || `p`
        this.fontSize = fontSize || `24pt`
        this.color = color || `black`;
        this.familyFont = familyFont || `Georgia`;
    }
    /**
     * PrintText()
     * приймає текст і друкує його відповідним шрифтом
     * @returns {void}
     * @param {string} text - text to print
     */

    printText(text){
        let el = document.createElement(this.tag);
        el.style.fontSize = this.fontSize;
        el.style.color = this.color;
        el.style.fontFamily = this.familyFont
        el.textContent = text;
        document.body.appendChild(el);

    }
}
// test
// let text1 = new PrintMachine();
// text1.printText("Hello!!")

// let text2 = new PrintMachine('h1','36pt','#faccbb', 'Arial' );
// text2.printText("Hello! students!")


//--------------------------------

class Circle {
  constructor(selector, x, y, r, color) {
    this.selector = selector;
    this.x = x;
    this.y = y;
    this.r = r;
    this.color = color;
  }

  setStyles() {
    let element = document.createElement(this.selector);
    element.style.position = 'fixed';
    element.style.left = (this.x - this.r) + 'px';
    element.style.top = (this.y - this.r) + 'px';
    element.style.width = (this.r * 2) + 'px';       
    element.style.height = (this.r * 2) + 'px';      
    element.style.borderRadius = '50%';           
    element.style.backgroundColor = this.color;
    document.body.appendChild(element);
  }
}

// let circle = new Circle('div', 150, 500, 100, '#ff00ff');
// let circle2 = new Circle('div', 400, 200, 50, 'red');

// circle.setStyles();
// circle2.setStyles();

class Button{
    constructor(width, height, text){
        this.width = width || '80px'
        this.height = this.height || '30px'
        this.text = text || 'Gorgeous'
    }

    showBtn(){
        let el = document.createElement('button')
        el.style.width = this.width
        el.style.height = this.height
        el.innerText = this.text
        document.body.appendChild(el);
    }
}

let btn = new Button()
btn.showBtn();

class BootstrapButton extends Button{
    constructor(width, height, text, color){
        super(width,height,text)
        this.color = color
    }
    showBtn(){
        let el = document.createElement('button')
        el.style.width = this.width
        el.style.height = this.height
        el.innerText = this.text
        el.style.borderRadius = '15px'
        el.style.backgroundColor = this.color || 'yellow'
        document.body.appendChild(el);
    }
}

let btn2 = new BootstrapButton()
btn2.showBtn();