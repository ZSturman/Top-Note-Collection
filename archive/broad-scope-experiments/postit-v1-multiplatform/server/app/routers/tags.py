from fastapi import APIRouter, HTTPException
from app.schemas.tags import Tag, CreateTag, DatabaseTag
from typing import List
from app.utils.json_functions import read_json, write_json

router = APIRouter(prefix='/tags', tags=['Tags'])

filepath = 'app/data/tags/tags.json'

@router.get("/", response_model=List[DatabaseTag])
async def read_tags() -> List[DatabaseTag]:
    print("SERVER - Reading Tags")
    data = read_json(filepath)
    return [DatabaseTag(**tag) for tag in data["tags"]]

@router.get("/{tag_id}", response_model=DatabaseTag)
async def read_tag(tag_id: str) -> DatabaseTag:
    data = read_json(filepath)
    for tag in data["tags"]:
        if tag["id"] == tag_id:
            return DatabaseTag(**tag)
    raise HTTPException(status_code=404, detail="Tag not found")
    

@router.post("/", response_model=DatabaseTag)
async def create_tag(tag: CreateTag) -> DatabaseTag:
    data = read_json(filepath)
    new_tag = {
        "id": str(len(data["tags"]) + 1),
        **tag.dict(),
        "created_at": "2021-01-01T00:00:00",
        "last_used_at": "2021-01-01T00:00:00",
        "use_count": 0,
        "user_id": "1"
    }
    data["tags"].append(new_tag)
    write_json(filepath, data)
    return DatabaseTag(**new_tag)


@router.put("/{tag_id}", response_model=DatabaseTag)
async def update_tag(tag_id: str, tag: DatabaseTag) -> DatabaseTag:
    data = read_json(filepath)
    for index, existing_tag in enumerate(data["tags"]):
        if existing_tag["id"] == tag_id:
            tag.created_at = existing_tag["created_at"]
            tag.last_used_at = existing_tag["last_used_at"]
            tag.use_count = existing_tag["use_count"]
            data["tags"][index].update(tag.dict(exclude_unset=True))
            write_json(filepath, data)
            return DatabaseTag(**data["tags"][index])
    raise HTTPException(status_code=404, detail="Tag not found")



@router.delete("/{tag_id}")
async def delete_tag(tag_id: str):
    data = read_json(filepath)
    data["tags"] = [tag for tag in data["tags"] if tag["id"] != tag_id]
    write_json(filepath, data)
    return {"message": "Tag deleted successfully"}
