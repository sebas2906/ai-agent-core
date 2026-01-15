import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { Collection, Db, MongoClient, Document } from "mongodb";

export class DB{

    client:MongoClient;
    db:Db;

    businessInfoCollection:Collection<Document>;
    productsCollection:Collection<Document>;
    ordersCollection:Collection<Document>;

    constructor(){}

    async init(){
        this.client = new MongoClient(<string>process.env.MONGODB_ATLAS_URI);
        await this.client.connect();
        await this.client.db("software_company_db").command({ ping: 1 });
        console.log('Pinged your deployment. You successfully connected to MongoDB!');
        this.db = this.client.db(process.env.DB_NAME);
        this.businessInfoCollection = this.db.collection(process.env.DB_BUSINESS_COLLECTION!);
        this.productsCollection = this.db.collection(process.env.DB_PRODUCTS_COLLECTION!);
        this.ordersCollection = this.db.collection(process.env.DB_ORDERS_COLLECTION!);
    }

    checkPointSaver(){
        return new MongoDBSaver({client:this.client, dbName:process.env.DB_NAME});
    }

}