# Instagram posts (CRUD practice)

A small Express app to practise create, read, update and delete, styled like an Instagram feed.

## Run it

```
npm install
node index.js
```

Open http://localhost:8080/posts.

## Routes

| Method | Path | What it does |
|---|---|---|
| GET | `/posts` | All posts |
| GET | `/posts/new` | Form for a new post |
| POST | `/posts` | Save a new post |
| GET | `/posts/:id/edit` | Form to edit a post |
| PATCH | `/posts/:id` | Save the change |
| DELETE | `/posts/:id` | Delete a post |

Posts are kept in memory, so they are gone when the server restarts.

Built with Node.js, Express and EJS.
