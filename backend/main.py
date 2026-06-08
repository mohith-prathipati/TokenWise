from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from optimizer import optimize_prompt
from token_counter import count_tokens

app = FastAPI(title="TokenWise API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PromptRequest(BaseModel):
    prompt: str


@app.get("/")
def home():
    return {
        "message": "TokenWise API Running"
    }


@app.post("/optimize")
def optimize(data: PromptRequest):

    original_prompt = data.prompt.strip()

    original_tokens = count_tokens(original_prompt)

    optimized_prompt = optimize_prompt(original_prompt).strip()

    optimized_tokens = count_tokens(optimized_prompt)

    # Safety Check
    if optimized_tokens >= original_tokens:
        optimized_prompt = original_prompt
        optimized_tokens = original_tokens

    tokens_saved = original_tokens - optimized_tokens

    reduction_percentage = round(
        (tokens_saved / original_tokens) * 100,
        2
    ) if original_tokens > 0 else 0

    # Prompt Efficiency Score (0-100)
    efficiency_score = min(
        100,
        round(
            50 + (reduction_percentage * 2)
        )
    )

    return {
        "original_prompt": original_prompt,
        "optimized_prompt": optimized_prompt,
        "original_tokens": original_tokens,
        "optimized_tokens": optimized_tokens,
        "tokens_saved": tokens_saved,
        "reduction_percentage": reduction_percentage,
        "efficiency_score": efficiency_score
    }