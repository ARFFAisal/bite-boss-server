const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.0sxdnca.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {


    const foodCollection = client.db("BiteBoss").collection('Foods');
    const purchaseCollection = client.db("BiteBoss").collection('Purchase');

    app.get('/foods', async (req, res) => {
      const result = await foodCollection.find().toArray();
      res.send(result);
    });

    app.get('/foods/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await foodCollection.findOne(query);
      res.send(result);
    })

    app.get("/my-foods", async (req, res) => {
      const email = req.query.email;
      const result = await foodCollection.find({ addedByEmail: email }).toArray();
      res.send(result);
    });

    app.get('/my-foods/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await foodCollection.findOne(query)
      res.send(result)
    })

    app.get("/my-purchase", async (req, res) => {
      const email = req.query.email;
      const result = await purchaseCollection.find({ buyerEmail: email }).toArray();
      res.send(result);
    });



    app.post('/foods', async (req, res) => {
      const newFoodItem = req.body;
      const result = await foodCollection.insertOne(newFoodItem);
      res.send(result);
    })

    app.post('/my-purchase', async(req, res) => {
      const newPurchase = req.body;
      const result = await purchaseCollection.insertOne(newPurchase)
      res.send(result);
    })





    app.put('/my-foods/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) }
      const options = { upsert: true };
      const updatedTask = req.body;
      const updatedDoc = {
        $set: updatedTask
      }
      const result = await foodCollection.updateOne(filter, updatedDoc, options);
      res.send(result);
    })

    app.delete('/my-foods/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await foodCollection.deleteOne(query);
      res.send(result);
    })

    app.delete('/my-purchase/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await purchaseCollection.deleteOne(query);
      res.send(result);
    })


  } finally {
    
  }
}

run().catch(console.dir);





app.get("/", (req, res) => {
  res.send('Bite boss server is running')
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
