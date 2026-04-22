# FT gadget suite

Three connected tools for planning fault-tolerant quantum operations on the surface code. Analytical estimates with every formula shown inline. No black boxes.

**Live site:** https://athurlow.github.io/ft-gadget-suite/

## The tools

- **Gadget explorer** — Pick a fault-tolerant gadget (lattice-surgery CNOT, 15-to-1 distillation, FT Hadamard, prep, measurement). See resource counts, a spacetime diagram, the logical error estimate, and a schematic CUDA-Q snippet.
- **Benchmark estimator** — Take a distillation gadget and an algorithm T-count budget. Returns total magic states, factory-rounds, spacetime volume, and honest error-budget verdicts. Pre-loaded with Shor-2048 (Gidney+Ekerå 2019 and Gidney 2025) and 100-qubit Trotter.
- **Ising decoder** — Map the syndrome volume (2D × T) to a 3D random-bond Ising model and pre-process with a CNN before MWPM. Set `d`, `T`, `p`, and the syndrome-density reduction `α`; get an effective `p_eff`, an LER suppression factor, and a sparse-blossom MWPM speedup. Cross-links into the gadget explorer at `p_eff`.

All three tools share state via URL parameters (e.g. `?d=27&p=0.001&g=distill` for the explorer, `?d=13&T=10&p=0.001&alpha=0.7&mode=accurate` for the Ising decoder), so links between them preserve the user's configuration.

## Deploying to GitHub Pages

1. Push this repo to `main`.
2. In the repo settings, go to **Pages**.
3. Under **Build and deployment**, set source to **Deploy from a branch**.
4. Choose branch **main**, folder **/ (root)**, save.
5. Wait ~2 minutes. Site appears at `https://athurlow.github.io/ft-gadget-suite/`.

No build step. Pure static files.

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Tunable constants

The Ising decoder defaults the syndrome-density reduction `α` to 0.70 (accurate mode) / 0.55 (fast mode), in the mid-range of values reported for CNN pre-decoders (Meinerz, Park, Trebst, PRL 128, 080505, 2022). Override with whichever value you actually trust — the formulas update live.

## References

- Fowler, Mariantoni, Martinis, Cleland. *Surface codes: Towards practical large-scale quantum computation.* Phys. Rev. A 86, 032324 (2012).
- Litinski. *A game of surface codes.* Quantum 3, 128 (2019).
- Bravyi, Kitaev. *Universal quantum computation with ideal Clifford gates and noisy ancillas.* Phys. Rev. A 71, 022316 (2005).
- Gidney, Ekerå. *How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits.* arXiv:1905.09749 (2019).
- Gidney. *How to factor 2048 bit RSA integers with less than a million noisy qubits.* arXiv:2505.15917 (2025).

## License

MIT.
