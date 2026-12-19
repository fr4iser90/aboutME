# PIDEA - Project Details

## Use Case
A WebWrapper for local IDE, to interact with Chat/AI.

## Why I Built It
It started when I eventually found my work patterns. This means I was mostly always sending the same prompts to work and code with. The constant repetition made me look again to see if I could run Cursor IDE externally. That's when I came across the CDP protocol, didn't work first time. Had several days later a new Idea for another approach and cursor created scripts to auto fetch selectors etc and I was able to use it via Playwright.

## How to Use
**Prerequisites:** Have IDE, start debug etc. (currently WIP)

## Actual State
Is currently WIP

## Development Story
It was relatively difficult at the beginning, but then I asked Cursor if it could do it. It then wrote selector tests for the port and then one thing led to another. At first everything was hardcoded - simple prompt injection and a bit of chat, and tried IDE mirroring. Then I refactored it a bit so that it's port-based and recognizes that. It evolved further because version changes led to selector changes and the whole thing was bricked. Now I was improving auth etc., since I don't have really deep knowledge of security etc. Want to add multilayer interfaces etc. - mother AI for all projects, project AI, and individual interfaces, memory management context etc.

## Tech Stack
**Languages:** JavaScript (95.5%), CSS (4.3%), Shell (0.1%), PowerShell (0.1%), Batchfile (0.0%), Dockerfile (0.0%)
**Frontend:** React
**Backend:** Node.js
**Database:** Postgres, SQLite
**Container:** Docker, Docker Compose
**Web Server:** Nginx
**Architecture:** Monorepo (frontend/, backend/, database/, nginx/, monitoring/, tools/, scripts/)
**IDE Integration:** Cursor IDE, VS Code (experimental)
**Tools:** Playwright, CDP Protocol
**Development:** npm

## Future Plans

- Multilayer system, Meta Layer for overall Project Management, can communicate with all layers and layers can communicate with each other
- Project Management Layer for overall Project Management, can communicate with project layers interfaces and project layers interfaces can communicate with each other
- Current Interface: Cursor IDE | To implement more IDEs (VS Code, IntelliJ, etc.), Webchat interface, Api interface, etc.
- Advanced AI features and context awareness
- Implement more workflow features like validation, error handling, etc.
- Plugin system for community extensions
- Mobile app companion
- Cloud synchronization features