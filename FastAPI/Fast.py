# install: pip install fastapi uvicorn

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

# GET route — like @GetMapping
@app.get("/")
def home():
    return {"message": "Hello World"}

# GET with path param — like @PathVariable
@app.get("/users/{user_id}")
def get_user(user_id: int):
    return {"user_id": user_id}

# GET with query param — like @RequestParam
@app.get("/users")
def get_users(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}

# POST with request body — like @RequestBody
class User(BaseModel):          # Pydantic model = validation built in
    name: str
    email: str
    age: int

@app.post("/users")
def create_user(user: User):
    return {"message": "created", "user": user}

# run: uvicorn main:app --reload