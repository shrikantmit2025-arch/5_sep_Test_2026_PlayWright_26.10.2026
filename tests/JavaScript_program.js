class Parent { 
constructor() { 
this.name = "Parent";
 console.log("Parent constructor"); 
this.show();
 }
 show() { 
console.log("Parent show:", this.name); 
} }
 class Child extends Parent { 
constructor() {
 super(); 
this.name = "Child";
 console.log("Child constructor"); } 
show() { 
console.log("Child show:", this.name); } } 
const c = new Child(); 
c.show(); 




