(pair
  key: (key) @variable)

[
  (string)
  (multiline_string)
] @string

(number) @number
(boolean) @boolean
(null) @constant.builtin
(identifier) @constant

[
  "="
  ":"
] @operator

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
