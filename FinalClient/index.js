const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express')
const cors = require('cors');
const app = express()
const port = 3000

const uri = "mongodb+srv://final:tvTGFLde3f5ZHfQn@cluster0.nbmsclf.mongodb.net/?appName=Cluster0";



app.use(cors());
app.use(express.json());

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {


    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        const workCollection = client.db('work').collection('allWork')



        app.post('/todos', async (req, res) => {
            const newTodo = req.body;
            const result = await workCollection.insertOne(newTodo);
            res.send(result);
        });

        app.get('/todos', async (req, res) => {
            const todoList = workCollection.find()
            const result = await todoList.toArray();
            res.send(result);
        })
        app.delete('/todos/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await workCollection.deleteOne(query);
            res.send(result);
        })



        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
