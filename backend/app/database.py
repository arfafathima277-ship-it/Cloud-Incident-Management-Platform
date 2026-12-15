
from database import engine, Base
from models import Incident

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")

