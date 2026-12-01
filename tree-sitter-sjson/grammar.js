module.exports = grammar({
  name: 'sjson',

  extras: $ => [
    /\s/,
    $.comment,
  ],

  rules: {
    document: $ => choice(
      $.object,
      repeat($._member)
    ),

    _member: $ => seq(
      $.pair,
      optional(',')
    ),

    pair: $ => seq(
      field('key', $.key),
      choice('=', ':'),
      field('value', $._value)
    ),

    key: $ => choice(
      $.identifier,
      $.string
    ),

    _value: $ => choice(
      $.object,
      $.array,
      $.multiline_string,
      $.string,
      $.number,
      $.boolean,
      $.null,
      $.identifier
    ),

    object: $ => seq(
      '{',
      repeat($._member),
      '}'
    ),

    array: $ => seq(
      '[',
      repeat(seq($._value, optional(','))),
      ']'
    ),

    identifier: $ => /[a-zA-Z_$][a-zA-Z0-9_$-]*/,

    multiline_string: $ => token(seq(
      '"""',
      repeat(choice(
        /[^"]/,
        /"[^"]/,
        /""[^"]/
      )),
      '"""'
    )),

    string: $ => choice(
      seq('"', repeat(choice(/[^"\\]+/, /\\./)), '"'),
      seq("'", repeat(choice(/[^'\\]+/, /\\./)), "'")
    ),

    number: $ => /-?\d+(\.\d+)?([eE][+-]?\d+)?/,

    boolean: $ => choice('true', 'false'),

    null: $ => 'null',

    comment: $ => token(choice(
      seq('//', /.*/),
      seq('/*', /[^*]*\*+([^/*][^*]*\*+)*/, '/')
    ))
  }
});
