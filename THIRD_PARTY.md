# Upstream projects and licensing

The following repositories were retrieved locally for evaluation. No upstream repository was pushed, forked or copied wholesale into this project.

| Repository | Reviewed commit | License and use |
| --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | `4ce9a10145779c844d6c25c65c9c02a2e5fb81ea` | MIT. The studio uses the published `three` package and its OrbitControls add-on. [Notice](vendor-licenses/three.txt). |
| [pmndrs/uikit](https://github.com/pmndrs/uikit) | `3663585411ab409161c010046f58e8385e0ef27f` | MIT terms in the repository license. The studio uses the published `@pmndrs/uikit` package for decorative panels inside the Three.js scene. [Notice](vendor-licenses/pmndrs-uikit.txt). |
| [Web3DSkills](https://github.com/RaananW/Web3DSkills) | `7c7973fca04a644c8c1b53fe6425978987ef50fb` | Apache-2.0. Reviewed how it separates camera, scene and performance guidance. Its Babylon-specific skill files are not copied or installed. |
| [Agent Skills specification repository](https://github.com/agentskills/agentskills) | `83021e2be457a9b6679148719c1f6074f0ad975e` | Apache-2.0. Consulted for the skill format; no upstream content is bundled from it. |

`package-lock.json` records the package versions actually installed, separately from the reviewed Git commits. This project does not claim to upstream, maintain or relicense the packages. The studio design, demo geometry, HTML controls and the project skills are original to the starter.

The hero illustration and finish textures are original generated editorial artwork, optimized locally as WebP. The hero is an illustration of the exhibit concept, not a screenshot of the WebGL scene.
