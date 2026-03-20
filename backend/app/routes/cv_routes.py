from fastapi import APIRouter, HTTPException

from app.schemas.cv_schema import CvGenerateRequest, CvGenerateResponse
from app.services.ai_service import generate_cv_with_ai

router = APIRouter(tags=["CV"])


@router.post("/cv/generate", response_model=CvGenerateResponse)
def generate_cv(payload: CvGenerateRequest):
    try:
        ai_result = generate_cv_with_ai(payload)

        return CvGenerateResponse(
            profile=ai_result.get("profile", "No se pudo generar el perfil."),
            keywords=ai_result.get("keywords", []),
            suggestedTitle=ai_result.get(
                "suggestedTitle",
                payload.professionalTitle or "Profesional en Desarrollo"
            ),
            content=payload,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))