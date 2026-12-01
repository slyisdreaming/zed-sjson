(pair
  key: (key) @variable)

(pair
  key: (key
    (identifier) @variable))

[
  (string)
  (multiline_string)
] @string

(number) @constant.builtin
(boolean) @constant.builtin
(null) @constant.builtin
(identifier) @variable

[
  "="
  ":"
] @punctuation

[
  ","
] @punctuation.delimiter

[
  "{"
  "}"
  "["
  "]"
] @punctuation.bracket

(comment) @comment
