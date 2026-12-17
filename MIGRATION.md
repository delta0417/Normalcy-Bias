# Sites archive migration checklist

The app now serves only `/page`; `/` redirects to it. The source home was removed by request. The table below records the initial archive mapping, including the removed home. `/page` uses the archive-generated React and local source fonts and images. The archive has no CMS collections, custom code files, form endpoints, or configured link destinations. Link-like labels remain text.

Static verification: the native references (1920 × 7560 and 1920 × 6618) and resolved trees were inspected. Asset bytes and resolved copy were checked. A live Make preview was unavailable and no independently accessible source-browser preview was supplied; computed font, responsive rendering, navigation, and timed interaction behavior remain unverified in a browser. The `/page` native reference is black by design in its initial state; its five sections reveal through the source hover variants.

| Webpage | Source GUID | Source frame or component | Implementation (static mapping checked) |
| --- | --- | --- | --- |
| 0:3 | 0:3 | / | Home route |
| 0:3 | 0:4 | Desktop | Retained source node or instance ID |
| 0:3 | 2010:410 | Frame 1 | Retained source node or instance ID |
| 0:3 | 2010:414 | Frame 3 | Retained source node or instance ID |
| 0:3 | 2010:434 | Frame 4 | Retained source node or instance ID |
| 0:3 | 2010:412 | Frame 2 | Retained source node or instance ID |
| 0:3 | 2007:49 | Heading | Retained source node or instance ID |
| 0:3 | 2005:34 | Nav | Retained source node or instance ID |
| 0:3 | 2007:43 | Nav | Retained source node or instance ID |
| 0:3 | 2007:45 | Nav | Retained source node or instance ID |
| 0:3 | 2007:47 | Nav | Retained source node or instance ID |
| 0:3 | 2007:41 | Nav | Retained source node or instance ID |
| 0:3 | 2011:761 | Component 5 | Retained source node or instance ID |
| 0:3 | 2026:14 | Frame 1 | 2011:674 / 2011:724 |
| 0:3 | 2026:17 | Frame 3 | 2011:677 / 2011:727 |
| 0:3 | 2026:20 | Frame 4 | 2011:680 / 2011:730 |
| 0:3 | 2026:23 | Frame 2 | 2011:683 / 2011:733 |
| Shared | 2005:30 | Nav | Nav markup and instance labels |
| Shared | 2008:157 | Component 1 | Component1 variant pair |
| Shared | 2008:156 | 속성 1=기본 | Retained source node or instance ID |
| Shared | 2008:116 | Heading | Retained source node or instance ID |
| Shared | 2008:117 | Nav | Retained source node or instance ID |
| Shared | 2008:118 | Nav | Retained source node or instance ID |
| Shared | 2008:119 | Nav | Retained source node or instance ID |
| Shared | 2008:120 | Nav | Retained source node or instance ID |
| Shared | 2008:121 | Nav | Retained source node or instance ID |
| Shared | 2008:158 | 속성 1=베리언트2 | Retained source node or instance ID |
| Shared | 2008:164 | Heading | Retained source node or instance ID |
| Shared | 2008:165 | Nav | Retained source node or instance ID |
| Shared | 2008:166 | Nav | Retained source node or instance ID |
| Shared | 2008:167 | Nav | Retained source node or instance ID |
| Shared | 2008:168 | Nav | Retained source node or instance ID |
| Shared | 2008:169 | Nav | Retained source node or instance ID |
| Shared | 2011:615 | Component 3 | Component3 variant pair |
| Shared | 2011:614 | 속성 1=기본 | Retained source node or instance ID |
| Shared | 2011:616 | 속성 1=베리언트2 | Retained source node or instance ID |
| Shared | 2011:639 | Component 2 | Component2 variant pair |
| Shared | 2011:638 | 속성 1=기본 | Retained source node or instance ID |
| Shared | 2011:640 | 속성 1=베리언트2 | Retained source node or instance ID |
| Shared | 2011:665 | Component 4 | Component4 variant pair |
| Shared | 2011:664 | 속성 1=기본 | Retained source node or instance ID |
| Shared | 2011:666 | 속성 1=베리언트2 | Retained source node or instance ID |
| Shared | 2011:721 | Component 5 | Component5 variant pair |
| Shared | 2011:720 | 속성 1=기본 | Retained source node or instance ID |
| Shared | 2011:674 | Frame 1 | Retained source node or instance ID |
| Shared | 2011:677 | Frame 3 | Retained source node or instance ID |
| Shared | 2011:680 | Frame 4 | Retained source node or instance ID |
| Shared | 2011:683 | Frame 2 | Retained source node or instance ID |
| Shared | 2011:722 | 속성 1=베리언트2 | Retained source node or instance ID |
| Shared | 2011:724 | Frame 1 | Retained source node or instance ID |
| Shared | 2011:727 | Frame 3 | Retained source node or instance ID |
| Shared | 2011:730 | Frame 4 | Retained source node or instance ID |
| Shared | 2011:733 | Frame 2 | Retained source node or instance ID |
| 2008:210 | 2008:210 | /page | Exhibition route |
| 2008:210 | 2008:211 | Desktop | Retained source node or instance ID |
| 2008:210 | 2008:308 | Component 2 | Retained source node or instance ID |
| 2008:210 | 2026:42 | Heading | 2008:116 / 2008:164 |
| 2008:210 | 2026:43 | Nav | 2008:117 / 2008:165 |
| 2008:210 | 2026:45 | Nav | 2008:118 / 2008:166 |
| 2008:210 | 2026:48 | Nav | 2008:119 / 2008:167 |
| 2008:210 | 2026:50 | Nav | 2008:120 / 2008:168 |
| 2008:210 | 2026:53 | Nav | 2008:121 / 2008:169 |
| 2008:210 | 2011:791 | Component 2 | Retained source node or instance ID |
| 2008:210 | 2011:897 | Component 6 | Retained source node or instance ID |
| 2008:210 | 2011:898 | Component 7 | Retained source node or instance ID |
| 2008:210 | 2011:899 | Component 8 | Retained source node or instance ID |
| 2008:210 | 2026:60 | Frame 1 | 2011:674 / 2011:724 |
| 2008:210 | 2026:63 | Frame 3 | 2011:677 / 2011:727 |
| 2008:210 | 2026:66 | Frame 4 | 2011:680 / 2011:730 |
| 2008:210 | 2026:69 | Frame 2 | 2011:683 / 2011:733 |
