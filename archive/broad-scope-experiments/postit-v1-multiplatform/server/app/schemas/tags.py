from pydantic import BaseModel, field_validator, model_validator
from datetime import datetime

class Tag(BaseModel):
    name: str
    
    @field_validator("name")
    @classmethod
    def name_cant_be_empty(cls, value) -> str:
        if len(value) == 0:
            raise ValueError("can't be empty")
        return value
    
class CreateTag(Tag):
    pass

class DatabaseTag(Tag):
    id: str
    created_at: datetime
    last_used_at: datetime
    use_count: int
    user_id: str
    
    @field_validator("created_at")
    @classmethod
    def created_at_must_be_past(cls, value) -> datetime:
        if value > datetime.now():
            raise ValueError("must be in the past")
        return value
    
    @field_validator("last_used_at")
    @classmethod
    def last_used_at_must_be_past(cls, value) -> datetime:
        if value > datetime.now():
            raise ValueError("must be in the past")
        return value
    
    @field_validator("use_count")
    @classmethod
    def use_count_must_be_positive(cls, value) -> int:
        if value < 0:
            raise ValueError("must be positive")
        return value
    
    @model_validator(mode="before")
    @classmethod
    def created_at_before_last_used_at(cls, values) -> dict:
        if values["created_at"] > values["last_used_at"]:
            raise ValueError("created_at must be before last_used_at")
        return values
    