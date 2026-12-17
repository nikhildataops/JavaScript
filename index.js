const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path=require("path");

const { log } = require('console');
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));







const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: 'nikhil@000'
});
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),

  ];
}

// let q="insert into user values ?";
// let data=[];
// for(let i=0;i<=100;i++){
//   data.push(getRandomUser());

// }


// try{
//     connection.query(q,[data ],(err,res)=>{
//     if(err) throw err;
//     console.log(res);

// })
// } catch(err){
//     console.log(err);

// }
// connection.end();

// home page of the user/ home route
app.get("/", (req, res) => {
  let q = `select count(*) from user`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result[0]["count(*)"]);
      let count=result[0]["count(*)"];
      res.render("home.ejs",{count});

    });
  } catch (err) {
    console.log(err);
    res.send("some error in database");
  }
});

//show users
app.get("/user",(req,res)=>{
  // res.send("success");
  let q=`select * from user`;
  try{
    connection.query(q,(err,users)=>{
      if (err) throw err;
      console.log(users);
      res.render("showusers.ejs",{users})
      // res.send(result);
    });
  } catch(err){
    console.log(err);
    res.send("some error occured in database")
    
  }

});
// Edit route 
app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
 
  let q=`select * from user where id='${id}'`;
   console.log(id);
  try{
  connection.query(q,(err,result)=>{
    if(err) throw err;
    // console.log(result);
    let user=result[0];
    
    
    res.render("edit.ejs",{user});
    
  });
} catch(err){
  console.log(err);
  res.send("some error occurs in database");
  
}

});
// update route/patch /change user name in database 

app.patch("/user/:id",(req,res)=>{
  // res.send("updated");
  let {id}=req.params;
  let {password:formPass,username:newUsername}=req.body;
 
  let q=`select * from user where id='${id}'`;
   console.log(id);
  try{
  connection.query(q,(err,result)=>{
    if(err) throw err;
    // console.log(result);
    let user=result[0];
    if(formPass!=user.PASSWORD){
      res.send("Wrong Password");
    } else{
      try{
      let q2=`UPDATE user SET username='${newUsername}' where id='${id}'`;
      connection.query(q2,(err,result)=>{
        if (err) throw err;
          console.log(result);
          res.redirect("/user");
        
      });
    } catch(err){
      console.log(err);
      res.send("some error occurs in database")
      
    }

    }
    // res.send(user);
    
    
    // res.render("edit.ejs",{user});
    
  });
} catch(err){
  console.log(err);
  res.send("some error occurs in database");
  
}

});
// Add new user in the database
app.get("/add",(req,res)=>{
  res.render("addUser.ejs");
});
app.post("/add",(req,res)=>{
  let {id,username,email,password}=req.body;
  let q=`INSERT INTO user(ID,USERNAME,EMAIL,PASSWORD) VALUES(?,?,?,?)`;
  let values=[id,username,email,password];
  try{
      connection.query(q,values,(err,result)=>{
        if(err) throw err;
        res.send("user added successfully");
    });
  } catch(err){
    console.log(err);
    res.send("some error occurs in database")
  }
});
// delete user in from the database
app.get("/user/:id/delete", (req, res) => {

    let { id } = req.params;

    let q = `SELECT * FROM user WHERE ID = ?`;

    connection.query(q, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Database error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        let user = result[0];

        res.render("deleteUser.ejs", { user });

    });

});

app.delete("/user/:id",(req,res)=>{
  // res.send("updated");
  let {id}=req.params;
  let {password:formPass,email:newemail}=req.body;
 
  let q=`select * from user where id='${id}'`;
   console.log(id);
  try{
  connection.query(q,[id],(err,result)=>{
    if(err) throw err;
    // console.log(result);
    let user=result[0];
    if(formPass!=user.PASSWORD || newemail!=user.EMAIL){
      res.send("Invalid input");
    } else{
      try{
      let q2=`DELETE FROM user where id='${id}'`;
      connection.query(q2,[id],(err,result)=>{
        if (err) throw err;
          console.log(result);
          res.redirect("/user");
        
      });
    } catch(err){
      console.log(err);
      res.send("some error occurs in database")
      
    }

    }
    // res.send(user);
    
    
    // res.render("edit.ejs",{user});
    
  });
} catch(err){
  console.log(err);
  res.send("some error occurs in database");
  
}

});
app.listen("8080", () => {
  console.log("Server is listening to port 8080");

});