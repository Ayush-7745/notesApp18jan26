const express = require("express");
const cors = require("cors");
const { MongoClient , ObjectId }= require("mongodb");

const app = express();
app.use(cors());
app.use( express.json());

const url ="mongodb+srv://thakurayushmadhukar139_db_user:4kyS5t82XjJ2jskj@cluster0.q9stvow.mongodb.net/?appName=Cluster0";
const dbName="notes_db";

// post 
app.post("/add_note", (req,res)=>{
	const con = new MongoClient(url);
	const db=con.db(dbName);
	const coll =db.collection("items");
	const doc ={
		"title":req.body.title,
		"content" : req.body.content,
		"category":req.body.category,
		"date":new Date().toLocaleDateString()
		};
		coll.insertOne(doc)
			.then(response=>{
				res.send(response)
			})
			.catch(err=>{								
				res.status(500).send(err)
				});
		});
	
// get 
app.get("/get_notes",(req,res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("items");
	coll.find().toArray()
	.then(response=>{
		res.send(response)
		})
	.catch(err=>{
		res.status(500).send(err)
		});
	});
// delete 
app.delete("/del_note",(req, res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("items");
	const doc={ "_id": new ObjectId(req.body._id)}
	coll.deleteOne(doc)
	.then(response=>{
		res.send(response)
	})
	.catch(err=>{
		res.status(500).send(err)
		});
       });

// update
app.put("/up_note", (req, res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("items");
	const doc ={"_id": new ObjectId(req.body._id)};
	let up ={ $set:{
			title: req.body.title,
            		content: req.body.content,
            		category: req.body.category
        }
};
	coll.updateOne(doc , up)
	.then(response =>{
		res.send(response);
		})
	.catch(error=>{
		res.send(error);
		});
	});
app.listen( 9000 , ()=>{ console.log(" ready to server @ 9000");}); 

	
	 
	