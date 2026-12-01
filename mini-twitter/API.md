# Mini-Twitter API Documentation
 
A simple Twitter-like REST API built with Node.js and Express. Data is stored in memory (JavaScript arrays), so it resets whenever the server restarts.
 
- **Base URL:** http://localhost:3000
- **Format:** JSON for all requests and responses
- **Start the server:** run "node index.js" in the project folder
## Data Models
 
**Post**
 
| Field    | Type   | Description                          |
| -------- | ------ | ------------------------------------ |
| id       | number | Unique post ID, assigned by server   |
| name     | string | Author name                          |
| content  | string | The post text                        |
| comments | array  | List of comments on the post         |
 
**Comment**
 
| Field   | Type   | Description                            |
| ------- | ------ | -------------------------------------- |
| id      | number | Unique comment ID, assigned by server  |
| comment | string | The comment text                       |
 
## Endpoints Summary
 
| Method | Path                 | Description             |
| ------ | -------------------- | ----------------------- |
| GET    | /posts               | Get all posts           |
| GET    | /posts/:id           | Get one post            |
| POST   | /posts               | Create a post           |
| PUT    | /posts/:id           | Edit a post             |
| DELETE | /posts/:id           | Delete a post           |
| GET    | /posts/:id/comments  | Get a post's comments   |
| POST   | /posts/:id/comments  | Add a comment to a post |
 
---
 
## Posts
 
### GET /posts
 
Returns all posts.
 
- **Success:** 200 OK, an array of Post objects (empty if there are no posts)
### GET /posts/:id
 
Returns the post with the given ID.
 
- **Path parameter:** id, the post ID
- **Success:** 200 OK, the Post object
- **Error:** 404 Not Found if the post does not exist
### POST /posts
 
Creates a new post.
 
| Body field | Type   | Required | Notes                                  |
| ---------- | ------ | -------- | -------------------------------------- |
| content    | string | yes      | The post text                          |
| name       | string | no       | Author name, defaults to "Anonymous"   |
 
- **Success:** 201 Created, the new Post object (with an empty comments list)
- **Error:** 400 Bad Request if content is missing
### PUT /posts/:id
 
Edits the content of an existing post.
 
- **Path parameter:** id, the post ID
| Body field | Type   | Required | Notes              |
| ---------- | ------ | -------- | ------------------ |
| content    | string | yes      | The new post text  |
 
- **Success:** 200 OK, the updated Post object
- **Errors:** 400 Bad Request if content is missing, 404 Not Found if the post does not exist
### DELETE /posts/:id
 
Deletes a post.
 
- **Path parameter:** id, the post ID
- **Success:** 200 OK, the deleted Post object
- **Error:** 404 Not Found if the post does not exist
---
 
## Comments
 
### GET /posts/:id/comments
 
Returns all comments on a post.
 
- **Path parameter:** id, the post ID
- **Success:** 200 OK, an array of Comment objects (empty if there are none)
- **Error:** 404 Not Found if the post does not exist
### POST /posts/:id/comments
 
Adds a comment to a post.
 
- **Path parameter:** id, the post ID
| Body field | Type   | Required | Notes             |
| ---------- | ------ | -------- | ----------------- |
| comment    | string | yes      | The comment text  |
 
- **Success:** 201 Created, the new Comment object
- **Errors:** 400 Bad Request if comment is missing, 404 Not Found if the post does not exist
---
 
## Status Codes
 
| Code | Meaning                              |
| ---- | ------------------------------------ |
| 200  | Request succeeded                    |
| 201  | Resource created                     |
| 400  | Missing or invalid data in the body  |
| 404  | Post not found                       |
 
## Error Format
 
All errors return a JSON object with a single field named error that holds a short message, for example "post not found" or "content is required".
 