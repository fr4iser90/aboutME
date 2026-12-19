# Terminal Commands Extension – Phase 2: Process Management Commands

## Overview
Implement process management commands to simulate system monitoring and process control. These commands will provide system information and process manipulation capabilities for the hacker game.

## Objectives
- [ ] Implement `ps` command for process listing
- [ ] Implement `lsof` command for open files listing
- [ ] Implement `top` command for process monitoring
- [ ] Implement `kill` command for process termination
- [ ] Add process management commands to autocomplete
- [ ] Create simulated process data structure

## Deliverables
- File: `frontend/src/lib/commands/processManagement.ts` - Process management command handlers
- File: `frontend/src/lib/processSimulator.ts` - Simulated process data and management
- Update: `frontend/src/lib/commandRegistry.ts` - Register process commands
- Update: `frontend/src/lib/terminalCommands.ts` - Integrate process commands
- Update: `frontend/src/lib/terminalAutocomplete.ts` - Add process command autocomplete
- Update: `frontend/public/data/terminal-commands.json` - Add process command definitions

## Dependencies
- Requires: Phase 1 completion (File Analysis Commands)
- Requires: Command registry system
- Blocks: Phase 3 (Network Analysis Commands)

## Estimated Time
4 hours

## Success Criteria
- [ ] All process management commands work correctly
- [ ] Process listing shows realistic system processes
- [ ] Process monitoring updates in real-time
- [ ] Process termination works with proper permissions
- [ ] Open files listing shows file associations
- [ ] Commands integrate with permission system
- [ ] Autocomplete supports new commands
- [ ] All commands follow existing error handling patterns

## Implementation Details

### Process Management Commands
1. **ps command**: List running processes
   - Show process ID, name, user, CPU usage, memory usage
   - Support different output formats (-aux, -ef, etc.)
   - Filter processes by user or name

2. **lsof command**: List open files and network connections
   - Show files opened by processes
   - Display network connections
   - Support filtering by process or file

3. **top command**: Real-time process monitoring
   - Display processes sorted by CPU usage
   - Update display periodically
   - Show system load and memory usage

4. **kill command**: Terminate processes
   - Support different signal types
   - Check process ownership and permissions
   - Handle process not found errors

### Simulated Process Data
- Create realistic process list with common system processes
- Simulate CPU and memory usage patterns
- Track file associations and network connections
- Implement process lifecycle simulation

### Technical Requirements
- Process data must be realistic and educational
- Commands must respect permission system
- Real-time updates must be performant
- Process termination must be safe and controlled
- All commands must support help text

### File Structure
```
frontend/src/lib/commands/
├── processManagement.ts     # Process management command implementations
└── processSimulator.ts      # Simulated process data and management
```

### Integration Points
- Command registry system
- Terminal command processing
- Autocomplete system
- Permission system integration
- File system access for lsof command
