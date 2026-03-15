from fastapi import APIRouter

router = APIRouter(prefix='/postits', tags=['Postits'])

@router.get("/")
async def read_postits():
    return {"postits": "postits"}

@router.get("/{postit_id}")
async def read_postit(postit_id: int):
    return {"postit_id": postit_id}

@router.post("/")
async def create_postit():
    return {"create": "postit"}

@router.put("/{postit_id}")
async def update_postit(postit_id: int):
    return {"update": postit_id}

@router.delete("/{postit_id}")
async def delete_postit(postit_id: int):
    return {"delete": postit_id}