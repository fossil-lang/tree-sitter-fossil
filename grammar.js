/**
 * Tree-sitter grammar for the Fossil language
 *
 * A functional language for living data manipulation
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'fossil',

  extras: $ => [
    /\s/,
    $.comment,
  ],

  word: $ => $.identifier,

  conflicts: $ => [
    [$._expression, $.path],
    [$.record_expression, $.block_expression],
    [$.expression_statement, $.block_expression],
  ],

  rules: {
    source_file: $ => repeat($._statement),

    // ===== STATEMENTS =====

    _statement: $ => choice(
      $.import_statement,
      $.let_statement,
      $.type_statement,
      $.expression_statement,
    ),

    import_statement: $ => seq(
      'open',
      field('module', $.path),
      optional(seq(
        'as',
        field('alias', $.identifier)
      ))
    ),

    let_statement: $ => seq(
      'let',
      field('name', $.identifier),
      optional(seq(':', field('type', $._type))),
      '=',
      field('value', $._expression)
    ),

    type_statement: $ => seq(
      'type',
      field('name', $.identifier),
      '=',
      field('definition', $._type)
    ),

    expression_statement: $ => $._expression,

    // ===== EXPRESSIONS =====

    _expression: $ => choice(
      $.literal,
      $.identifier,
      $.path,
      $.unit_expression,
      $.list_expression,
      $.record_expression,
      $.function_expression,
      $.application_expression,
      $.field_access_expression,
      $.pipe_expression,
      $.block_expression,
      $.parenthesized_expression,
    ),

    // Pipe has lowest precedence (1)
    pipe_expression: $ => prec.left(1, seq(
      field('left', $._expression),
      '|>',
      field('right', $._expression)
    )),

    // Field access has highest precedence (10)
    field_access_expression: $ => prec.left(10, seq(
      field('expression', $._expression),
      '.',
      field('field', $.identifier)
    )),

    function_expression: $ => seq(
      'fn',
      field('parameters', $.parameter_list),
      '->',
      field('body', $._expression)
    ),

    parameter_list: $ => seq(
      '(',
      optional(seq(
        $.parameter,
        repeat(seq(',', $.parameter)),
        optional(',')
      )),
      ')'
    ),

    parameter: $ => seq(
      field('name', $.identifier),
      optional(seq(':', field('type', $._type)))
    ),

    application_expression: $ => prec(5, seq(
      field('function', choice($.path, $.identifier)),
      field('arguments', $.argument_list)
    )),

    argument_list: $ => seq(
      '(',
      optional(seq(
        $._expression,
        repeat(seq(',', $._expression)),
        optional(',')
      )),
      ')'
    ),

    list_expression: $ => seq(
      '[',
      optional(seq(
        $._expression,
        repeat(seq(',', $._expression)),
        optional(',')
      )),
      ']'
    ),

    record_expression: $ => seq(
      '{',
      optional(seq(
        $.record_field,
        repeat(seq(',', $.record_field)),
        optional(',')
      )),
      '}'
    ),

    record_field: $ => seq(
      field('name', $.identifier),
      '=',
      field('value', $._expression)
    ),

    block_expression: $ => seq(
      '{',
      repeat($._statement),
      optional($._expression),
      '}'
    ),

    unit_expression: $ => seq('(', ')'),

    parenthesized_expression: $ => seq(
      '(',
      $._expression,
      ')'
    ),

    // ===== TYPES =====

    _type: $ => choice(
      $.primitive_type,
      $.unit_type,
      $.named_type,
      $.list_type,
      $.record_type,
      $.function_type,
      $.type_application,
      $.type_provider,
      $.parenthesized_type,
    ),

    primitive_type: $ => choice('int', 'bool', 'string'),

    unit_type: $ => seq('(', ')'),

    named_type: $ => $.path,

    list_type: $ => seq('[', field('element', $._type), ']'),

    function_type: $ => prec.right(seq(
      '(',
      optional(seq(
        $._type,
        repeat(seq(',', $._type)),
        optional(',')
      )),
      ')',
      '->',
      field('return', $._type)
    )),

    record_type: $ => seq(
      '{',
      optional(seq(
        $.record_type_field,
        repeat(seq(',', $.record_type_field)),
        optional(',')
      )),
      '}'
    ),

    record_type_field: $ => seq(
      repeat($.attribute),
      field('name', $.identifier),
      ':',
      field('type', $._type)
    ),

    type_application: $ => prec(8, seq(
      field('constructor', $.path),
      '<',
      seq(
        $._type,
        repeat(seq(',', $._type)),
        optional(',')
      ),
      '>'
    )),

    type_provider: $ => prec(8, seq(
      field('provider', $.path),
      '<',
      seq(
        $.literal,
        repeat(seq(',', $.literal)),
        optional(',')
      ),
      '>'
    )),

    parenthesized_type: $ => seq('(', $._type, ')'),

    // ===== ATTRIBUTES =====

    attribute: $ => seq(
      '#',
      '[',
      field('name', $.identifier),
      optional(seq(
        '(',
        optional(seq(
          choice($.literal, $.identifier),
          repeat(seq(',', choice($.literal, $.identifier))),
          optional(',')
        )),
        ')'
      )),
      ']'
    ),

    // ===== LITERALS =====

    literal: $ => choice(
      $.integer_literal,
      $.string_literal,
      $.boolean_literal,
    ),

    integer_literal: $ => /[0-9]+/,

    string_literal: $ => /"([^"\\]|\\.)*"/,

    boolean_literal: $ => choice('true', 'false'),

    // ===== IDENTIFIERS & PATHS =====

    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,

    path: $ => choice(
      $.identifier,
      $.qualified_path,
    ),

    qualified_path: $ => seq(
      $.identifier,
      repeat1(seq('::', $.identifier))
    ),

    // ===== COMMENTS =====

    comment: $ => token(seq('//', /.*/)),
  }
});
