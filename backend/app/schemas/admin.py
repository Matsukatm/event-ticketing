from pydantic import BaseModel, EmailStr


class LoginSchema(BaseModel):
    """Admin login schema"""
    email: EmailStr
    password: str


class TokenResponseSchema(BaseModel):
    """Token response schema"""
    access_token: str
    token_type: str = "bearer"
    user: dict


class AdminUserSchema(BaseModel):
    """Admin user schema"""
    id: str
    email: str
    username: str
    is_active: bool
    
    class Config:
        from_attributes = True
