from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.cv_routes import router as cv_router

app = FastAPI(title="CV Generator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Backend FastAPI funcionando"}

app.include_router(cv_router, prefix="/api")