import { MongoClient } from 'mongodb'

// One shared database connection, opened on first use (builds never need the database)
const g = globalThis

export async function getDb() {
  if (!g._sitefyMongo) {
    const uri = process.env.MONGODB_URI
    if (!uri) throw new Error('MONGODB_URI is not set')
    g._sitefyMongo = new MongoClient(uri)
  }
  return g._sitefyMongo.db(process.env.MONGODB_DB || 'sitefy')
}

// Payment links created in /admin
export async function paymentLinks() {
  return (await getDb()).collection('payment_links')
}
