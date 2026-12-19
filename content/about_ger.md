# Hi, ich bin Patrick! 👋

Ich bin Krankenpfleger und in meiner Freizeit ein leidenschaftlicher Tech-Enthusiast. Meine Reise in die Welt der Technologie begann aus Neugier und hat sich zu einer tiefen Leidenschaft für kreative Projekte und Problemlösungen entwickelt.

## Was ich mache

- **Homelab-Betrieb**: Minipc mit NixOS homelab (1 Core srv, 1 testing server), 1 aktiver raspi für pi-hole, Gamingpc NixOS 
- **NixOS**: Eine NixOS Config für alle meine devices, mit hardware erkennung / desktop / server setup
- **Automation**: Baue Tools und Workflows, die das Leben einfacher machen
- **Lernen**: Erkunde ständig neue Technologien und verbessere meine Skills

## Meine Tech-Reise

Mein Coding-Abenteuer begann mit einfachen Scripts, bots und ist zu komplexeren Anwendungen gewachsen. Ich liebe die Herausforderung, Probleme zu lösen und die Befriedigung, wenn nach wochenlangen Error-Meldungen dann doch auf einmal was funktioniert. Ich bin in solchen Problemen sehr ausdauernd.

### Aktuelle Schwerpunkte

- **Homelab**: Server, Container und Netzwerk-Infrastruktur
- **NixOS**: Reproduzierbare Systemkonfigurationen
- **Automation**: Scripts und Tools für den Alltag
- **Security**: Sichere Anwendungen und Verständnis für Schwachstellen

## Außerhalb der Technik

Wenn ich nicht gerade an Technik-Projekten arbeite, findest du mich an der Pleiße.

## Über die "Vibecoder"-Frage

### Was ist ein Vibecoder?

Was ist ein Vibecoder, was kann ein Vibecoder? Die großen Versprechen der Industrie versuchen den Leuten schnelles Projekt Building mit Web-Buildern schmackhaft zu machen. Die Workflows davon sind nicht schlecht und führen auch oft zu einem MVP. Codeverständnis sollte auf semantischer Ebene da sein, um halbwegs die Flows zu verstehen. IDE und AI helfen gut dabei, komplizierte Funktionen in einfache Worte auszudrücken oder ganze Abfolgen zu verstehen und zu übersetzen.

### Meine ersten Erfahrungen mit AI

Meine wichtigste Lektion war zu verstehen, was da geändert wurde, welches Signal führt zu was? - Falseflags schnell zu erkennen und die AI besser zu leiten. Am Anfang musste ich noch alles von Web in Code und umgekehrt kopieren. Mein erstes NixOS/Debian Homelab-Setup habe ich via nano im terminal und ChatGPT Web gemacht, das Context Window war damals ziemlich mickrig. Dadurch verstand ich aber auch schnell, dass es essentiell ist, nur die korrekten Daten/Code-Snippets an LLM weiterzugeben. Sonst baut die AI jedes Mal wieder auf neuem auf, ignoriert Vorhandenes oder nutzt einfach andere Variablen. Dieses Verständnis ist essentiell, wenn man mit AI arbeiten will.

Wie groß ist der Context Window, wann versaut man den? (AI cached Code, User editiert manuell Code/setzt zurück etc. / AI hat aber noch gecachten Code und somit einen komplett anderen Stand.)

### Entwicklung der Tools und Workflows

Ich habe diese "Selbstkastei", wie es ein Freund nennt, lange betrieben. Habe dann einmal VSCode benutzt und war überwältigt, was für ein Tool Developer haben. Ich lernte zügig Git kennen und es zu nutzen - WAS UNMENGEN an Zeit gespart hat! Mein Workflow hat sich immens schnell verbessert. Es ging weiter, dass ich meine ganze Umgebung mehr angepasst habe, das Drumherum, Alias-System, Deploy-Pipes für Server etc. Damit begannen meine ersten Automatisierungen in Dev. (In meiner Jugend habe ich gerne Sachen via AutoHotkey Pixel-Detection automatisiert.)

So entstand erstmal meine NixOS config, danach dann meine erste webpage mit backend und datenbank. Da lernte ich dann libs nutzen, aber wusste auch das ich niemals sicher sein kann das ich alle Security standards erfülle. Das führte dann zu den nächsten Projekten, die nach Vulnerabilities schauten security scans machen und die Sicherheit erhöhen.

### Herausforderungen und Frustrationen

Jedes Projekt entstand irgendwie und hatte keine richtige Struktur, meist direkt MVP monolithisch und dann hab ich es versucht auseinander zu klamüsern und modular skalierbar zu machen. Ich sagte oftmals was ich haben will, die AI hat aber die codebase nicht beachtet, was dann schnell zu Frustrationen und Missverständnissen führte. Emotionen kochten oft auf und dann führte oftmals zu Ragecoding. "Take a step back, and take a deep breath" - diesen Rat hätte ich am Anfang öfter befolgen sollen. Das führte dazu, dass ich versucht habe, meine Prompts zu vereinheitlichen, die Suche nach dem goldenen Prompt. Es gibt viele verschiedene Ansätze, habe mir auch einige angeschaut, aber war meist unzufrieden mit dem Plan-Output - zu undetailliert, was wird wo gemacht etc.

### Aktuelle Lösung und Pidea-Projekt

Ich habe nun endlich die korrekten Prompts gefunden und kam dann auch zu meinem Workflow-System. Ich nutzte die Patterns, machte nur noch task create und execute, was oftmals zum singleshot erfolg führte, manchmal bedurfte es auch noch debugging, und seltensten waren auch die komplett falsch und mussten reviewed werden. Diese ganzen dinge sind immer wieder Sachen die ich eigentlich drum herum um meine Projekte gemacht habe. Das führte dazu das ich versucht habe auf meine Cursor IDE zuzugreifen. Die dinge die ich immer wieder mache task + md files in chat posten wollte ich automatisieren.

Dachte okay, wenn ich schon IDE etc. bedienen kann und Prompts geben kann, automatisieren wir alles, so wie die Web-Builder mit Preview etc. Ich habe das Gefühl, dass viele Vibecoder diese Ebenen durchgehen: Anfangs kleines Projekt läuft → wächst → schwerer zu bearbeiten, führt zu mehr Frust → Stagnation → improved new project → dann steigt man aber auch in den Projekten oft gleich auf viel größere, komplexere Projekte um, weil man weiß, was alles möglich ist.

Und nun bin ich zu meinem aktuellen großen Projekt Pidea gekommen, dass ich alle Projekte am Ende über eine Meta-Interface bearbeiten, Task etc. machen kann. Oder in den Projekt-Interfaces nur direkt. Das ist aber alles noch ein Traum. Aktuell kann ich nur Cursor IDE bedienen, simple Workflows wie Task-Erstellung/Execute/Review (mit Prompts auf Codebase, new Git-Branch-Erstellung etc.). Durch dieses ständige Wachsen muss ich auch ständig die Struktur ändern, da ich nun nicht nur noch IDEs bedienen will und somit von Port-bezogen auf Projekt-bezogen wechsel - ändern sich natürlich die kompletten Grundstrukturen, die Interface-Schnittstellen für API/Web etc. einbauen. Solche Probleme sind bei uns Vibecodern stark vertreten, weil ich mir oftmals nicht genug Zeit im Voraus nehme.

Das sind zwar tolle Projekte, aber der Traum das ich das einfach exponieren ins internet, mich dann unterwegs da einloggen kann, oder wie whatsapp meine Interfaces bedienen kann liegt noch in weiter ferne. Aktuell gehts nur via VPN, weil mir www zu unsicher wäre. Das ist aber bei vielen Vibecodern anders.

### Fazit und Warnung vor den Risiken

So, und um nun wieder auf die "Vibecoder" Frage zurückzukehren. Was kann ein Vibecoder: MVP erstellen, neue Ideen, Strukturen finden. Alles mögliche vernetzen.
Aber die große Challenge ist dann das Exponieren. Wie funktionieren Datenbanken, Abfragen, Performance, SECURITY. Wann update ich was. Habe ich eine pipe, das ich kritische CVE direkt schließe, was mach ich bei bugs. Das verschweigt die Industrie, versucht das mit "full auth backend database" zu verkaufen, was für viele Leute eine teure falle werden kann. Ich kann jedem nur empfehlen erstmal die Projekte selber zu hosten wenn da keine kunden oder sonstiges involviert ist. Man sollte sich grundlegend Gedanken machen für was / wen ist das Projekt. Ist es Wert ein hobby Projekt zur Arbeit zu machen. Welche Absicherungen sind vorhanden. Was mach ich im Notfall. 

## Lass uns vernetzen

Ich bin immer begeistert, an interessanten Projekten zu arbeiten oder neue Ideen zu diskutieren. Melde dich gerne, wenn du zusammenarbeiten möchtest oder einfach nur über Technologie plaudern willst!

---

*"Just vibe coding" - weil Programmieren Spaß machen und kreativ sein sollte! 🚀*
