SimsForge v0.10.1 / Simulation Designer v0.8.0 / Job Builder v0.2.3
Serve the directory using python3 -m http.server 8000.
NIST links are generated from selected chemistry. Upload original parameter files; no catalog or backend.
Simulation Designer: choose a graphical data tool, configure timing, and drag onto a stage or use Attach. Click an attached tool to edit; remove with ×. Older protocols retain their existing log, trajectory and structure settings. New stages default to thermodynamic logging every 100 steps/iterations. Periodic checkpoints are MD-only. Post-processing writes final.data, final_atoms.lammpstrj and final_summary.csv.
The Job Builder bundles a README.md describing units, output files, and launch instructions. Recompile older stored designs to generate the updated input templates.
Preliminary validation only; verify against NIST and LAMMPS.

Platform v0.9.9: homepage split; standard FCC bulk and (111)/(100)/(110) slabs; frozen IDs transferred via metadata. Keep metadata with data for constraints. Mechanical loading remains unimplemented.

Platform v0.9.10: Defect Geometry supports opt-in automatic shear grip preparation for inserted edge/screw dislocations. Grip membership is based on reference (111) layers and preserved by atom ID. The provisional cutoff heuristic and adjustable geometric x clearance are screening rules, not proof of convergence. No frozen end caps; f f p required. A default 15 nm x clearance is adjustable and the initial core moves inward when needed. The generated geometry and metadata must stay together. The compiler includes mechanical_groups.in but does not constrain or load the grips in this release. The future loading stage will use these groups. EXTXYZ grip property: 0 mobile, 1 lower, 2 upper. Pristine reference exports omit mechanical metadata.

Platform v0.10.0: grip-driven stress (addforce, nominal reference area) and strain rate (move linear, reference centroid separation). Mobile NVT; force-driven grips NVE, prescribed grips not double integrated. Fixed free box padded before each loading stage; global virial stress uses box volume including padding, not specimen volume. Stress loading can still lose atoms at fixed boundaries. Strain grips stop at stage end. No live LAMMPS validation.

Platform v0.10.1: SimsForge branding, CrystalLab and DefectLab entry points, shared simulation infrastructure. Existing paths, storage keys, metadata and simulation templates retained for compatibility.
