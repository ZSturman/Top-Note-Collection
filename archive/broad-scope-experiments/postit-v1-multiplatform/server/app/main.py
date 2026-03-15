from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import tags, postits

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    #allow_origins=["http://localhost:3000", "https://zsdynamics.com", "http://localhost:8081"],
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(tags.router)
app.include_router(postits.router)

@app.get("/")
def read_root():
    return {"Hello": "World"}