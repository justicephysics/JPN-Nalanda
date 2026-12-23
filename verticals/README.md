# JPN Five-Vertical Architecture — Nalanda Public Navigation

**Status:** Architecture scaffold v1.0  
**Scope:** Public website structure and navigation only. This document does not replace approved vertical charters or add substantive research, policy, product, or media content.

## 1. Purpose

Nalanda is the public-facing JPN website. Its homepage is the central entry point to five complementary verticals. Each vertical has a dedicated landing page and a defined responsibility.

## 2. Five verticals and language policy

| ID | Vertical | Primary language(s) | Responsibility |
|---|---|---|---|
| V01 | Humanity Framework | English | Defines human-centred purpose, principles, system models, and desired outcomes. |
| V02 | Research | English | Investigates, tests, and validates claims, mechanisms, evidence, and models. |
| V03 | न्याय भौतिक नालंदा | Hindi | Explains public issues, investigates root causes, and develops evidence-based practical proposals. |
| V04 | JPN-Technology | English | Builds software, shared platforms, and validated hardware solutions. |
| V05 | JPN Media & Communication | English + Hindi | Communicates validated knowledge, publishes, engages audiences, and measures impact. |

V05 supports direct authoring in either English or Hindi. It is not limited to translation from one language into the other.

## 3. Landing-page map

- [V01 — Humanity Framework](v1-humanity-framework/index.html)
- [V02 — Research](v2-research/index.html)
- [V03 — न्याय भौतिक नालंदा](v3-nyay-bhautik-nalanda/index.html)
- [V04 — JPN-Technology](v4-jpn-technology/index.html)
- [V05 — JPN Media & Communication](v5-jpn-media-communication/index.html)

The [JPN homepage](../index.html) is the central gateway.

## 4. Responsibility boundaries

- V01 defines purpose and the human-centred framework.
- V02 owns research investigation, evidence assessment, and research conclusions.
- V03 applies public-issue analysis and develops proposals using traceable evidence.
- V04 develops technology and shared technical capabilities in response to validated needs.
- V05 communicates validated knowledge and maintains editorial, publishing, audience, and impact workflows.

Communication does not silently alter research conclusions. Technology does not independently determine policy or research claims. Each vertical preserves links to the originating work and its review status.

## 5. Shared operating lifecycle

`JPN-RD&A → JPN-ROS → JPN-FO&D`

- **JPN-RD&A:** Raw Data & Assets; source and asset intake and traceability.
- **JPN-ROS:** Research Operating System; investigation, analysis, and validation.
- **JPN-FO&D:** Final Output & Delivery; reviewed outputs and delivery.

This lifecycle is shared infrastructure. It is not a replacement for the five verticals and does not create additional verticals.

## 6. Common landing-page design

The five landing pages use a common design language:
- warm neutral background and restrained muted accent colours;
- rounded, clearly separated navigation cards;
- consistent typography, spacing, headers, and footers;
- visible vertical ID and language label;
- clear return-to-home and cross-vertical navigation;
- responsive layouts and accessible focus states.

The existing Nalanda CSS and JavaScript are reused. This scaffold does not introduce a new frontend framework.

## 7. Architecture-only boundary

Included:
- homepage gateway update;
- five dedicated vertical landing pages;
- module-level structural placeholders;
- language labels and navigation;
- this architecture record.

Not included:
- new research findings or articles;
- substantive policy analysis or proposals;
- software implementation or product specifications;
- new books, videos, or media;
- automatic migration or rewriting of existing Nalanda content.

Existing Books, Briefings, Knowledge Library, Academic Lab, Open Repository, language pages, and other resources remain in place during this architecture transition.

## 8. Future extension rule

New pages and modules should be added under the responsible vertical, retain the common navigation and design system, and identify their owner, language, status, and relationship to source material. Existing approved material should be migrated only through a separately reviewed change.


## 9. Shared visual design charter

All five vertical landing pages inherit the JPN ecosystem colour system from [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md) and the canonical tokens in `assets/css/jpn-design-tokens.css`. Do not create vertical-specific colour palettes. Layout and component treatments may vary while semantic colour roles remain shared.
