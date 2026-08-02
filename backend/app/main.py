from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

from app.graph.graph_client import get_access_token
from app.models.offboarding import OffboardingRequest

app = FastAPI(title="OffBoard Pro API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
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
        json={"accountEnabled": False},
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


@app.post("/employee/{email}/revoke-sessions")
def revoke_sessions(email: str):
    token = get_access_token()

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    response = requests.post(
        f"https://graph.microsoft.com/v1.0/users/{email}/revokeSignInSessions",
        headers=headers,
    )

    if response.status_code not in [200, 204]:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.json()
        )

    return {
        "success": True,
        "message": f"All sign-in sessions revoked for {email}."
    }


@app.post("/offboarding/execute")
def execute_offboarding(request: OffboardingRequest):
    token = get_access_token()

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    base = "https://graph.microsoft.com/v1.0"

    results = []

    # Disable Account
    if request.disableAccount:
        response = requests.patch(
            f"{base}/users/{request.email}",
            headers=headers,
            json={"accountEnabled": False},
        )

        results.append({
            "action": "Disable Account",
            "success": response.status_code in [200, 204]
        })

    # Revoke Sessions
    if request.revokeSessions:
        response = requests.post(
            f"{base}/users/{request.email}/revokeSignInSessions",
            headers=headers,
        )

        results.append({
            "action": "Revoke Sign-in Sessions",
            "success": response.status_code in [200, 204]
        })

    # Remove Groups
    if request.removeGroups:

        groups = requests.get(
            f"{base}/users/{request.email}/memberOf",
            headers=headers,
        ).json()

        removed = 0
        failed = 0

        for group in groups.get("value", []):

            if group.get("@odata.type") != "#microsoft.graph.group":
                continue

            response = requests.delete(
                f"{base}/groups/{group['id']}/members/{request.email}/$ref",
                headers=headers,
            )

            if response.status_code == 204:
                removed += 1
            else:
                failed += 1

        results.append({
            "action": "Remove Groups",
            "removed": removed,
            "failed": failed,
            "success": failed == 0
        })

    return {
        "success": True,
        "employee": request.email,
        "results": results
    }