class Person {
    name;

    constructor(name) {
        this.name=name;
    }

    display() {
        console.log("Name:"+this.name);
    }
}

class Student extends Person{
    mark;

    constructor(name,mark){
        super(name);
        this.mark=mark;
    }
    show() {
        console.log("Mark"+this.mark);
    }
}
let s=new Student("Thiru",90);
s.display();
s.show(); 