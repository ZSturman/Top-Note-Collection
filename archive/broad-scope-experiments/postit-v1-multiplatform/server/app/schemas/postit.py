from uuid import uuid4
from pydantic import BaseModel, List, Optional, field_validator, model_validator, Field
import datetime
from app.schemas.tags import Tag

class PostIt(BaseModel):
    content: str
    tags: Optional[List[Tag]] = None 
    
    @field_validator("content")
    @classmethod
    def content_cant_be_empty(cls, value) -> str:
        if not value:
            raise ValueError("can't be empty")
        return value
    
class CreatePostIt(PostIt):
    pass

class UpdatePostIt(PostIt):
    id: str = Field(default_factory=lambda: uuid4().hex)
    created_at: datetime
    updated_at: datetime
    
    @field_validator(["created_at", "updated_at"])
    @classmethod
    def created_at_must_be_past(cls, value) -> datetime:
        if value > datetime.datetime.now():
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
    def created_at_before_updated_at(cls, values) -> dict:
        if values["created_at"] > values["updated_at"]:
            raise ValueError("created_at must be before updated_at")
        return values
    
class PostitResponse(PostIt):
    created_at: datetime
    updated_at: datetime
