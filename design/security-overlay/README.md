# Cybersecurity network animation

Replaces the two direct/private connection comparison cards on commercial `/veiligheid/` and `/en/security/`.

The animation shows AC, DC and ESS on the private site network, their local connections to the bastion, and the bastion-initiated encrypted VPN tunnel into the secure cloud overlay. Public internet traffic ends outside the site boundary. The captions explicitly distinguish an overlay using an internet uplink from publicly reachable infrastructure. This is a high-level communication diagram, not a wiring or implementation specification.

Artwork: the DC charger, ESS and bastion use existing approved product images without regeneration. The bastion uses the shared `apps/docs/static/img/ems-edge-e410.webp` render, updated on 4 December 2026 with the approved Inside / Secure LAN and Outside / WAN labels, right-aligned Bastion | EMS engraving and no Edge E410 wordmark. It is copied locally and framed in an SVG viewport around the controller (`432 110 696 800`). This preserves the actual controller artwork and excludes the surrounding ecosystem diagram. All four products sit in matching cards with light studio backgrounds; the bastion retains its security shield. The AC pedestal is based on the IOCAP35 reference supplied by the user: https://www.iocharger.com/dual-ports-pedestal-ac-ev-charger-ocpp/ . It is a proposed Stroomlijnen finish, not a photograph of manufactured stock. No new technical product claims were imported from the manufacturer page.

Brand reference: `stroomlijnen-brand-guidelines.pdf` (version 1.0, April 2026), supplied in Downloads. The user's final placement supersedes earlier vertical/corner options: navy chassis with a horizontal reversed Stroomlijnen wordmark above the screen, at the same width as the screen.

`ac-stroomlijnen-master.png` retains the full-resolution image generated with the built-in image_gen tool. Its final background-only edit replaces the dark halo with an opaque warm light-grey studio backdrop matching the DC and ESS references. The cabinet, branding and socket label remain unchanged. The web copy, `ac-stroomlijnen-studio.webp`, is 640 pixels high and compressed from this master once. Never regenerate the product to resize it.

Animation: a single three-step discovery tour starts on entering the viewport. Pointer, keyboard or focus interaction permanently stops automatic selection and packet animation. A pause control is available; manual selection remains usable. Reduced-motion preferences, background tabs, offscreen state, no-JavaScript reading and print are supported. Desktop and mobile use dedicated layouts, sharing the same semantic state and translated copy.

Socket markings: plain white “Plug & Charge” text is specified above **each** Type 2 socket, on both opposite side faces. This three-quarter view displays the left-side marking; the other socket and its identical marking are hidden by the enclosure. No socket has been moved to make it visible.

CharIN has an official ISO 15118 Plug & Charge logo/icon, but requires a signed product-specific self-declaration before granting use. This design uses plain wording; it does not display the CharIN mark or imply certification. Source checked 2 December 2026: https://www.charin.global/technology/plug-charge/plug-charge-mediakit/ .
