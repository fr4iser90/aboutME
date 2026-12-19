# Terminal Commands Extension – Phase 1: File Analysis Commands

## Overview
Implement basic file analysis commands to support hacker game mechanics. This phase focuses on file inspection, type detection, and content analysis tools that are essential for puzzle solving and system exploration.

## Objectives
- [ ] Implement `file` command for file type detection
- [ ] Implement `strings` command for text extraction from files
- [ ] Implement `hexdump` command for hex view of file contents
- [ ] Implement `find` command for file searching with pattern matching
- [ ] Add file analysis commands to autocomplete system
- [ ] Create command handlers in separate module structure

## Deliverables
- File: `frontend/src/lib/commands/fileAnalysis.ts` - File analysis command handlers
- File: `frontend/src/lib/commandRegistry.ts` - Command registration system
- Update: `frontend/src/lib/terminalCommands.ts` - Integrate new commands
- Update: `frontend/src/lib/terminalAutocomplete.ts` - Add autocomplete support
- Update: `frontend/public/data/terminal-commands.json` - Add command definitions
- Update: `frontend/src/lib/fakeFilesystem.ts` - Add file analysis methods

## Dependencies
- Requires: Existing terminal command system
- Requires: FakeFileSystem with file access methods
- Blocks: Phase 2 (Process Management Commands)

## Estimated Time
4 hours

## Success Criteria
- [ ] All file analysis commands work correctly
- [ ] Commands integrate with existing permission system
- [ ] Autocomplete supports new commands
- [ ] File type detection works for different file types
- [ ] Text extraction handles various file formats
- [ ] Hex view displays file contents properly
- [ ] Find command supports pattern matching
- [ ] All commands follow existing error handling patterns

## Implementation Details

### File Analysis Commands
1. **file command**: Detect file type and format
   - Support common file types (text, binary, image, etc.)
   - Return descriptive file type information
   - Handle permission errors gracefully

2. **strings command**: Extract readable text from files
   - Filter out binary data
   - Support minimum length parameter
   - Handle large files efficiently

3. **hexdump command**: Display file contents in hex format
   - Support different output formats
   - Handle binary and text files
   - Limit output size for large files

4. **find command**: Search for files by name pattern
   - Support wildcard patterns
   - Search in current directory and subdirectories
   - Respect file permissions

### Technical Requirements
- All commands must use existing FakeFileSystem methods
- Commands must integrate with permission system
- Error handling must follow existing patterns
- Commands must support help text (--help option)
- All commands must be testable and maintainable

### File Structure
```
frontend/src/lib/commands/
├── fileAnalysis.ts          # File analysis command implementations
└── commandRegistry.ts       # Command registration and management
```

### Integration Points
- Terminal command processing in `terminalCommands.ts`
- Autocomplete system in `terminalAutocomplete.ts`
- Permission system integration
- File system access through FakeFileSystem
