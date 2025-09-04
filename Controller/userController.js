
const User = require('../Models/userModel');
function createUser(data) {

    User.create(data)

}


async function getAllUsers() {
    let users = await User.find();
    return users;
}
async function getUserById(id) {
    let users = await User.find({ _id: id });
    return users;
}
 async function deleteUser(id){
     let users = await User.findByIdAndDelete({ _id: id });
     return users;
 }

 async function updateUser(req,res){
const user = await User.findById(req.params.id);

if (!user) {
  return res.status(404).send({ message: "User not found" });
}

  user.name = req.body.name && req.body.name !== "" 
  ? req.body.name 
  : user.name;
user.address=req.body.address && req.body.address !== "" 
  ? req.body.address 
  : user.address;

await user.save();  // saves the updated document
res.send(user);
 }
async function makeTranscation({ senderId, reciverId, amount }) {

    let sender = await User.findOne({ _id: senderId });
    let reciver = await User.findOne({ _id: reciverId });

    console.log(reciverId);
    sender.blance -= amount;
    reciver.blance += amount * 1;
    sender.save();
    reciver.save();

}

async function deposit(req, res,) {
  
    const user = await User.findById(req.params.id);


    const amount =await req.body.amount;
   

    user.balance += amount;
    await user.save();
    res.send({ message: "Deposit successful", balance: user.balance });
  
   
};
async function withdraw(req, res,) {
  
    const user = await User.findById(req.params.id);


    const amount =await req.body.amount;
   

    user.balance -= amount;
    await user.save();
    res.send({ message: "withdraw successful", balance: user.balance });
  
   
};
async function login({ email, password }) {
  let user = await User.findOne({ email });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  const token = jwt.sign({ id: user._id, email: user.email }, "MY_SECRET_KEY", {
    expiresIn: "1h",
  });

  return { user, token };
}
module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  deleteUser,
  updateUser,
  makeTranscation,
  deposit,
  withdraw,
  login,
};

module.exports = { createUser,login, getAllUsers, getUserById, makeTranscation ,deleteUser,updateUser,deposit,withdraw};