# FEA skills (general), v1

**Version:** v1, November 2026. Built from one project: the Straight Track snap fit. Later versions will add learnings from more simulation trials (see the trial log at the end).

A playbook for any finite-element analysis: structural (linear, nonlinear, contact), modal, buckling, thermal, thermo-mechanical, dynamic and fatigue screening. Its goal is to get the setup right in one pass, explain why each numerical method is chosen, and agree the mesh density with the user before anything runs.

The snap-fit project that this was learned from is kept as a worked example in **"FEA skills v1_DS.md"** (the snap-fit version), with appendix A here as a short summary.

**How to use it:**
1. Ask the **intake questions** (section 1) in 3–4 short rounds, with options and a recommended default. Ask for the files at the same time.
2. Fill in the **analysis plan** (section 2) and show it to the user in 5–10 lines. Wait for a yes before meshing.
3. Pick element, solver and step settings from the **method guide** (sections 3–5). State the reason for each choice in the plan.
4. Agree the **mesh density** (section 6). Always ask; never assume.
5. Run, then go through the **verification checklist** (section 8).
6. Report in the **agreed format** (section 9).

---

## 1. Intake questions

Items marked **[must]** block modelling until they're answered. Every question has a recommended default, so the user can just accept it.

### Round 1: purpose, geometry, physics
1. **[must] Which decision does this analysis support, and what result settles it?**
   - Examples: "Does the part whiten at assembly?", "Which of 3 designs is stiffest?", "Will it survive a 1 m drop?"
   - This sets the output metric, the accuracy needed and how much to simplify.
2. **[must] Which CAD files and revisions, and which one matches the tested or as-built part?**
   - Record every alias (code names, version numbers, dates).
   - Get a marked screenshot or photo of the feature of interest and of any failure.
   - Confirm the user's names for features; use them in every output.
3. **[must] What kind of physics?** Offer:
   - Linear static.
   - Nonlinear static (large deflection, plasticity, contact).
   - Modal (natural frequencies).
   - Linear or nonlinear buckling.
   - Steady or transient thermal.
   - Thermal stress / warp.
   - Implicit dynamic (vibration, transients).
   - Explicit dynamic (impact, drop).
   - Fatigue screening.
   
   CFD and electromagnetics are out of scope.
4. **Where can the model be reduced?**
   - Symmetry or periodicity (half, quarter, one repeating segment).
   - 2D: plane stress, plane strain or axisymmetric.
   - Beams or shells for thin parts.
   - A submodel of the critical region, with boundary conditions taken from a coarse global model.
   - Which features can be removed (text, small holes, far-away fillets)?

### Round 2: materials, loads, boundary conditions, interfaces
5. **[must] Materials:**
   - Grade, plus the data source (datasheet, CAMPUS/Prospector, test).
   - Linear elastic or nonlinear? (Plastic curve, hyperelastic, creep/viscoelastic.)
   - Isotropic or anisotropic? (Glass-filled, printed, composite.)
   - Temperature, strain-rate or moisture dependence.
   - If both parts share a material, say so.
6. **[must] Loads and how they're applied:**
   - Force, pressure, displacement, temperature, acceleration or initial velocity.
   - **Force control or displacement control?** If the real event is a fixed travel or fixed interference, use displacement control. Force control fails past a peak load.
   - Load sequence and steps: preload, then assembly, then service, then removal.
   - Load location and area: a point, a patch (how big?), or a distributed load.
   - Follower or fixed direction.
7. **[must] Supports:**
   - How the real part is held (fixture, screws, bench).
   - Fully fixed, or one direction only?
   - Rigid, or with some give (springs, a soft fixture)?
   - Rigid-body motion must be removed without adding artificial stiffness.
8. **Interfaces:**
   - Bonded, contact or frictionless sliding.
   - Friction coefficient (give a range).
   - Initial gap or interference (measure it from CAD in the assembled position, and confirm it).
   - Expected self-contact.
9. **Process and tolerance effects:**
   - Residual stress or warp (size, direction; measured or assumed).
   - Tolerance stack, as-molded radii vs CAD, weld/knit lines, fiber orientation.
   - How should these enter the model: as separate factors, a worst case, or a range?

### Round 3: outputs, validation, mesh, compute
10. **[must] Output metric and location:**
    - Von Mises, max principal, strain, displacement, reaction force, frequency, temperature, safety factor or life.
    - Peak value, a value averaged over a region, or at a named hot spot.
    - Elastic-equivalent or elastic-plastic?
    - Units: show force in both N and lbf if the tests used lbf.
11. **[must] Acceptance criteria:** yield or allowable strain, deflection limit, frequency separation, temperature limit, safety factor, minimum engagement, maximum assembly force.
12. **Validation data:** tests that already exist (what was measured, units, how, how many samples, scatter band). Should the results be correlated to them, and how? For example, a band of measured −20% up to measured, shown as a percentage range.
13. **[must] Mesh density.** Offer the options in section 6.1, plus a convergence study as the recommended default.
14. **Tool and compute:**
    - In-house (scikit-fem stack) or the user's tool (SimScale/Marc, Abaqus, Ansys)?
    - Time budget and how many design variants.
    - If the user's tool sits behind a blocked site, ask for exports instead.
15. **[must] Deliverables:**
    - Charts (type, which cases go together, labels), CSV, an annotated image, a report.
    - File names.
    - **Keep earlier versions** by adding a suffix, never overwriting.

### Sample AskUserQuestion batch (Round 3)
- "What mesh density should I use?"
  - Convergence study, recommended (start medium, refine hot spots until results change < 5%).
  - Coarse screening (fast, ranking only).
  - Medium design (±5–10% stress).
  - Fine sign-off.
- "Is the load a fixed travel or a fixed force?"
  - Fixed travel / interference, recommended for assembly.
  - Fixed force.
  - Both.
- "How should stress be reported?"
  - Linear elastic-equivalent with yield line, recommended for comparing designs.
  - Elastic-plastic (real stress, plastic strain).
  - Both.
- "How do you want the results delivered?"
  - Bar chart broken into factors, plus a CSV, recommended.
  - Table only.
  - Contour images of the stress map.

---

## 2. Analysis plan template (show it before meshing)

```
Goal / decision:        ...
Geometry:               file + revision; region modelled; symmetry; features removed
Physics / analysis:     e.g. nonlinear static, large deflection, contact (friction 0.2)
Material model:         e.g. linear elastic E=2400, nu=0.38 (+ elastic-plastic, yield 63 MPa, for correlation)
Loads / steps:          e.g. step 1: 0.85 mm interference, displacement-controlled
Supports:               e.g. fixed on cut faces = rigid root; or hinge + push patch
Elements:               e.g. quadratic tetrahedra (P2); why: bending of thin walls, curved fillets
Solver:                 e.g. CG + AMG with rigid-body modes; why: 300k DOF, 3 GB RAM
Nonlinear strategy:     e.g. Newton + displacement control (bordered system); why: load peaks at collapse
Mesh density (agreed):  e.g. medium + hot-spot refinement + 1 convergence level
Outputs:                metric, location, units, factors, charts, CSV, file names
Acceptance:             e.g. stress below yield; strain below allowable; hook > 0.3 mm
Verification:           reaction balance, hand calc, convergence, test correlation
Known simplifications:  listed, with the expected direction of their error
```

---

## 3. Choosing elements and how the problem is reduced (with reasons)

| Situation | Choice | Reason |
|---|---|---|
| Solid 3D, curved fillets, bending-dominated thin walls | **Quadratic tetrahedra (P2 / C3D10)** | Curved edges fit the geometry. Quadratic displacement captures bending with 2–4 elements through the thickness. Linear tetrahedra *lock* (are far too stiff) in bending and in near-incompressible materials. |
| Simple blocky or prismatic shapes | Quadratic hexes (hex20/27) or extruded prisms | Fewer degrees of freedom for the same accuracy. Extruded meshes avoid poor-quality elements on long, thin features. |
| Linear tetrahedra (P1 / C3D4) | Only for heat conduction, very fine meshes, or quick stiffness checks | Under-predicts bending deflection unless there are about 8 or more elements through the thickness. |
| Thin walls, t/L < ~1/10 | Shells, or solids with ≥ 2 quadratic elements through the thickness | Shells are cheap and accurate for global behaviour. Solids are needed at 3D junctions, fillets and contact. |
| Slender members | Beams | Fastest. Not usable for local stress at joints. |
| Constant cross-section, long part | 2D plane strain, or a 2D mesh extruded into 3D | Removes one dimension. Plane stress suits thin plates loaded in their own plane. |
| Revolved part with revolved loads | Axisymmetric | Exact reduction. |
| Near-incompressible (rubber, ν > 0.48, large plastic flow) | Mixed displacement-pressure elements, or hybrid elements | Plain displacement elements lock volumetrically. |
| Reduced-integration linear elements | Use only with hourglass control | They can deform in zero-energy (hourglass) modes. |
| Critical region inside a large part | **Submodel** with a rigid or driven cut | Spends the mesh where the answer is. Fixing the cut faces is an upper bound on stiffness, so check the system's own flexibility separately (series springs). |

**Supports, couplings and constraints:**
- **Fixed supports (Dirichlet), applied by removing those DOFs:** exact and cheapest.
- **Penalty springs:** simplest way to fix only the normal direction on a sloped face, or to make a soft support.
  - Too stiff a spring hurts the solver's convergence (conditioning). Make it 10–100× the local structural stiffness.
- **Lagrange multipliers:** exact constraints. They make the system indefinite (a saddle point), so the solver must handle that (MINRES, or a bordered/Schur solve).
- **Rigid coupling (RBE2) vs distributing coupling (RBE3 / "deformable connector"):**
  - A rigid coupling makes the face rigid and adds stiffness.
  - A distributing coupling spreads the load and is preferred for pushes and remote loads.
- **Prescribed displacement on a whole face also makes the face rigid.** Use a patch the size of the real contact, and constrain only the push direction.

---

## 4. Choosing the linear solver (with reasons)

The FE model always ends in a linear system **K u = f**. Choose how to solve it as follows.

| Solver | When to use | Reasoning |
|---|---|---|
| **Sparse direct** (Cholesky for symmetric positive definite, LU otherwise; e.g. PARDISO, MUMPS, splu) | Up to ~100–200k DOF in 3 GB (~0.5–1M DOF with 16–32 GB); many load cases; ill-conditioned systems | Robust and needs no tuning. Factor once, then re-solve each load case cheaply. In 3D, memory and time grow steeply with size because of fill-in (time roughly n²). |
| **Conjugate gradient (CG) + algebraic multigrid (AMG)** | Symmetric positive definite elasticity or heat conduction, ~100k DOF to millions | Memory grows only linearly. AMG gives iteration counts that barely change with mesh size. **For elasticity, pass the 6 rigid-body modes as the near-nullspace:** without them, smoothed-aggregation AMG converged in ~440 iterations, with them in ~70–300. |
| CG + Jacobi or incomplete Cholesky | Small or moderate, well-conditioned problems | Easy, but iteration count rises with mesh refinement. |
| **GMRES / BiCGStab** (+ ILU or AMG) | Non-symmetric systems: friction, follower loads, some contact formulations | CG requires a symmetric matrix. |
| **MINRES** or a block/Schur solve | Saddle-point systems: Lagrange multipliers, mixed displacement-pressure elements | The matrix is symmetric but indefinite, so plain CG can fail. |
| **Bordered system** (Schur complement on a few extra unknowns) | Displacement control of a load amplitude, arc-length methods, a few multipliers | Re-uses the main solver for the big block. Solve A b = g and update the small system each Newton iteration. Recompute b every iteration; reusing an old b slows convergence. |

**Conditioning hazards:**
- Very stiff regions: keep stiffness contrast to ≤ 50× where possible. A 1000× contrast stalled CG.
- Large penalty springs.
- Sliver or flat elements: check the minimum dihedral angle of the mesh.
- Unconstrained rigid-body motion: the solve becomes singular or diverges.

**Tolerances:**
- Relative residual 1e-8 to 1e-10 for stress results.
- Check the final residual, and that the reactions balance the applied loads.
- If the iteration limit was hit, the answer is not valid.

**Memory tricks:**
- Assemble K in chunks of ~15k elements.
- Delete the full K after removing the fixed DOFs.
- Evaluate stresses in chunks.
- Use a sparse LU (splu) on the coarsest AMG level.

---

## 5. Nonlinear, dynamic, eigenvalue and thermal methods (with reasons)

### 5.1 Nonlinear statics
- **Newton-Raphson with the consistent tangent:** converges quadratically, so it is the default. Use modified Newton or quasi-Newton (BFGS) when building the tangent is expensive. Add a line search when the solution overshoots.
- **Choosing load or displacement control:**
  - **Force control** fails at a limit point: plastic collapse, snap-through, contact release, buckling.
  - **Displacement control** follows the curve past a peak load. With a distributed load, use a load amplitude λ plus the constraint g·u = δ, solved as a bordered system.
  - **Arc-length (Riks)** is needed when both load and displacement reverse (snap-back).
- **Steps:**
  - Predict each step from the previous tangent.
  - Grow the step when convergence takes fewer than 5 iterations; cut it when it diverges.
  - Save a checkpoint each step.
- **Convergence criteria:** force residual 1e-3 to 1e-4 relative, plus displacement increment and energy norm.
- **Plasticity:**
  - Radial-return mapping (J2) with the consistent tangent.
  - Perfect plasticity gives a singular tangent at collapse. Use displacement control and report the plateau as the collapse load.
  - Use hardening data when it exists.
- **Large deflection:** turn on geometric nonlinearity when rotations exceed about 5–10° or follower effects matter. Lever arms shorten as the part rotates, raising force roughly as 1/cos θ.
- **Contact:**
  - **Penalty:** simple, allows slight penetration.
  - **Augmented Lagrangian:** a good default.
  - **Lagrange multiplier:** exact, but a saddle-point system.
  - Surface-to-surface (mortar) is smoother than node-to-surface.
  - Friction makes the system non-symmetric.
  - Check for initial overlap above 0.01 mm. Use stabilisation only when needed, and report it.
  - A sudden jump in reaction force with rising Newton iterations means the parts locked or bottomed out.

### 5.2 Dynamics
- **Implicit (Newmark / HHT-α):** unconditionally stable, so it can take large time steps. Use it for vibration, low-speed transients and seismic loads. HHT-α damps out spurious high-frequency noise.
- **Explicit (central difference):** stable only if Δt < L_min/c, where c = √(E/ρ) and L_min is the smallest element. Use it for impact, drop and severe contact.
  - A single tiny element sets the time step.
  - Mass scaling is allowed only if the kinetic energy stays below about 5% of the internal energy for quasi-static runs. Report the energy balance.
- **Hand-assembly speed is quasi-static.** Inertia doesn't matter there, so use statics.

### 5.3 Eigenvalue problems
- **Modal:** Lanczos or shift-invert (ARPACK), or LOBPCG preconditioned with AMG for large models. Check mass participation and the effect of the supports on the frequencies.
- **Linear buckling:** gives only an upper bound. Use the first mode shape as an imperfection (about 1–10% of the thickness) in a nonlinear arc-length run to get the real buckling load.

### 5.4 Thermal and thermo-mechanical
- **Steady conduction:** symmetric positive definite, so CG + AMG.
- **Transient conduction:** backward Euler (robust, slightly damped) or Crank-Nicolson (more accurate, can oscillate on sharp temperature jumps).
- **Coupling:** one-way (temperature field, then stress) unless deformation changes the heat flow.
- **Warp / residual stress:** the bimetal formula, curvature κ = Δε/t and tip warp w = Δε·L²/(2t), is for sanity checks only.
  - Check that the implied mismatch Δε is plausible.
  - Real warp often comes from root rotation or whole-part shrinkage mismatch, not the feature bending on its own.

### 5.5 Fatigue and creep (screening)
- Use the stress amplitude and mean at the hot spot with S-N data and a mean-stress correction.
- For plastics, check creep and stress relaxation under sustained deflection, with temperature and humidity.
- State clearly that this is screening unless there is material fatigue data.

### 5.6 Local analytic sub-checks (when they're valid)
- **Hertz contact** for edge, roller or ball contact: p0 = √(P′E*/(πR)) for a line contact, with the maximum subsurface von Mises ≈ 0.53–0.56 p0. Valid only when the contact half-width is much smaller than R.
- **Beam or plate formulas** for sanity checks on stiffness and stress. Don't use them as the answer when the user asks for "no heavy approximations".
- **Springs in series** for system compliance: the share a part takes is C_part/ΣC.

---

## 6. Mesh density: always ask the user

### 6.1 Options to offer

| Level | Typical sizing | Expected accuracy | Use |
|---|---|---|---|
| **Coarse (screening)** | Global size h ≈ wall thickness t; 1–2 quadratic elements through the thickness; no local refinement | Stiffness ±5–10%; stress ±20–30% | Ranking designs, load-path checks |
| **Medium (design)** | 2–3 quadratic elements through the thickness; hot-spot size ≤ fillet radius r/4; growth ≤ 1.3 | Stiffness ±2–3%; stress ±5–10% | Most design decisions |
| **Fine (sign-off)** | ≥ 4–6 quadratic elements through the thickness; hot spots ≤ r/8; contact zones ≤ ⅓ of the contact width | Stress ±2–5% | Final checks, correlation |
| **Convergence study (recommended)** | Medium, then refine hot spots 1–2 levels until the target value changes < 5% | Measured, not assumed | Any result that drives a decision |

Also ask:
- The accuracy needed.
- The time per run and the number of variants.
- Whether stresses within ~0.2–0.3 mm of sharp corners may be averaged, or a real fillet radius should be modelled.

### 6.2 Cost guide (in-house stack, 3 GB RAM, 4 CPUs, ~110 s per step)
- Quadratic tetrahedra: about 4.6 DOF per element. 73k tets ≈ 337k DOF.
  - Assembly 8–12 s; CG + AMG solve 40–70 s.
- **Practical limit: about 100k quadratic tets** (~350–450k DOF) per call. Beyond that, split assembly and solve across calls, or reduce the model (symmetry, submodel, extruded 2D).
- Linear tetrahedra: about 0.6 DOF per element (≈ nodes ÷ 5.5 × 3).
- Direct LU becomes impractical above about 150k DOF in 3 GB.

### 6.3 Singular points (mesh-independent reporting)
- Sharp re-entrant corners, point loads and point supports give stresses that rise without limit as the mesh is refined. **Don't report the raw peak.** Instead:
  - Model the real fillet radius, or
  - Average over material within 0.2–0.3 mm of the corner (converged within ~2%), or
  - Use a hot-spot extrapolation method for welds or joints.
- Leave out points within about one element of cut faces, supports and load patches.
- Check a hot spot is real by refining the mesh there: if the stress keeps climbing (for example 100 → 140 → 190 MPa), it's a singularity.

### 6.4 Mesh-generation lessons (tetgen / OCC)
- Use quality settings minratio ~3 and mindihedral ~5. If memory runs out, use minratio 6 and mindihedral 2.
- Refine by spheres around hot spots, picking elements by their vertex distance, not their centroid.
- Long, thin fillets over long lengths make the element count explode. Defeaturing in OCC was unreliable. **Extruding a 2D section into prisms, then splitting into tetrahedra with a consistent rule, gives clean meshes.**
- Box-clip booleans fail when the box planes coincide with part faces: offset them by about 0.03 mm.
- Call `BRepTools.Clean_s` before re-meshing.
- Check for negative or near-zero tetrahedron volumes, and for the share of elements with a dihedral angle below 5°.
- gmsh and netgen weren't available in this sandbox.

---

## 7. Modelling tricks that saved time

- **Normalise E = 1000.** For force loads, linear stress doesn't depend on E. Scale deflection by 1000/E and stiffness by E/1000. One run then covers every material.
- **Same tool, same deflection:** the same strain in every material; only force scales with E. Pass/fail differs only through the allowable strain.
- **Elastic-plastic scaling:** solve with yield stress σy = 1 and E = 1000, then:
  - F_real = F_n·σy.
  - δ_real = δ_n·1000·σy/E.
  - Strain_real = strain_n·1000·σy/E.
- **Morph the mesh for design variants** instead of re-meshing. Keep the functional face fixed: use a sloped reference plane if it has draft. Check for no inverted elements.
- **Split complex effects into multiplicative factors,** each from its own model or formula: rigid-root stress × system-compliance share × warp factor × edge factor. The user can see each contribution, and one bad assumption can be swapped out.
- **Run the user's alternative scenario as a sensitivity** (for example, push location changing the cap-flex share from 0.58 to 0.94) and plot it as a thin marker.

---

## 8. Verification checklist (before reporting)

- [ ] Reactions balance the applied loads; rigid-body motion is fully removed and nothing is over-constrained.
- [ ] Deformed shape and peak locations make physical sense. They match failure, whitening or wear photos when available.
- [ ] The solver converged: final residual reached, iteration limit not hit, Newton converged in every increment.
- [ ] Mesh convergence was checked on the reported value, or the agreed mesh level is stated.
- [ ] Singular points were handled (section 6.3).
- [ ] A hand calculation lands within a factor of about 2: beam stiffness, Hertz, series springs.
- [ ] Units checked (N vs lbf, MPa, mm), and test units confirmed with the user.
- [ ] Linear results above yield are labelled elastic-equivalent; elastic-plastic used where it's needed (correlation, collapse).
- [ ] When correlating: the FEA/test ratio is about the same across materials (if it isn't, suspect the material data, not the geometry). The gap is attributed to concrete causes (geometry of the tested part, load point, large rotation, material behaviour, process effects, scatter).
- [ ] Numbers in the CSV recompute to the chart labels.
- [ ] Charts viewed for clipped or overlapping text.
- [ ] Old files kept.

---

## 9. Reporting conventions

- Open with the answer to the decision, then the key numbers in one table.
- Use the user's names for designs and features.
- **Every chart:**
  - Factors are visible as separate bars or labels.
  - Acceptance lines (yield, allowable).
  - The key inputs under each group (for example interference, warp, margin).
  - A one-line method footnote.
- When the user asks "why", answer with a factor breakdown (for example ×1.14 × 1.08 × 0.77 = 0.95).
- State simplifications and which way each one biases the result, in short bullets.
- Deliver PNG plus CSV, link them, and keep old versions with suffixes.
- Don't get around blocked sites, and never enter passwords. Ask for exports or screenshots instead.

---

## Appendix A. Worked example: decisions in the snap-fit project

| Decision | Choice | Why |
|---|---|---|
| Element | Quadratic tetrahedra (P2) | Thin loops in bending, curved fillets. Linear tets would be far too stiff. |
| Linear solver | CG + smoothed-aggregation AMG with rigid-body modes, splu on the coarsest level | 300–450k DOF in 3 GB is too big for direct LU. Rigid-body modes cut iterations 3–6×. |
| Correlation method | Elastic-perfectly-plastic, displacement-controlled (bordered), collapse load vs gauge peak | Linear stress at break was 4–10× yield. Force control fails at the collapse peak. |
| Design comparison | Linear, normalised E, elastic-equivalent von Mises at the neck-end hot spot | Same location and method for every design, cheap enough to sweep. |
| Variants | Mesh morph from the sloped contact plane | Keeps interference and contact faces fixed; no re-meshing. |
| System compliance | Extruded 2D cap section, half-pitch symmetry, hinge plus push scenarios | tetgen failed on long filleted slices; the cap is prismatic between snaps. |
| Notch-edge radius | Hertz line contact plus geometric check (flat land, so root unchanged) | The local contact zone is far smaller than the part, so an analytic check is valid and fast. |
| Warp | Separate factor, interference minus warp, walked back as (k_ratio)^(1/3) | User-specified magnitude; the bimetal check showed tab-only warp isn't plausible. |
| Mesh | ~70–100k quadratic tets per submodel, refined at hot spots, averaged stress near sharp corners | Fits the sandbox; the converged averaged stress stayed within ~2%. |

See **"FEA skills v1_DS.md"** for the snap-fit details, numbers and pitfalls.

---

## Trial log and changelog

After each new simulation trial, add one row to the trial log. Then fold what was learned into the sections above and bump the version (v2, v3, ...). Keep each older version as its own file.

| # | Date | Project / part | Analysis type | What went right first time | What needed a back-and-forth (add a question or check for it) | Sections updated |
|---|---|---|---|---|---|---|
| 1 | Nov 2026 | Straight Track snap fit (PBT, PC/ABS, PC/PBT) | Linear + elastic-plastic static, submodel, system compliance, Hertz check | P2 + CG/AMG stack; displacement-controlled collapse correlation; factor charts | Wrong CAD revision; wrong flexing feature; lbf vs N; nominal vs real interference; push location; warp rule; overwritten charts | All (v1) |

**Changelog**
- **v1 (Nov 2026):** first general version, built from trial 1.