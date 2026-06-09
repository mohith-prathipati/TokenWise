from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi import UploadFile, File
import os

from optimizers.optimizer import optimize_prompt
from optimizers.html_optimizer import optimize_html
from optimizers.pdf_optimizer import optimize_pdf
from utils.token_counter import count_tokens

app = FastAPI(title="TokenWise API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class OptimizeRequest(BaseModel):
    content: str
    input_type: str


@app.get("/")
def home():
    return {
        "message": "TokenWise API Running"
    }


@app.post("/optimize")
def optimize(data: OptimizeRequest):

    original_content = data.content.strip()

    original_tokens = count_tokens(
        original_content
    )

    # Select optimization method
    if data.input_type == "html":
        optimized_content = optimize_html(
            original_content
        )
    else:
        optimized_content = optimize_prompt(
            original_content
        )

    optimized_content = optimized_content.strip()

    optimized_tokens = count_tokens(
        optimized_content
    )

    # Safety Check
    if optimized_tokens >= original_tokens:
        optimized_content = original_content
        optimized_tokens = original_tokens

    tokens_saved = (
        original_tokens - optimized_tokens
    )

    reduction_percentage = round(
        (tokens_saved / original_tokens) * 100,
        2
    ) if original_tokens > 0 else 0

    efficiency_score = min(
        100,
        round(
            50 + (reduction_percentage * 2)
        )
    )

    # Efficiency Grade
    if reduction_percentage >= 40:
        grade = "A+"
    elif reduction_percentage >= 25:
        grade = "A"
    elif reduction_percentage >= 15:
        grade = "B"
    elif reduction_percentage >= 5:
        grade = "C"
    else:
        grade = "D"

    return {
        "input_type": data.input_type,
        "original_content": original_content,
        "optimized_content": optimized_content,
        "original_tokens": original_tokens,
        "optimized_tokens": optimized_tokens,
        "tokens_saved": tokens_saved,
        "reduction_percentage": reduction_percentage,
        "efficiency_score": efficiency_score,
        "grade": grade
    }
    
@app.post("/optimize-pdf")
async def optimize_pdf_route(
    file: UploadFile = File(...)
):
    
    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as f:
        f.write(await file.read())

    markdown_content = optimize_pdf(
        file_path
    )

    markdown_tokens = count_tokens(
        markdown_content
    )

    return {
        "file_name": file.filename,
        "markdown_content": markdown_content,
        "markdown_tokens": markdown_tokens
    }