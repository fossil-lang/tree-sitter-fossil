import XCTest
import SwiftTreeSitter
import TreeSitterFossil

final class TreeSitterFossilTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_fossil())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Fossil grammar")
    }
}
