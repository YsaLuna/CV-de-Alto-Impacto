from pydantic import BaseModel, EmailStr
from typing import List


class CvGenerateRequest(BaseModel):
    fullName: str
    email: EmailStr
    phone: str
    city: str
    professionalTitle: str
    yearsOfExperience: str
    summary: str
    experience: str
    education: str
    technicalSkills: str
    softSkills: str
    languages: str
    certifications: str
    projects: str
    interests: str


class CvGenerateResponse(BaseModel):
    profile: str
    keywords: List[str]
    suggestedTitle: str
    content: CvGenerateRequest