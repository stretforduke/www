# Stretford Uke website

https://stretforduke.co.uk, built by GitHub Pages from this repo. The songbook is a separate repo (`songbook`).

- **Add a gig**: edit `_data/events.yml`. The home and Events pages update from it. The site is only rebuilt when something is pushed, so dates move from "Coming up" to the past list at the next change.
- **Add a post**: `_posts/YYYY-MM-DD-title.md`. A post dated in the future stays hidden.
- **Pages**: `pages/<name>/index.md`. Pictures and PDFs are in `assets/images/`.
- **Menu and social links**: `_config.yml`.
- **Maps and Spotify**: copy an `embed-hold` block from an existing page; don't paste an `<iframe>`.
- **Contact form**: messages appear in the songbook's leaders' list at https://songbook.stretforduke.co.uk/inbox/.

Preview locally: `bundle install && bundle exec jekyll serve`.
