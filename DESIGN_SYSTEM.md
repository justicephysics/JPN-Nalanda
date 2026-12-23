# JPN Unified Visual Design System

**Version:** 1.0  
**Status:** Shared design charter  
**Applies to:** JPN Nalanda and JPN Research Lab  
**Canonical CSS:** `assets/css/jpn-design-tokens.css` in each repository

## Purpose

Both repositories are parts of one JPN ecosystem. Their layouts and audience journeys may differ, but the colour language is shared. This charter defines semantic colour roles so individual pages do not create competing visual identities.

## Colour hierarchy

| Role | Light theme | Application |
|---|---|---|
| Primary canvas | Warm cream `#f7f3ea` | Main website background |
| Secondary canvas | Warm sand `#efe8d8` | Section bands and calm separation |
| Main surface | White `#ffffff` | Ordinary cards and reading panels |
| Soft surface | Cream `#fbf8f1` | Sub-panels, tables and code areas |
| Research surface | Sage tint `#f0f3ef` | Research and academic cards/panels |
| Research soft | Pale sage `#e9eeea` | Secondary academic callouts |
| Primary text | Deep navy `#222a35` | Headings and body text |
| Muted text | Slate `#525d6b` | Supporting copy |
| Faint text | Slate grey `#6e7885` | Metadata and tertiary labels |
| Primary accent | Golden brown `#9a6611` | Primary buttons, active states and key highlights |
| Accent hover | Dark gold `#7d5008` | Hover and emphasis |
| Link | Deep blue `#165d83` | Inline links and secondary navigation |
| Academic accent | Muted sage `#71877b` | Research labels, borders and accents |
| Ordinary border | Warm grey `#ded6c4` | Dividers and card outlines |
| Strong border | Warm grey `#c8bda6` | Controls and stronger boundaries |

## Night Study palette

Use a coordinated dark palette: deep blue-black canvas `#0b1421`, dark blue/teal research surfaces, cool white text `#f1f4f8`, muted text `#b6c2cf`, warm gold actions `#d5b16d`, soft blue links `#91c9df`, and pale sage research accents `#a8c1b0`.

## Semantic token contract

The canonical CSS file defines the same `--jpn-*` tokens in both repositories. Site-specific stylesheets map their local variables to these roles rather than creating independent colour values.

Core tokens include `--jpn-bg`, `--jpn-bg-soft`, `--jpn-surface`, `--jpn-surface-soft`, `--jpn-research-surface`, `--jpn-research-soft`, `--jpn-text`, `--jpn-text-muted`, `--jpn-accent`, `--jpn-accent-hover`, `--jpn-link`, `--jpn-sage`, `--jpn-line`, and the success, warning and danger tokens.

## Application rules

1. Warm cream, deep navy and golden brown remain the primary JPN identity.
2. Use sage/grey selectively for research, academic and technical workspaces—not for every card.
3. Use white or very light cream for ordinary content and reading surfaces.
4. Keep links visually distinguishable; do not use colour alone to communicate status.
5. Maintain readable text/background contrast in both themes. Do not place muted text on a similarly muted surface.
6. New UI must use shared semantic tokens. Hard-coded page-specific colours require an intentional, documented exception.
7. Both repositories must carry functionally identical canonical token files. Palette changes must be reviewed and applied to both repositories in the same change cycle.
8. Colour must not be the only signal for evidence status, warnings, errors or approvals.

## Ownership and change control

The shared JPN visual identity is ecosystem-level. Nalanda and JPN Research Lab may define layout and component treatments suited to their purposes, but may not independently redefine shared colour roles. Update the token file and this charter in both repositories, keep versions aligned, and review light and Night Study modes before publishing.
