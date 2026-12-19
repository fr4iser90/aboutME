# Hi, I'm Patrick! 👋

I'm a nurse and in my free time a passionate tech enthusiast. My journey into the world of technology began out of curiosity and has developed into a deep passion for creative projects and problem-solving.

## What I do

- **Homelab Operations**: Minipc with NixOS homelab (1 Core srv, 1 testing server), 1 active raspi for pi-hole, Gamingpc NixOS 
- **NixOS**: A NixOS config for all my devices, with hardware detection / desktop / server setup
- **Automation**: Building tools and workflows that make life easier
- **Learning**: Constantly exploring new technologies and improving my skills

## My Tech Journey

My coding adventure started with simple scripts and bots and has grown into more complex applications. I love the challenge of solving problems and the satisfaction when after weeks of error messages, something finally works. I'm very persistent with such problems.

### Current Focus Areas

- **Homelab**: Servers, containers and network infrastructure
- **NixOS**: Reproducible system configurations
- **Automation**: Scripts and tools for everyday life
- **Security**: Secure applications and understanding vulnerabilities

## Outside of Technology

When I'm not working on tech projects, you'll find me at the Pleiße river.

## About the "Vibecoder" Question

### What is a Vibecoder?

What is a vibecoder, what can a vibecoder do? The big promises of the industry try to make rapid project building with web builders appealing to people. The workflows aren't bad and often lead to an MVP. Code understanding should be there on a semantic level to understand the flows somewhat. IDEs and AI help well with expressing complicated functions in simple words or understanding and translating entire sequences.

### My First Experiences with AI

My most important lesson was understanding what was changed, which signal leads to what? - Quickly recognizing false flags and better guiding the AI. At the beginning, I still had to copy everything from web to code and vice versa. I made my first NixOS/Debian homelab setup via nano in terminal and ChatGPT web, the context window was quite meager back then. This made me quickly understand that it's essential to only pass the correct data/code snippets to the LLM. Otherwise, the AI builds everything from scratch again each time, ignores existing things, or simply uses different variables. This understanding is essential when working with AI.

How big is the context window, when do you mess it up? (AI caches code, user manually edits code/resets etc. / AI still has cached code and thus a completely different state.)

### Development of Tools and Workflows

I operated this "self-flagellation", as a friend calls it, for a long time. Then I used VSCode once and was overwhelmed by what a tool developers have. I quickly learned Git and how to use it - WHICH SAVED TREMENDOUS amounts of time! My workflow improved immensely quickly. It continued that I adapted my entire environment more, the surroundings, alias system, deploy pipes for servers etc. This began my first automations in dev. (In my youth, I liked to automate things via AutoHotkey pixel detection.)

So first my NixOS config emerged, then my first webpage with backend and database. There I learned to use libs, but also knew that I could never be sure that I fulfill all security standards. This led to the next projects that looked for vulnerabilities, made security scans and increased security.

### Challenges and Frustrations

Every project emerged somehow and had no proper structure, mostly directly MVP monolithic and then I tried to disentangle it and make it modular scalable. I often said what I want, but the AI didn't consider the codebase, which quickly led to frustrations and misunderstandings. Emotions often boiled up and then often led to rage coding. "Take a step back, and take a deep breath" - I should have followed this advice more often at the beginning. This led to me trying to standardize my prompts, the search for the golden prompt. There are many different approaches, I looked at some too, but was mostly unsatisfied with the plan output - too undetailed, what gets done where etc.

### Current Solution and Pidea Project

I have now finally found the correct prompts and then came to my workflow system. I used the patterns, only did task create and execute, which often led to single-shot success, sometimes still needed debugging, and rarely were completely wrong and had to be reviewed. All these things are repeatedly things that I actually did around my projects. This led to me trying to access my Cursor IDE. The things I repeatedly do - task + md files posting in chat - I wanted to automate.

Thought okay, if I can already operate IDE etc. and give prompts, let's automate everything, like the web builders with preview etc. I have the feeling that many vibecoders go through these levels: Initially small project runs → grows → harder to edit, leads to more frustration → stagnation → improved new project → but then you also often jump to much larger, more complex projects because you know what's all possible.

And now I came to my current big project Pidea, that I can edit all projects in the end via a meta-interface, tasks etc. Or directly in the project interfaces. But that's all still a dream. Currently I can only operate Cursor IDE, simple workflows like task creation/execute/review (with prompts on codebase, new git branch creation etc.). Through this constant growth I also constantly have to change the structure, since I now don't just want to operate IDEs anymore and thus switch from port-based to project-based - naturally the complete basic structures change, the interface connections for API/web etc. Such problems are strongly represented among us vibecoders, because I often don't take enough time in advance.

These are great projects, but the dream that I can simply expose it to the internet, then log in there on the go, or operate my interfaces like WhatsApp is still far away. Currently it only works via VPN, because www would be too unsafe for me. But that's different for many vibecoders.

### Conclusion and Warning About the Risks

So, and to return to the "vibecoder" question. What can a vibecoder do: Create MVP, find new ideas, structures. Connect everything possible.
But the big challenge is then the exposure. How do databases work, queries, performance, SECURITY. When do I update what. Do I have a pipe that I close critical CVEs directly, what do I do with bugs. The industry hides this, tries to sell it with "full auth backend database", which can become an expensive trap for many people. I can only recommend everyone to first host the projects themselves if there are no customers or such involved. You should fundamentally think about what/whom the project is for. Is it worth making a hobby project into work. What safeguards are available. What do I do in an emergency.

## Let's Connect

I'm always excited to work on interesting projects or discuss new ideas. Feel free to reach out if you want to collaborate or just chat about technology!

---

*"Just vibe coding" - because programming should be fun and creative! 🚀*
