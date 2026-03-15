from enum import auto, IntFlag
from typing import Any

from pydantic import BaseModel, ValidationError, Field, EmailStr, SecretStr

class Role(IntFlag):
    Author = auto()
    Editor = auto()
    Developer = auto()
    Admin = Author | Editor | Developer

class User(BaseModel):
    name: str = Field(examples=['John Doe', 'Jane Doe'])
    email: EmailStr = Field(
        examples=["example@test.com"],
        description="Email address of the user",
        frozen=True
    )
    password: SecretStr = Field(
        examples=["password123"],
        description="Password of the user"
    )
    role: Role = Field(
        default=None,
        description="Role of the user"
    )
    
def validate(data: dict[str, Any]) -> None:
    try: 
        user = User.model_validate(data)
        print(user)
    except ValidationError as e:
        print("User is invalid")
        for error in e.errors():
            print(error['loc'], error['msg'])
            
def main() -> None:
    good_data = {
        "name": "John Doe",
        "email": "howdy@test.com",
        "password": "password123",
        "role": 1
    }
    
    validate(good_data)
    
    bad_data = {
        "name": "Jane Doe",
        "email": "jdfahbs",
        "password": "password123",
        "role": 1
    }
    
    validate(bad_data)
    
if __name__ == "__main__":
    main()
