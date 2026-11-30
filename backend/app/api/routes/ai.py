from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from google import genai
from google.genai import errors as genai_errors

from app.core.config import settings


router = APIRouter()


class PromptRequest(BaseModel):

    prompt: str = Field(
        min_length=1,
        max_length=1000
    )


@router.post("/ai/smoke-test")
def gemini_smoke_test(payload: PromptRequest):

    if not settings.google_api_key:

        raise HTTPException(
            status_code=503,
            detail="GOOGLE_API_KEY is not configured."
        )

    try:

        with genai.Client(
            api_key=settings.google_api_key
        ) as client:

            response = client.models.generate_content(
                model=settings.google_model,
                contents=payload.prompt,
            )

        if not response.text:
            raise HTTPException(
                status_code=502,
                detail="Gemini returned an empty response."
            )

        return {
            "status": "success",
            "model": settings.google_model,
            "response": response.text,
        }

    except genai_errors.APIError as exc:

        raise HTTPException(
            status_code=502,
            detail=f"Gemini API request failed with code {exc.code}."
        ) from exc

    except HTTPException:
        raise

    except Exception as exc:

        raise HTTPException(
            status_code=502,
            detail="Gemini request failed. Check backend logs."
        ) from exc
