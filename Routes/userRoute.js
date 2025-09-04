const express = require("express");
const userController = require('../Controller/userController');

const route = express.Router();


route.post("/register", async (req, res) => {
    let data = await userController.createUser(req.body);

    console.log(data);
    res.send("user is created");
})

route.get("/", async (req, res) => {
    let data = await userController.getAllUsers();

    res.send(data);
})
route.get("/:id", async (req, res) => {

    let data = await userController.getUserById(req.params.id);

    res.send(data);
})

route.post("/login", async (req, res) => {
  let data = await userController.login(req.body);
  if (!data) {
    return res.send("email is not found");
  }
  res.json(data);
});


route.patch('/transcation', async (req, res) => {
    let data = await userController.makeTranscation(req.body);
    res.send("transcation is done");

})
route.delete('/delete/:id', async(req, res) => {
     let data =await userController.deleteUser(req.params.id);
     res.send(data)
})


route.put('/update/:id', async (req, res) => {
     let data =await userController.updateUser( req, res,req.params.id);
   
     res.send(data)
})

route.post("/deposit/:id", async(req,res)=>{
let data=   await userController.deposit(req,res,req.params.id)
res.send(data);
});
route.post("/withdraw/:id", async(req,res)=>{
let data=   await userController.withdraw(req,res,req.params.id)
res.send(data);
});
route.put("/update/:id", async (req, res) => {
  let data = await userController.updateUser(req.params.id, req.body);
  if (!data) {
    return res.send("user is not found");
  }
  res.send(data);
});

module.exports = route;