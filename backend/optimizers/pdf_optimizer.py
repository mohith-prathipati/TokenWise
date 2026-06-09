from markitdown import MarkItDown

md = MarkItDown()


def optimize_pdf(file_path):

    result = md.convert(file_path)

    return result.text_content