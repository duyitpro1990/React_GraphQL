const express = require('express')
const { ApolloServer } = require('apollo-server-express')
const typeDefs = require('./schema/schema')
const resolvers = require('./resolver/resolver')

const mongoose = require('mongoose')

//Load db methods
const mongoDataMethods = require('./data/db')

// Connect to MongoDB

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://duyitpro90:1234@tutorialgrapql.1f1mp51.mongodb.net/?retryWrites=true&w=majority&appName=TutorialGrapQl', {  
        useUnifiedTopology: true, 
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    console.log('MongoDB connected')
  } catch (err) {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  }
}
connectDB()
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: () => ({ mongoDataMethods })
})
const app = express()
server.start().then(() => {
  server.applyMiddleware({ app })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}${server.graphqlPath}`);
})