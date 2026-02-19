import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'
import sql from './db'

const app = new Hono()

//  Static file ko serve
app.use('/static/*', serveStatic({ root: './' }))

// Home route
app.get('/', (c) => c.text('Hello Bun!'))

// Get all todos
app.get('/todos', async (c) => {
  const todos = await sql`SELECT * FROM todos ORDER BY id`
  return c.json(todos)
})

// Add todo
app.post('/todos', async (c) => {
  const body = await c.req.json()

  if (!body.title) return c.text('Title is required', 400)

  const [todo] = await sql`
    INSERT INTO todos (title)
    VALUES (${body.title})
    RETURNING *
  `
  return c.json(todo)
})

// Update todo
app.put('/todos/:id', async (c) => {
  const id = Number(c.req.param('id')) 

  const body = await c.req.json()

  const [updated] = await sql`
    UPDATE todos
    SET title = ${body.title}
    WHERE id = ${id}
    RETURNING *
  `
  return c.json(updated)
})

// Delete todo
app.delete('/todos/:id', async (c) => {
  const id = c.req.param('id')
  await sql`DELETE FROM todos WHERE id = ${id}`
  return c.text('Deleted')
})

export default {
  port: 3000,
  fetch: app.fetch,
};