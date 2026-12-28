
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="Password@1",
        database="kryptos_db"
    )
    return connection

class ContactEnquiry(BaseModel):
    name: str
    email: str
    message: str

@app.get("/")
def home():
    return {
        "message": "Welcome to Kryptos Technologies!",
        "status": "Backend is running successfully"
    }

@app.get("/about")
def about():
    return {
        "company": "Kryptos Technologies",
        "description": "Innovative technology solutions"
    }

@app.get("/services")
def services():
    return {
        "services": [
            "Web Development",
            "Software Development",
            "IT Solutions"
        ]
    }

@app.post("/contact")
def submit_contact(enquiry: ContactEnquiry):

    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
        INSERT INTO contact_enquiries (name, email, message)
        VALUES (%s, %s, %s)
    """

    values = (enquiry.name, enquiry.email, enquiry.message)

    cursor.execute(query, values)
    connection.commit()

    cursor.close()
    connection.close()

    return {
        "status": "success",
        "message": "Enquiry saved successfully in MySQL!"
    }
