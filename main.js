const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("taskManager");
    const users = db.collection("users");
    const tasks = db.collection("tasks");

    await users.insertMany([
       {  name: "Rediet", email: "Rediet@gmail.com",_id: "u1"},
       {  name: "Naod", email:  "Naod@gmail.com",_id: "u2" }
     ]);

  
     await tasks.insertMany([
      { title: "Fix bug", assignedTo: "u1", status: "pending", tags: ["bug", "urgent"] },
       { title: "Write docs", assignedTo: "u2", status: "done", tags: ["documentation"] },
       { title: "Deploy app", assignedTo: "u1", status: "in progress", tags: ["deployment", "backend"] }
    ]);

     const allUsers = await users.find().toArray();
     console.log(" Users:", allUsers);

     const userTasks = await tasks.find({ assignedTo: "u1" }).toArray();
     console.log(" Tasks for u1:", userTasks);

     const completed = await tasks.find({ status: "done" }).toArray();
     console.log(" Completed tasks:", completed);

    const titles = await tasks.find({}, { projection: { title: 1, _id: 0 } }).toArray();
    console.log(" Task titles:", titles);

   
     const updateEmail = await users.updateOne(
       { _id: "u1" },
       { $set: { email: "Rediet.new@gmail.com" } }
     );
     console.log(" Email updated:", updateEmail.modifiedCount);

     const result = await tasks.updateMany(
      { status: "pending" },
      { $set: { status: "in progress" } }
    );
    console.log(" Tasks updated:", result.modifiedCount);

     
    const addTag = await tasks.updateOne(
      { title: "Fix bug" },
       { $addToSet: { tags: "frontend" } }
     );
     console.log(" Tag added:", addTag.modifiedCount);

    
    const deleteUser = await users.deleteOne({ name: "Naod" });
    console.log(" User deleted:", deleteUser.deletedCount);

    
     const deleteTasks = await tasks.deleteMany({ status: "done" });
     console.log(" Completed tasks deleted:", deleteTasks.deletedCount);

  } catch (err) {
    console.error(" Error:", err);
  } finally {
    await client.close();
  }
}

run();




