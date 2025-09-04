const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
     email: {
         type: String,
          required: true,
           unique: true 
        },
  password:
   { type: String,
     required: true 
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    balance: {
        type: Number,
        default: 0,
        min: 0
    }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

module.exports = User;