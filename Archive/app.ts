import express from 'express';
import cors from "cors"
import morgan from "morgan"

interface Quote {
     message: string 
     author: string
     title: string | undefined
}

let items: Quote[] = [
     {
          message: "Some Message Goes Here",
          author: "Me",
          title: undefined
     },
     {
          message: "Hello World",
          author: "First Dev",
          title: "UH OH!"
     }
]

const app = express()

app.use(cors())
app.use(morgan("dev"))
app.use(express.json())

app.get('/', (request, response) => {
     response.send("Welcome to the Quote Server!")
})

app.get('/getDailyJoke', (request, response) => {
     const randomQuote: Quote = items[Math.floor(Math.random() * items.length)]  
     response.send(randomQuote)
})

app.post('/addDailyJoke', (request, response) => {
     //  Title, Author, Message
     const quote: Quote = request.body
     console.log(`Title: ${quote.title}, author: ${quote.author}, message: ${quote.message}`);
     if(!quote.message) {
          return response.status(400).send({
               "status": "Not the right arguments."
          })
     }
     if(!quote.author) {
          return response.status(400).send({
               "status": "Not the right arguments."
          })
     }
     items.push(quote)
     response.send({
          title: quote.title,
          author: quote.author,
          message: quote.message,
     })
     
})

app.listen(3000, () => {
    console.log(`Server is Listening on 3000`)
})