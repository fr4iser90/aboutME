# Terminal Commands Extension – Phase 3: Network Analysis Commands

## Overview
Implement network analysis commands to simulate network monitoring and analysis tools. These commands will provide network information and connection analysis capabilities for the hacker game.

## Objectives
- [ ] Implement `netstat` command for network status
- [ ] Implement `ss` command for socket status
- [ ] Implement `ping` command for network testing
- [ ] Implement `nmap` command for port scanning
- [ ] Add network analysis commands to autocomplete
- [ ] Create simulated network data structure

## Deliverables
- File: `frontend/src/lib/commands/networkAnalysis.ts` - Network analysis command handlers
- File: `frontend/src/lib/networkSimulator.ts` - Simulated network data and connections
- Update: `frontend/src/lib/commandRegistry.ts` - Register network commands
- Update: `frontend/src/lib/terminalCommands.ts` - Integrate network commands
- Update: `frontend/src/lib/terminalAutocomplete.ts` - Add network command autocomplete
- Update: `frontend/public/data/terminal-commands.json` - Add network command definitions

## Dependencies
- Requires: Phase 2 completion (Process Management Commands)
- Requires: Command registry system
- Blocks: Phase 4 (Permission Management Commands)

## Estimated Time
4 hours

## Success Criteria
- [ ] All network analysis commands work correctly
- [ ] Network status shows realistic connections
- [ ] Socket status displays proper information
- [ ] Ping command simulates network latency
- [ ] Port scanning works with realistic results
- [ ] Commands integrate with permission system
- [ ] Autocomplete supports new commands
- [ ] All commands follow existing error handling patterns

## Implementation Details

### Network Analysis Commands
1. **netstat command**: Display network connections and routing tables
   - Show active connections (TCP, UDP)
   - Display listening ports
   - Show routing table information
   - Support different output formats

2. **ss command**: Display socket statistics
   - Show socket information
   - Display connection states
   - Filter by protocol or state
   - More detailed than netstat

3. **ping command**: Test network connectivity
   - Simulate ping to different hosts
   - Show response times and packet loss
   - Support different packet sizes
   - Handle unreachable hosts

4. **nmap command**: Network port scanner
   - Scan for open ports on target hosts
   - Detect service versions
   - Support different scan types
   - Show scan results in readable format

### Simulated Network Data
- Create realistic network topology
- Simulate common services and ports
- Implement network latency simulation
- Track connection states and statistics

### Technical Requirements
- Network data must be educational and realistic
- Commands must respect permission system
- Port scanning must be safe and controlled
- Network simulation must be performant
- All commands must support help text

### File Structure
```
frontend/src/lib/commands/
├── networkAnalysis.ts       # Network analysis command implementations
└── networkSimulator.ts      # Simulated network data and connections
```

### Integration Points
- Command registry system
- Terminal command processing
- Autocomplete system
- Permission system integration
- Process management for network connections
