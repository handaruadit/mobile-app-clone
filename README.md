# Batari Mobile App

---- Development Environment ---- <br>

Windows with iPhone App (Expo Go) run -> npx expo start --tunnel

Windows/Mac with Android run -> npx expo start --android

Windows/Mac with Browser run -> npx expo start --web

Mac with iPhone run -> npx expo start --ios

---- Development Guide ---- <br>

1. Use atomic design principles -> https://bradfrost.com/blog/post/atomic-web-design/
2. Use commit message format given below when creating branch name.
3. Test for Android and iOS.
4. Use maintained additional packages (roughly 2 years last update but not restricted to it).


### Commit Message Format

A commit message consists of a **type**, **scope** and **subject**:

```
<type>(<scope>): <subject>
```

The **header** is mandatory and the **scope** of the header is optional.

### Type

Must be one of the following:

- **build**: Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)
- **ci**: Changes to our CI configuration files and scripts (examples: CircleCi, SauceLabs)
- **docs**: Documentation only changes
- **feat**: A new feature
- **fix**: A bug fix
- **perf**: A code change that improves performance
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **test**: Adding missing tests or correcting existing tests

### Scope

The scope could be anything specifying place of the commit change. For example `shows, videos, core`

### Subject

The subject contains succinct description of the change:

- use the imperative, present tense: "change" not "changed" nor "changes"
- don't capitalize first letter
- no dot (.) at the end
