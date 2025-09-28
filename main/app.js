#!/usr/bin/env node
"use strict";

import fs from 'fs';
import readline from 'readline';
if (!fs.existsSync("./todos.txt")) {
  fs.writeFileSync("./todos.txt", "", "utf8");
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//const todos = []

const showMenu=() =>{
    console.log("\nWELCOME to the dumbest CLI!!!!")
    console.log("1.Add a todo item")
    console.log("2.View the todo items")
    console.log("3.Remove the todo items")
    console.log("4.Exit this stupid cli")
    rl.question("Choose any option. ",handleOption)
} 

const handleOption = (option) =>{
    switch(option.trim()){
        case '1':
            addTodo();
            break;
        case '2':
            viewTodo();
            break;
        case '3':
            removeTodo();
            break;
        case '4':
            rl.close();
            break;
        default:
            console.log("Bad option dumbass!!\n");
            showMenu();
    }
};

const addTodo = () =>{
    rl.question("New task? enter it -->",(todo)=>{
        todo = (todo || "").trim();
        fs.appendFile('./todos.txt',`${todo} \n`,(err)=>{
            if(err) throw err;
        });
        console.log("The item was added smartass, now do the work!!")
        showMenu();
    });
};

const viewTodo = () => {
  console.log("Dumbass here are your tasks!");
  try {
    const data = fs.readFileSync("./todos.txt", "utf8");
    const todos = data
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (todos.length === 0) {
      console.log("Bruh no tasks, are you lazy to add new tasks??");
    } else {
      todos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
      });
    }
  } catch (err) {
    console.error("Error reading todos:", err.message);
  }
  showMenu();
};



//const viewTodo = () => {
//    console.log("Dumbass here are your tasks!");
//    fs.readFile('./todos.txt','utf-8',(err,data)=>{
//        if(err) throw err;
//        const todos = data
//                .split("\n")
//                .map((s) => s.trim())
//                .filter((s) => s.length > 0);
//        if (todos.length===0){
//            console.log("Bruh no tasks, are you lazy to add new tasks??");
//        }
//        else{
//            todos.forEach((todo,index)=>{
//                console.log(`${index+1}. ${todo}`);
//            });
//            
//        }
//        showMenu();
//    });
//    
//};

const removeTodo = ()=>{
    rl.question("Which task are you gonna procrastinate dumbass or did you do it smartass??",(num)=>{
        const index = parseInt(num.trim(),10) - 1;
        fs.readFile('./todos.txt','utf-8',(err,data)=>{
            if(err) throw err;
            const todos = data
                .split("\n")
                .map((s) => s.trim())
                .filter((s) => s.length > 0);
            if (index>=0 && index<todos.length){
                todos.splice(index,1);
                fs.writeFileSync("./todos.txt",todos.join("\n"));
                console.log("Todo removed!!");
            }else{
                console.log("Wrong number bitch,move!!")
            }
    });        
        showMenu();
    });
}

rl.on('close', () => {
  console.log('\nBye regarded!');
  process.exit(0);
});

showMenu();
console.log("\n");