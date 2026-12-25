# Connect one search provider

Use this with the provider the reader selected. Respect existing restrictions and get explicit consent before widening access. If you can’t change local settings, explain how the reader can follow the manual instructions in the guide.

## Before changing anything

1. Identify the app and the place the reader uses it. A desktop app and a terminal can share settings and still load different tools. Ask which projects should have access if that is unclear.
2. Read the provider’s official MCP instructions and the app’s current setup documentation. Check the actual settings the app loads, including plugins. If a working connection already provides the requested tools, use it. Leave other connections alone.
3. Explain the proposed change, who will have access and anything that may cost money. Get approval before editing settings, replacing a connection or widening permissions. Never start a paid test as part of setup.

## Connect the account

- Back up affected files privately. Keep credentials and backups out of project files, shared folders and version control.
- Prefer the app’s secure credential store, a supported environment variable or browser sign-in. Let the reader sign in and choose the account. Never ask for secrets in chat or show them in output. If a credential reference fails, check what the running app can read. Ask before storing a key directly in a private settings file.
- Use the selected tools and the narrowest permissions available. For X, use read-only access and check the registered app before starting a new sign-in. If setup requires broader access, stop and explain why.

## If the reader chose Exa

I recommend all five Exa tools, including for Snapshot and ordinary searches. Use https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa,agent_tools&login and verify web_search_exa, web_fetch_exa, web_search_advanced_exa, agent_run and agent_run_status. Verify the input needed for the task, including Snapshot on advanced search for historical requests. Check [Exa’s instructions](https://exa.ai/docs/get-started/exa-mcp). Keep existing restrictions until the user explicitly approves any widening.

Agent runs cost money. Partner lookups may cost extra. Get separate approval for the operation and spend before each Agent run or partner lookup. A prompt cannot enforce a spending cap. Never run a job to test setup.

## Check the result

Reload the connection or ask the reader to start a fresh chat. List the tools the app actually exposes without running a search. Compare them with the requested tools in each interface the reader uses. Report what changed, what you verified and anything still missing. If you can’t inspect a connection, say so.

Seeing a tool tells us it is available. To check that a search actually uses it, let the reader choose a public question and approve any cost first. Name the provider in the request and check which tool ran. Don’t infer a price from a missing charge.
