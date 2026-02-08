from fastapi import APIRouter

router = APIRouter()


@router.post("/auth/login")
async def login():
    """Admin login"""
    return {"message": "Login endpoint - to be implemented"}


@router.post("/auth/logout")
async def logout():
    """Admin logout"""
    return {"message": "Logout endpoint - to be implemented"}


@router.get("/auth/verify")
async def verify_token():
    """Verify JWT token"""
    return {"valid": True}
