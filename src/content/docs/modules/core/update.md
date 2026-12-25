---
title: Check for software updates (update)
description: Compare an installed Bettercap build with the latest stable release and find release notes, packages and installation guidance.
sidebar:
  label: update
---

The **update check** compares your running copy of Bettercap with the latest stable release. It leaves the installed files unchanged.

## How the update check works

The update module compares your running Bettercap build with the latest release. It queries release information from the project.

The check reports whether a newer stable version exists. It does not download or replace installed files.

Only the update.check command is provided by this module. Running update.check on starts the comparison.

The result appears through session output and events. An available update can produce an update.available event.

Because the check does not modify software, it is safe to run during normal work. The installed binary and configuration remain untouched.

You decide when and how to upgrade. Use the result as a signal to review release notes.

## Reading the result

A report of an available update means a newer release exists. Read the release notes before acting on it.

Notes describe changes that may affect your setup. Pay attention to breaking changes and changed defaults.

No update reported means your build matches the latest release. It can also mean the running build is newer than the release channel.

Development builds may not map cleanly to a release tag. Compare your build version with the notes when unsure.

Note the version and platform shown by your build. The platform affects the packages available to you.

Keep this detail ready when reading installation guidance. It helps match the upgrade steps to your system.

The check needs network access to reach release information. If the network blocks it, no useful answer arrives.

Retry when connectivity is available. Do not treat a failed check as a sign that you are current.

## Planning an upgrade

Read the release notes before changing the installation. Notes list fixes, new features and behavior changes.

Identify entries that touch your usual modules and workflows. Plan a test before using the new build in production.

Use your original installation method for the upgrade. A build installed from source should be updated from source.

A package install should be updated through its package manager. Mixing methods can leave files in an inconsistent state.

Package managers may offer an older version than GitHub lists. Repositories update on their own schedules.

Check the version again after upgrading. If it still differs, compare the package version with the release tag.

Configuration files can carry settings forward. Review custom settings after an upgrade.

Confirm that changed defaults do not conflict with your setup. Keep a backup of your configuration before large upgrades.

## Using the check in sessions

Run the check when you want to verify your build. The module is small and does not require a capture interface.

Start it from the interactive session like other modules. Stop it with its off command when needed.

An update event lets other parts of Bettercap react. The event stream can show available updates alongside other activity.

Scripts can listen for update.available through the session event system. Use that signal to notify an operator rather than to auto install.

The check only compares versions. It does not judge compatibility with your hardware or configuration.

Read the notes for compatibility details. Confirm driver and interface support when a release mentions changes.

## Common failure modes

A network error hides the true status of your build. Check connectivity and proxy settings on the host.

Retry the check after fixing the connection. Record the error in your session notes.

Package sources can lag behind the release page. An upgrade may install a build older than the latest tag.

Check the running version again after the upgrade. Wait for the repository to catch up when needed.

Development builds may report versions that differ from releases. Compare the commit or build details with release notes.

Avoid assuming a mismatch is a problem. Review the actual changes between the builds.

## Practical notes

Run the check before planning maintenance work. A quick check shows whether an upgrade is waiting.

Group the upgrade with a scheduled maintenance window. That keeps change and testing together.

Keep installation records with each host. Note the original install method and version.

Update records after each upgrade. This makes later troubleshooting simpler.

Avoid upgrading several unrelated components at once. Change the Bettercap build first and test it.

Then adjust other parts if needed. Smaller steps make failures easier to isolate.

Check the build before you start a test. Note the version shown by the running copy.

That value lets you match notes and reports. It also helps when you ask for help.

Do not use old notes for a new build. Defaults and commands can change between releases.

Read the notes for the release you install. Update your local notes after the change.

Use the check as a reminder, not a task runner. It shows that a new release exists.

It does not pick or install a package. Plan the upgrade as a separate step.

Keep the network path to the release site open. A proxy or firewall can block the request.

Test from the same host that runs Bettercap. Fix the path before you retry the check.

Save the release notes with the install record. Write down the version you moved from and to.

That history makes later problems easier to trace. It also shows which changes arrived together.

## Before you upgrade

1. Note the version and platform shown by your local build.
2. Check the [release notes](https://github.com/bettercap/bettercap/releases) for changes that affect your setup.
3. Use your original [installation method](/project/installation/) to upgrade.

A package manager may offer an older build than the one listed on GitHub. Check the version again after upgrading.

## Commands

### `update.check on`

Compare the running build with the latest stable release.

