
import { MongoClient, ServerApiVersion } from 'mongodb';
const env = process.env;
const uri = `mongodb+srv://${env.MONGODB_USER}:${env.MONGODB_PASS}@cluster0.xacyisg.mongodb.net/?appName=Cluster0`;

const connectToDb = async () => {
    const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
    });

    try {
        await client.connect();
    } finally {
        await client.close();
    }
}

export default connectToDb;