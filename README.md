# #6 Top Movies (Beginner)

Built by MITHAIGHAR TOUFIQ

A personal top-movies list with add/edit/delete, star rating, search, genre filter and sorting.

## Features
- Add, edit and delete movies (title, director, year, genre, rating 0-10, note) with validation and duplicate detection
- Click stars on a card to re-rate instantly
- Search by title/director, filter by genre, sort by rating/title/year
- Poster artwork is generated with CSS gradients derived from the title — no external images
- List persists in localStorage; stats show count and average rating

## How to run
Double-click `index.html`. Works offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript, localStorage.

## Honest limitations
- Data lives only in this browser on this device; clearing browser data erases the list. No account, sync or sharing.
- Posters are generated colour art, not real movie posters (no external images by design).
- Seed movies are starter examples — delete or edit them freely.
