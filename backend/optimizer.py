import ollama

def optimize_prompt(prompt: str):

    response = ollama.chat(
        model="mistral",
        messages=[
            {
                "role": "user",
                "content": f"""
Rewrite the following prompt using fewer tokens.

Requirements:
- Preserve the exact meaning
- Preserve all instructions
- Do not explain anything
- Do not add new information
- Return ONLY the rewritten prompt

Prompt:
{prompt}
"""
            }
        ],
        options={
            "temperature": 0.1
        }
    )

    return response["message"]["content"].strip()