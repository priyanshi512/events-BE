const { MongoClient, ObjectId } = require("mongodb");


let url= process.env.MONGO_URL


let getCollection =()=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let coll = db.collection("event");
    return{client,coll};
}; 

let addBooking=(obj,res)=>{
    let {client,coll}= getCollection();
    coll.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.status(500).send(err))
    .finally(()=> client.close());

}

let getAllBooking=(res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collec = db.collection("event");
    collec.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let updateBooking=(id, data , res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collec = db.collection("event");
    //id dena hai
    //data dena hai
    collec.updateOne({_id: new ObjectId(id)},{$set:data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}

let deleteBooking=(id,res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("project1");
    let collec = db.collection("event");
    collec.deleteOne({_id: new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close());
}
module.exports = { addBooking, getAllBooking, updateBooking, deleteBooking };
