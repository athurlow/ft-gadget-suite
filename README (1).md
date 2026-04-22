# FT gadget suite

Three connected tools for planning fault-tolerant quantum operations on the surface code. Analytical estimates with every formula shown inline. No black boxes.

**Live site:** https://athurlow.github.io/ft-gadget-suite/

## The tools

- **Gadget explorer** — Pick a fault-tolerant gadget (lattice-surgery CNOT, 15-to-1 distillation, FT Hadamard, prep, measurement). See resource counts, a spacetime diagram, the logical error estimate, and a schematic CUDA-Q snippet.
- **Benchmark estimator** — Take a distillation gadget and an algorithm T-count budget. Returns total magic states, factory-rounds, spacetime volume, and honest error-budget verdicts. Pre-loaded with Shor-2048 (Gidney+Ekerå 2019 and Gidney 2025) and 100-qubit Trotter.
- **Ising decoder** — *(placeholder — drop the existing tool into `ising-decoder.html` and update `index.html` accordingly)*

The two tools share state via URL parameters (`?d=27&p=0.001&g=distill`), so links between them preserve the user's configuration.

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

## Adding the Ising decoder

The landing page reserves a slot for the Ising decoder at `ising-decoder.html`. When dropping in the existing tool:

1. Copy the HTML file to the repo root as `ising-decoder.html`.
2. Add `<link rel="stylesheet" href="styles/shared.css" />` to match the suite's styling.
3. Add the nav block at the top, matching the pattern in the other two tools.
4. Update the description in `index.html` under the "Ising decoder" card.

## References

- Fowler, Mariantoni, Martinis, Cleland. *Surface codes: Towards practical large-scale quantum computation.* Phys. Rev. A 86, 032324 (2012).
- Litinski. *A game of surface codes.* Quantum 3, 128 (2019).
- Bravyi, Kitaev. *Universal quantum computation with ideal Clifford gates and noisy ancillas.* Phys. Rev. A 71, 022316 (2005).
- Gidney, Ekerå. *How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits.* arXiv:1905.09749 (2019).
- Gidney. *How to factor 2048 bit RSA integers with less than a million noisy qubits.* arXiv:2505.15917 (2025).

## License

MIT.
