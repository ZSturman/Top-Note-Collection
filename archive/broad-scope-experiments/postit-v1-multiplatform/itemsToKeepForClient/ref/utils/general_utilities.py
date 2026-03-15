import uuid
import datetime

def generate_id():
    return str(uuid.uuid4())

def current_dt(format=False):
    return datetime.datetime.now().isoformat()