from pydantic import BaseModel


class OffboardingRequest(BaseModel):
    email: str
    disableAccount: bool = False
    revokeSessions: bool = False
    removeGroups: bool = False
    removeLicenses: bool = False
    convertMailbox: bool = False