# 400 HORSEPOWER

Draft site for our EASHL27 custom 5v5 games.

**Live site:** https://mazzer87.github.io/400-horsepower/

## What's on it

- **Home**: countdown to the next draft and the player pool.
- **Schedule the Draft**: pick a date and time, then copy the message (with link) into the group chat or add it to your calendar. Anyone who opens the link sees the same countdown.
- **Draft**: snake draft between captains Jake and Damiano. Choose who picks first or flip a coin. Order goes 1-2-2-1-1-2-2-1.
- **Teams**: Team 1 and Team 2 once the draft is done, with a link you can share.
- **Players**: everyone fills out their own profile (photo, position, number, gamertag, style, scouting report).

## How profiles update

Hitting "Submit to the site" opens a pre-filled GitHub issue. Once it's submitted, a GitHub Action writes it into `profiles.json` and closes the issue. The site picks it up within a minute or two.

## Changing the roster

Edit the `CAPTAINS` and `PLAYERS` lists near the top of the script in `index.html`, and the `ROSTER` list in `scripts/apply-profile.js`.
