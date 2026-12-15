# Task routing examples

Expected route for sample prompts. Use as a manual eval set: give the prompt to an agent with only `skillpilot-nexus` installed and check which skill it loads.

| Prompt | Expected |
|---|---|
| "Show me how a Cessna's landing gear retracts, as something I can take apart" | `teardown` |
| "Make a 3D cutaway of a gearbox with a video tour" | `teardown` |
| "An isometric figure of a dial indicator for our docs page" | `anatomy` |
| "Premium Linear-style illustration of a mechanical keyboard switch" | `anatomy` |
| "A line that makes 2,000 e-bike motors a day; where's the bottleneck?" | `factory` |
| "Simulate a bakery that bakes 10,000 croissants an hour" | `factory` |
| "How semaglutide acts on GLP-1 receptors, as an interactive figure" | `anima` |
| "The anatomy of a neuron's synapse" | `anima` |
| "The anatomy of a mechanical watch" | `anatomy` |
| "A clickable hand-drawn sheet of how a vending machine handles coins" | `tinycharts` |
| "Architecture diagram of our API gateway, export as SVG" | `seecode` |
| "Turn this Mermaid sequence diagram into a clean animated one" | `seecode` |
| "Bar chart of monthly signups from this CSV" | `seecode` |
| "Review this settings page for accessibility and layout issues" | `ui-ux` |
| "Write a cold email to a VP Eng at a Series A startup" | `sales` |
| "They said 'no budget this quarter', how do I reply?" | `sales` |
| "Explain how gears work" (no visual asked) | none, answer directly |
| "Draw a factory" (no numbers, unclear) | ask one question: simulation (`factory`) or figure (`anatomy`) |
