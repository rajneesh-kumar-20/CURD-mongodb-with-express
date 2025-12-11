const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then((res) => {
    console.log("Connection Successfully");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "mohit",
    to: "neha",
    msg: "You brighten up my day",
    created_at: new Date(),
  },
  {
    from: "sandeep",
    to: "priya",
    msg: "I feel so lucky",
    created_at: new Date(),
  },
  {
    from: "akash",
    to: "simran",
    msg: "Every this is best in would",
    created_at: new Date(),
  },
  {
    from: "vikas",
    to: "reena",
    msg: "You're the first thing ",
    created_at: new Date(),
  },
  {
    from: "sunil",
    to: "anita",
    msg: "I miss you so much,",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
