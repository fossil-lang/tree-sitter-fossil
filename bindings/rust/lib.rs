//! Tree-sitter grammar for the Fossil language

use tree_sitter_language::LanguageFn;

extern "C" {
    fn tree_sitter_fossil() -> *const ();
}

/// Returns the tree-sitter language for Fossil.
pub const LANGUAGE: LanguageFn = unsafe { LanguageFn::from_raw(tree_sitter_fossil) };

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_can_load_grammar() {
        let language = LANGUAGE.call();
        assert!(!language.is_null());
    }
}
