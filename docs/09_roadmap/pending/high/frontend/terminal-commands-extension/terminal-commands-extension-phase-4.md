# Terminal Commands Extension – Phase 4: Permission Management Commands

## Overview
Implement permission management commands to simulate system administration and security tools. These commands will provide user management, permission control, and security analysis capabilities for the hacker game.

## Objectives
- [ ] Implement `chmod` command for permission changes
- [ ] Implement `chown` command for ownership changes
- [ ] Implement `sudo` command with restrictions
- [ ] Implement `groups` command for group listing
- [ ] Add permission management commands to autocomplete
- [ ] Integrate with existing permission system

## Deliverables
- File: `frontend/src/lib/commands/permissionManagement.ts` - Permission management command handlers
- Update: `frontend/src/lib/commandRegistry.ts` - Register permission commands
- Update: `frontend/src/lib/terminalCommands.ts` - Integrate permission commands
- Update: `frontend/src/lib/terminalAutocomplete.ts` - Add permission command autocomplete
- Update: `frontend/public/data/terminal-commands.json` - Add permission command definitions
- Update: `frontend/src/lib/fakeFilesystem.ts` - Add permission modification methods

## Dependencies
- Requires: Phase 3 completion (Network Analysis Commands)
- Requires: Existing permission system
- Requires: Command registry system
- Blocks: None (Final phase)

## Estimated Time
4 hours

## Success Criteria
- [ ] All permission management commands work correctly
- [ ] Permission changes are properly validated
- [ ] Ownership changes respect system rules
- [ ] Sudo command works with proper restrictions
- [ ] Group listing shows accurate information
- [ ] Commands integrate with existing permission system
- [ ] Autocomplete supports new commands
- [ ] All commands follow existing error handling patterns

## Implementation Details

### Permission Management Commands
1. **chmod command**: Change file permissions
   - Support symbolic and numeric permission modes
   - Validate permission changes
   - Handle recursive permission changes
   - Respect file ownership rules

2. **chown command**: Change file ownership
   - Support user and group ownership changes
   - Validate ownership changes
   - Handle recursive ownership changes
   - Check user and group existence

3. **sudo command**: Execute commands as another user
   - Support password authentication
   - Restrict available commands
   - Maintain session state
   - Handle permission escalation

4. **groups command**: List user groups
   - Show current user's groups
   - Display all system groups
   - Show group memberships
   - Support different output formats

### Permission System Integration
- Extend existing permission system
- Add permission modification methods
- Implement ownership change validation
- Create user and group management

### Technical Requirements
- Permission changes must be validated
- Commands must respect system security rules
- Sudo functionality must be secure
- Group management must be accurate
- All commands must support help text

### File Structure
```
frontend/src/lib/commands/
└── permissionManagement.ts  # Permission management command implementations
```

### Integration Points
- Existing permission system
- Command registry system
- Terminal command processing
- Autocomplete system
- File system for permission changes
- User management system
