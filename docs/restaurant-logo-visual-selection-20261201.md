# Restaurant logo acquisition — visual selection 2026-12-01

Three completed acquisition runs produced 32 files, all checked against their manifest SHA-256. All 32 rendered and inspected in a contact sheet. Eight brands have 15 matching logo graphics (including size variants), 17 graphics excluded. No runtime asset changes.

Artifacts:
- https://github.com/Paradispartiet/fysen/actions/runs/46659443097/artifacts/15495055043
- https://github.com/Paradispartiet/fysen/actions/runs/46657919549/artifacts/15493841727
- https://github.com/Paradispartiet/fysen/actions/runs/46657603660/artifacts/15493749694

| Brand | Preferred card file | Preferred map file | Card backing | SHA-256 card |
|---|---|---|---|---|
| Brasserie France | brasserie-france-1.svg | plain dot | light | f6f0082e3c10b1cd36e3ba8005026a57cfd6563ce1b864a6bcc9058eee324e1f |
| Den Glade Gris | den-glade-gris-1.png | den-glade-gris-2.png (pig symbol; dark backing) | dark | 7255385a103c7b39aed58ce387d6e801b5a930ea5c31394ddbca26d5b2546817 |
| Statholdergaarden | statholdergaarden-3.png | plain dot | light | 4c1f6b761a9e0cf90e7301caad0a3be56ab01392638a7fb523b87825d7c43eff |
| Hanami | hanami-2.png (1024-wide candidate) | plain dot | dark | 21332df156fdd4a6072cf4c3884d2bad988ee3afc1294de907711a98bba20cc2 |
| Girotondo | girotondo-1.png | plain dot | light | 517cf1f9b557f9e773b279b3f9684cd05fe1b9cc656d9ada117f2189d2ebb743 |
| BoSu | bosu-1.webp | bosu-1.webp (round graphic) | light | cdec6ee24765397980db05c0074a5e322f69059d65a3f75518681cb9429452fc |
| Mr. Fish | mr-fish-1.png | mr-fish-1.png (compact visual review still needed) | light | e681f5115a17184236cb6c45ac9b1369f5a3279cd9fe0738597ab921e085504d |
| Grytelokket | grytelokket-2.png | plain dot until small rendering reviewed | light | 04422256e86953ef6d485a762df679283626cf3dfb3fc661ce173b1509bdce4d |

Den Glade Gris marker SHA-256: 5976d7f47f4db066e9a99605235ba2c69c3cd17f3ea1f6adcd2fa1c205d7d83a.
Accepted size variants: hanami-1..6.png; girotondo-1..2.png. No alteration to original bytes. Card selections based on observed visual appearance and official site provenance, not a copyright licence.

Reject den-glade-gris-3..7.png (third-party social icons), statholdergaarden-1,2,4,5.png (awards, partners, distinct downstairs restaurant), hanami-7..11.png (Miso Ramen), girotondo-3.png (Friends Hospitality Group), sushi-dinner-1.png (BRIDGE template logo), grytelokket-1.svg (TikTok). Do not bind these to the reviewed restaurant identities.

Zero files: Arakataka, Kanpai, Dinner, Eckers, Munchies. Sushi Dinner has no usable logo from this run. Recover exact site-specific header asset references before requesting another collection. Usage basis remains unresolved for selected artwork; original review sources and exact branch checks remain in earlier documents. Do not merge review branch wholesale; Vercel independent.

## Targeted recovery, six missing restaurant brands

Examined the previous archive manifests directly. Sushi Dinner normal and mobile header point to http://sushidinner.no/wp-content/uploads/2022/03/71.jpg; old collector correctly rejected non-HTTPS. Retry exact path over HTTPS, exclude WordPress theme-default graphics. Arakataka and Eckers use Wix; their prior manifests expose no logo-labelled image, so inspect actual header image attributes and original Wix media IDs. Kanpai's Squarespace manifest exposed social and navigation SVGs only; inspect header image attributes on /home. Dinner's landing-page manifest had no image references; inspect /nationaltheatret and /barcode independently. Munchies official domain failed DNS resolution from runner; inspect restaurant-managed ordering listing at https://www.semeny.no/public/sted/116munchies without assuming a logo is present. No unverified alternative brand graphic accepted.

Targeted workflow commit 0f471cbf452696245bf01daa6dd1d50da210ef9a on review branch. Seven endpoints, six restaurant brands. Result not yet verified. No new runtime logo bindings in this update.
