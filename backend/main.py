from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .auth import router as auth_router

app = FastAPI()

# CORS Middleware
obrigins = [
    "http://localhost",
    "http://localhost:3000",  # Assuming your frontend runs on port 3000
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    Base.metadata.create_all(bind=engine)

app.include_router(auth_router)

@app.get("/")
async def root():
    return {"message": "FastAPI backend is running!"}
