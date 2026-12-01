name = "SJSON"
grammar = "sjson"
path_suffixes = ["sjson"]
line_comments = ["// "]
block_comment = ["/* ", " */"]
autoclose_before = ",]}"
brackets = [
    { start = "{", end = "}", close = true, newline = true },
    { start = "[", end = "]", close = true, newline = true },
    { start = "\"", end = "\"", close = true, newline = false, not_in = ["string", "multiline_string"] },
]
