import json
from openai import OpenAI

from app.config import OPENAI_API_KEY
from app.schemas.cv_schema import CvGenerateRequest


def build_fallback_response(payload: CvGenerateRequest) -> dict:
    profile = (
        f"Profesional {payload.professionalTitle or 'multidisciplinario'} "
        f"con {payload.yearsOfExperience or 'experiencia relevante'} en "
        f"{payload.technicalSkills or 'diversas tecnologías y herramientas'}. "
        f"Cuenta con experiencia en {payload.experience or 'gestión de tareas y proyectos'}, "
        f"destacando por habilidades como {payload.softSkills or 'comunicación, proactividad y trabajo en equipo'}. "
        f"Interesado en {payload.interests or 'el aprendizaje continuo y la innovación'}, "
        f"con enfoque en aportar valor y lograr resultados medibles."
    )

    raw_text = f"""
    {payload.professionalTitle}
    {payload.technicalSkills}
    {payload.softSkills}
    {payload.languages}
    {payload.certifications}
    {payload.interests}
    """

    keywords = [
        item.strip()
        for item in raw_text.replace("\n", ",").split(",")
        if item.strip() and len(item.strip()) > 2
    ][:8]

    return {
        "profile": profile,
        "suggestedTitle": payload.professionalTitle or "Profesional en Desarrollo",
        "keywords": keywords,
    }


def generate_cv_with_ai(payload: CvGenerateRequest) -> dict:
    if not OPENAI_API_KEY:
        return build_fallback_response(payload)

    try:
        client = OpenAI(api_key=OPENAI_API_KEY)

        prompt = f"""
Eres un experto en reclutamiento y redacción de currículums.

Devuelve solo JSON válido con esta estructura:
{{
  "profile": "texto del perfil profesional optimizado",
  "suggestedTitle": "título profesional sugerido",
  "keywords": ["palabra1", "palabra2", "palabra3", "palabra4", "palabra5"]
}}

Datos del candidato:
Nombre: {payload.fullName}
Correo: {payload.email}
Teléfono: {payload.phone}
Ciudad: {payload.city}
Título profesional actual: {payload.professionalTitle}
Años de experiencia: {payload.yearsOfExperience}
Resumen breve: {payload.summary}
Experiencia: {payload.experience}
Educación: {payload.education}
Habilidades técnicas: {payload.technicalSkills}
Habilidades blandas: {payload.softSkills}
Idiomas: {payload.languages}
Certificaciones: {payload.certifications}
Proyectos: {payload.projects}
Intereses: {payload.interests}
"""

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            temperature=0.7,
            messages=[
                {
                    "role": "system",
                    "content": "Eres un experto en CVs y empleabilidad.",
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
        )

        content = response.choices[0].message.content or "{}"

        try:
            parsed = json.loads(content)
        except json.JSONDecodeError:
            parsed = {
                "profile": content,
                "suggestedTitle": payload.professionalTitle or "Profesional en Desarrollo",
                "keywords": [],
            }

        return parsed

    except Exception:
        return build_fallback_response(payload)