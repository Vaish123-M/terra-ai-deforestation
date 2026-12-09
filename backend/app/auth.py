import os
from datetime import datetime, timedelta, timezone
from typing import Literal, Optional

import jwt
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from passlib.context import CryptContext
from pydantic import BaseModel

# Config
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "terra-ai-super-secret-key-change-in-prod")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24

router = APIRouter(prefix="/auth", tags=["Authentication"])
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

RoleType = Literal["Forest Officer", "NGO Analyst", "Researcher"]

# ---------------------------------------------------------
# In-Memory User Store (Pre-seeded with Demo Accounts)
# Replace or sync with SQLite/PostgreSQL if persistence across restarts is needed
# ---------------------------------------------------------
USERS_DB: dict[str, dict] = {
    "officer@terra.ai": {
        "email": "officer@terra.ai",
        "full_name": "R. Deshmukh",
        "organization": "Odisha Forest Department (Joda Division)",
        "role": "Forest Officer",
        "hashed_password": pwd_context.hash("demo123"),
    },
    "ngo@terra.ai": {
        "email": "ngo@terra.ai",
        "full_name": "A. Nair",
        "organization": "Eastern Ghats Green Watch",
        "role": "NGO Analyst",
        "hashed_password": pwd_context.hash("demo123"),
    },
    "researcher@terra.ai": {
        "email": "researcher@terra.ai",
        "full_name": "V. Mamulkar",
        "organization": "Remote Sensing & AI Lab",
        "role": "Researcher",
        "hashed_password": pwd_context.hash("demo123"),
    },
}


# ---------------------------------------------------------
# Pydantic Schemas
# ---------------------------------------------------------
class SignupRequest(BaseModel):
    email: str
    password: str
    full_name: str
    organization: str
    role: RoleType = "Forest Officer"


class LoginRequest(BaseModel):
    email: str
    password: str


class DemoLoginRequest(BaseModel):
    role: RoleType = "Forest Officer"


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict


# ---------------------------------------------------------
# JWT Helpers & Dependencies
# ---------------------------------------------------------
def create_access_token(user_data: dict) -> str:
    expire = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    payload = {
        "sub": user_data["email"],
        "full_name": user_data["full_name"],
        "organization": user_data["organization"],
        "role": user_data["role"],
        "exp": expire,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: Optional[str] = payload.get("sub")
        if not email:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication token.",
            )
        return {
            "email": email,
            "full_name": payload.get("full_name"),
            "organization": payload.get("organization"),
            "role": payload.get("role"),
        }
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired. Please log in again.",
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials.",
        )


def require_role(allowed_roles: list[RoleType]):
    """Optional RBAC dependency to restrict sensitive endpoints by role."""
    def role_checker(current_user: dict = Depends(get_current_user)) -> dict:
        if current_user["role"] not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Role '{current_user['role']}' is not authorized for this action.",
            )
        return current_user
    return role_checker


# ---------------------------------------------------------
# Auth Endpoints
# ---------------------------------------------------------
@router.post("/signup", response_model=TokenResponse)
def signup(req: SignupRequest):
    email = req.email.lower().strip()
    if email in USERS_DB:
        raise HTTPException(status_code=400, detail="Email already registered.")

    user_record = {
        "email": email,
        "full_name": req.full_name,
        "organization": req.organization,
        "role": req.role,
        "hashed_password": pwd_context.hash(req.password),
    }
    USERS_DB[email] = user_record

    public_user = {k: v for k, v in user_record.items() if k != "hashed_password"}
    token = create_access_token(public_user)
    return TokenResponse(access_token=token, user=public_user)


@router.post("/login", response_model=TokenResponse)
def login(req: LoginRequest):
    email = req.email.lower().strip()
    user_record = USERS_DB.get(email)
    if not user_record or not pwd_context.verify(req.password, user_record["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    public_user = {k: v for k, v in user_record.items() if k != "hashed_password"}
    token = create_access_token(public_user)
    return TokenResponse(access_token=token, user=public_user)


@router.post("/demo", response_model=TokenResponse)
def demo_login(req: DemoLoginRequest):
    """1-click Demo Account login supporting Forest Officer, NGO Analyst, and Researcher."""
    role_to_email = {
        "Forest Officer": "officer@terra.ai",
        "NGO Analyst": "ngo@terra.ai",
        "Researcher": "researcher@terra.ai",
    }
    demo_email = role_to_email[req.role]
    user_record = USERS_DB[demo_email]

    public_user = {k: v for k, v in user_record.items() if k != "hashed_password"}
    token = create_access_token(public_user)
    return TokenResponse(access_token=token, user=public_user)


@router.get("/me")
def get_me(current_user: dict = Depends(get_current_user)):
    return current_user