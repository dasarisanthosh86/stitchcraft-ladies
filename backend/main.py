from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="DLP Ladies Tailor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactForm(BaseModel):
    name: str
    phone: str
    message: str

@app.get("/")
def read_root():
    return {"message": "Welcome to DLP Ladies Tailor API"}

@app.post("/api/contact")
def handle_contact(form: ContactForm):
    # In a real application, save to db or send email
    return {"status": "success", "message": "Thank you for reaching out! We will contact you soon."}
