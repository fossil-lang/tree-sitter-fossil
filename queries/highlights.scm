; Keywords
["let" "const" "type" "trait" "impl" "for" "open" "as" "fn"] @keyword

; Builtin types
["int" "bool" "string"] @type.builtin

; Boolean literals
["true" "false"] @boolean

; Operators
["|>" "->" "=" "::" "." "#"] @operator

; Delimiters
["(" ")" "{" "}" "[" "]" "<" ">"] @punctuation.bracket
[","] @punctuation.delimiter

; Literals
(integer_literal) @number

; Simple strings
(simple_string) @string

; Interpolated strings
(interpolated_string "\"" @string)
(string_content) @string
(escape_sequence) @string.escape

; String interpolation delimiters and content
(interpolation "${" @punctuation.special)
(interpolation "}" @punctuation.special)
(interpolation expression: (identifier) @variable)
(interpolation expression: (interpolation_member_expression) @variable)
(interpolation_member_expression property: (identifier) @property)

; Comments
(comment) @comment

; Identifiers
(identifier) @variable

; Functions
(function_expression "fn" @keyword.function)
(parameter name: (identifier) @variable.parameter)

; Types
(type_statement name: (identifier) @type)
(named_type (path) @type)
(type_application constructor: (path) @type)

; Type providers (macros like csv!, shex!, json!, sql!)
(type_provider provider: (identifier) @function.macro)
(type_provider "!" @punctuation.special)

; Named arguments in provider calls
(named_argument name: (identifier) @variable.parameter)
(named_argument ":" @operator)

; Imports
(import_statement "open" @keyword.import)
(import_statement module: (path) @namespace)
(import_statement alias: (identifier) @namespace)

; Let bindings
(let_statement name: (identifier) @variable)

; Const bindings
(const_statement "const" @keyword)
(const_statement name: (identifier) @constant)

; Trait definitions
(trait_statement "trait" @keyword)
(trait_statement name: (identifier) @type)
(trait_method name: (identifier) @function)
(trait_method ":" @operator)

; Impl blocks
(impl_statement "impl" @keyword)
(impl_statement "for" @keyword)
(impl_statement trait: (identifier) @type)
(impl_statement type: (identifier) @type)
(impl_method name: (identifier) @function)

; Self keyword (as identifier)
((identifier) @variable.builtin
  (#eq? @variable.builtin "self"))

; Field access
(field_access_expression field: (identifier) @property)
(record_field name: (identifier) @property)
(record_type_field name: (identifier) @property)
(record_type_field ":" @operator)

; Function applications
(application_expression function: (path) @function)
(application_expression function: (identifier) @function)

; Attributes
(attribute "#" @punctuation.special)
(attribute "[" @punctuation.special)
(attribute "]" @punctuation.special)
(attribute name: (identifier) @attribute)

; Paths - namespace segments
(qualified_path (identifier) @namespace)
