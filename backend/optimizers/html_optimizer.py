import re


def optimize_html(html_content: str):

    html_content = re.sub(
        r">\s+<",
        "><",
        html_content
    )

    html_content = re.sub(
        r"\s+",
        " ",
        html_content
    )

    return html_content.strip()