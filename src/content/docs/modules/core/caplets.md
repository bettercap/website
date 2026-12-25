---
title: Managing caplets and search paths
description: Find Bettercap caplets, review their search paths and check for updates. Learn how command files differ from JavaScript extensions.
sidebar:
  label: caplets
---

A **caplet** is a text file of Bettercap commands. It helps you reuse the same settings across sessions.

| Task | Command | What it tells you or changes |
| --- | --- | --- |
| Check what is installed | `caplets.show` | Lists the caplets Bettercap can find |
| Find the search paths | `caplets.paths` | Shows where Bettercap looks for files |
| Refresh the collection | `caplets.update` | Installs or updates the caplets |

If a file is missing from the list, compare its folder with the search paths. Review third-party files before you load them.

See the [session guide](/usage/interactive_session/#caplets) for caplet syntax. For tasks that need conditional logic, see [JavaScript scripting](/usage/scripting/).

## How caplets work

A caplet is a plain text file containing Bettercap commands. Each line is a command the session can run.

Running a caplet applies those commands in order. This makes repeated setups easy to reproduce.

Commands can include module toggles, parameter settings and shell actions. Caplets can also contain comments for notes.

Use comments to explain unusual settings. Keep each caplet focused on one task.

A caplet is not a compiled program. It does not evaluate conditions or loop on its own.

For conditional logic, use JavaScript extensions instead. The scripting guide describes that stronger runtime.

## Search paths and locating files

Bettercap looks for caplets in a set of directories. The caplets.paths command lists those directories.

Use it when a file you expected is not found. Compare the folder of your file with that list.

The caplets.show command lists installed caplets. It shows the caplets Bettercap can currently find.

A file outside the search paths will not appear. Move or link it into a searched folder.

Check the spelling of the file name and extension. Caplets typically use the .cap extension.

Path separators matter when you run a file by path. Use the exact path shown by your file manager.

## Updating the collection

The caplets.update command installs or updates the caplet collection. Run it to refresh a standard set of caplets.

New upstream files become available after it completes. Existing files may be replaced by the update.

Review the collection after updating. Note any caplets that changed or were added.

Check the linked repository for current contents. Custom caplets kept elsewhere are unaffected by updates.

Treat third-party caplets like any other script. Read the commands before loading a new file.

They can start modules and change session settings. Remove caplets you do not use or trust.

## When to use JavaScript

Some tasks need logic that plain commands cannot express. JavaScript extensions can inspect and change network traffic.

Use the scripting guide to learn the extension hooks. Proxy module pages show examples of those hooks.

Caplets remain useful as entry points. A caplet can set parameters and enable modules.

It can also load a JavaScript module path. This split keeps setup and logic separate.

Choose the simpler option first. If a fixed list of commands does the job, use a caplet.

Move to scripting only when conditions are needed. That keeps the setup easier to read.

## Practical notes

Keep personal caplets in a known folder. Add that folder through the documented search paths.

Name files by the task they perform. Clear names help when listing installed caplets.

Test a caplet on a small scope before wide use. Set narrow targets and review each command.

Watch the event stream while it runs. Adjust the file when settings do not take effect.

Record any required external files. Caplets that reference local paths depend on those files existing.

Check the paths before running the caplet. Missing files cause late and confusing errors.

## Common failure modes

A caplet missing from the list has a path problem. Check the folder against the caplets.paths output.

Confirm the file extension and permissions. Move the file into a searched directory.

A command error stops the remaining caplet lines. Read the session output for the failed command.

Check parameter names against the module reference. Fix the line and run the caplet again.

An outdated collection can lack newer caplets. Run caplets.update to refresh installed files.

Then list caplets to confirm the new entry. Check the repository when a caplet still seems missing.

Loading unknown caplets can change session state quickly. Read the file before execution.

Review every module and command it starts. Remove lines you do not understand before running it.

Start with a small caplet that sets one or two values. Run it and check the result in the session.

Add more lines only after the first ones work. Small steps show which line caused a problem.

Use comments to mark each part of the file. A comment starts with a hash mark.

Write the reason for each group of commands. Clear comments help when you edit the file later.

Keep the file short and easy to scan. Put related commands next to each other.

Remove lines that are no longer used. A short file is easier to test and share.

Keep a copy of edited caplets in a safe place. Compare changes before you run a new version.

Look at the list of modules the file starts. Check each parameter value against the docs.

Share caplets with the people who run the same test. Tell them which files or tools the caplet needs.

Note any module that must already be running. A short readme helps them use the file.

Check the path of a caplet when you call it by name. Use the exact name shown by caplets.show.

Names are case sensitive on most systems. A wrong name produces a load error.

Check the session log when a file does not load. The error line names the file or command.

Fix one problem at a time. Run the file again after each fix.

Document the purpose and required parameters inside each caplet before sharing it. Another operator should understand the expected state without reading every command line.

Verify that every referenced directory exists on the target system before execution. Missing script files cause the command sequence to stop at an unexpected position.

Compare the active configuration after running the caplet with your planned settings. Unexpected parameter changes usually indicate a command was typed incorrectly.

Retain older versions of custom caplets when you modify their command sequence. The previous file provides a reliable fallback during troubleshooting sessions.

Review the documentation for each module referenced by a third party caplet. Understand the expected behavior before enabling automated module combinations.

Maintain a separate configuration directory for experimental caplet collections. Isolated files simplify cleanup and prevent accidental changes to production configurations.

## How Tos

- [How to Write a Bettercap Caplet for an Attack](/how-to/tooling/bettercap-caplet-attack-chain/)

## Commands

### `caplets.show`

Show a list of installed caplets.

### `caplets.paths`

List the directories Bettercap searches for caplets.

### `caplets.update`

Install or update the caplet collection.

## Examples

[![Terminal recording of Bettercap caplet management](https://asciinema.org/a/XVohDvyR7xW2PSsnFcqnyG8G2.png)](https://asciinema.org/a/XVohDvyR7xW2PSsnFcqnyG8G2)

