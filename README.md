# 🚢 Ship Management REST API

A simple RESTful API built with **Node.js + Express**. It supports CRUD operations for managing ships and uses **in-memory storage** (no database). Postman is used for testing and documentation.

---

## 📦 Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ship-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
node server.js
```

Server will run at:

```
http://localhost:3000
```

---

## 🚀 API Endpoints

### Get all ships

```
GET /ships
```

### Add a new ship

```
POST /ships
```

**Request Body (JSON):**

```json
{
  "name": "Titanic",
  "email": "captain@titanic.com"
}
```

### Get a ship by ID

```
GET /ships/{id}
```

### Update a ship by ID

```
PUT /ships/{id}
```

**Request Body (JSON):**

```json
{
  "name": "Updated Titanic",
  "email": "new@titanic.com"
}
```

### Delete a ship by ID

```
DELETE /ships/{id}
```

---

## 🔍 Data Validation

- **name**: Required string
- **email**: Required valid email
- Invalid input returns **400 Bad Request**

---

## 🧪 Postman Testing

1. Open Postman and create a collection called **Ship API**.
2. Add requests for each endpoint:
   - `GET http://localhost:3000/ships`
   - `POST http://localhost:3000/ships`
   - `GET http://localhost:3000/ships/{id}`
   - `PUT http://localhost:3000/ships/{id}`
   - `DELETE http://localhost:3000/ships/{id}`
3. For **POST/PUT**, set:
   - **Body** → **raw** → **JSON** with ship details.
4. Add Tests (example for checking status code):

   ```javascript
   pm.test("Status code is 200", function () {
     pm.response.to.have.status(200);
   });
   ```

---

## ✔️ Expected Results

- `GET /ships` → **200 OK**
- `POST /ships` → **201 Created**
- `GET /ships/{id}` → **200 OK** if found, **404** if not found
- `PUT /ships/{id}` → **200 OK** after update
- `DELETE /ships/{id}` → **200 OK** after delete

---

## 📌 Submission

Submit:

- API Code (`server.js`, `package.json`)
- Postman Collection (`Ship API.postman_collection.json`)
- `README.md` (this file)