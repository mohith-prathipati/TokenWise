import htmlmin


def optimize_html(html_content: str):

    minified_html = htmlmin.minify(
        html_content,
        remove_comments=True,
        remove_empty_space=True
    )

    return minified_html