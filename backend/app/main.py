
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
import requests

from app.graph.graph_client import get_access_token

app = FastAPI(title="OffBoard Pro API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "status": "running",
        "application": "OffBoard Pro Backend"
    }


@app.get("/login-test")
def login_test():
    token = get_access_token()

    return {
        "success": True,
        "token_length": len(token)
    }


@app.get("/users")
def list_users():
    token = get_access_token()

    headers = {
        "Authorization": f"Bearer {token}"
    }

    response = requests.get(
        "https://graph.microsoft.com/v1.0/users?$select=id,displayName,mail,userPrincipalName,department,jobTitle",
        headers=headers
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.json()
        )

    return response.json()


@app.get("/employee/{email}")
def get_employee(email: str):
    token = get_access_token()

    headers = {
        "Authorization": f"Bearer {token}"
    }

    base = "https://graph.microsoft.com/v1.0"

    user = requests.get(
        f"{base}/users/{email}",
        headers=headers
    ).json()

    manager = requests.get(
        f"{base}/users/{email}/manager",
        headers=headers
    ).json()

    groups = requests.get(
        f"{base}/users/{email}/memberOf",
        headers=headers
    ).json()

    licenses = requests.get(
        f"{base}/users/{email}/licenseDetails",
        headers=headers
    ).json()

    devices = requests.get(
        f"{base}/users/{email}/registeredDevices",
        headers=headers
    ).json()

    return {
        "user": user,
        "manager": manager,
        "groups": groups,
        "licenses": licenses,
        "devices": devices
    }
from fastapi import Body


@app.patch("/employee/{email}/disable")
def disable_account(email: str):
    token = get_access_token()

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    response = requests.patch(
        f"https://graph.microsoft.com/v1.0/users/{email}",
        headers=headers,
        json={
            "accountEnabled": False
        },
    )

    if response.status_code not in [200, 204]:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.json()
        )

    return {
        "success": True,
        "message": f"{email} has been disabled."
    }