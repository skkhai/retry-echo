# Retry Echo

Find repeated tool-call sequences and estimate the turns lost to retry loops.

**Claude Code × Codex** · Offline · No dependencies · MIT

## Try it in a minute

Download [index.html](index.html) using GitHub’s **Download raw file** button and open the saved file in a modern browser. The example runs immediately. Replace the sample inputs, click **Analyze**, then use **Copy report** to bring the result back to your coding agent.

Paste a compact action log. Include targets to distinguish different calls. Searches adjacent repeating blocks up to 20 actions long and chooses the biggest saving at each position. Blank lines are ignored. Repeats may be intentional. The count measures duplicate actions, not time or model tokens.

## Worked example

**One normalized action per line**

```text
read cart
run tests
edit tax
run tests
edit tax
run tests
edit tax
inspect output
```

**Report**

```text
4 duplicate actions / 8
#2 ×3  run tests → edit tax
```

## Privacy and development

All analysis runs in the tab. The page makes no network requests and uses no persistent storage. Review reports before sharing them because they can contain input data. Closing or reloading may discard your edits.

Run `node --test test.mjs` with Node.js 20+ to exercise the analysis function directly from the HTML. To contribute a regression case, add a small synthetic input and expected output fragment to the cases array.

Independent community project. No affiliation with Anthropic or OpenAI.
