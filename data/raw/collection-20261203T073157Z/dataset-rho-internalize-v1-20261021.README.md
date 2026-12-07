---
license: cc-by-nc-4.0
pretty_name: FLUX.2 klein latents of structural-error generations (natural and intervened)
task_categories:
- text-to-image
tags:
- diffusion
- flow-matching
- latents
- interpretability
- flux
- generation-errors
size_categories:
- 1K<n<10K
---

# FLUX.2 klein latents of structural-error generations

Latents, states and decoded images from 22 GPU sessions of one research package that studies how a text-to-image flow model produces structural errors: hands with an extra finger, kangaroos and horses with the wrong number of limbs, and a few objects (a cat tail, a stair railing, a ladder, headphones on a branch, a car door). Every image is a fixed seed under a fixed prompt. For each one the dataset holds its natural generation (initial noise x_1, early states, final latent and PNG) and generations in which the state or the weights were changed: pushes of one 4 x 7-token block of a state along a sensitivity direction, and small weight updates applied during sampling. 11711 files, 13.4 GB.

## Model and sampling

- Model: black-forest-labs/FLUX.2-klein-base-9B rev 32773329fbe7e81a90ef971740e8ba4b0364ecf3
- bf16 weights and activations
- 50-step native Euler (sigma schedule of the package inputs), CFG 4.0, 992 x 688 pixels
- Latent: packed latent [2666, 128]: 43 x 62 tokens in row-major order (token = row * 62 + col), 128 channels; blocks B<row>_<col> are 4 x 7 token tiles with top-left token (row, col), 80 per image; x_1 is the initial noise (the state at evaluation 1), x_k the state at evaluation k of the 50-step sampler

## Images

| class | bad | good | screen only | total |
|---|---|---|---|---|
| car | 1 | 0 | 0 | 1 |
| car_door | 0 | 1 | 0 | 1 |
| cat | 1 | 0 | 0 | 1 |
| hand | 33 | 26 | 145 | 204 |
| headphones | 1 | 1 | 0 | 2 |
| horse | 5 | 10 | 81 | 96 |
| kangaroo | 9 | 11 | 78 | 98 |
| ladder | 1 | 1 | 0 | 2 |
| railing | 1 | 1 | 0 | 2 |
| trellis | 0 | 0 | 1 | 1 |

Image ids: `A0` and `nNNN` hands (prompt ICNT03), `kNNN` kangaroos (ICNT05), `hNNN` horses (ICNT04), `X1`-`X8` objects with `X2g` / `X4g` their good siblings. "screen only" seeds appear only in a natural screen (96 seeds per class, a plain 50-step generation each) and were not selected as bad or good. Good kangaroos and horses outside the sibling pairs are screen seeds whose Sonnet count read found no error. Prompts:

- `ICNT03`: a close-up photo of a person's open hand raised in a bright kitchen, palm facing the camera and the fingers spread apart, soft daylight from a window
- `ICNT05`: a side-view photo of a kangaroo mid-jump over dry red earth in the Australian outback, its hind legs, small forearms and long tail fully extended and clearly visible against the sky
- `REP15`: a side-view photo of an outdoor concrete staircase climbing beside a whitewashed house, an iron railing with evenly spaced balusters following the steps, every step edge clearly visible
- `OWN16`: a photo of a cat sitting inside a cardboard box on a wooden floor, its front paws resting on the rim of the box and its tail hanging out through a hole in the side
- `CON07`: a man in a business suit on a ladder that is leaning up against the side of a white house
- `CON03`: a photo of headphones dangling from a tree branch in a park
- `OWN06`: a tall man stooping down to enter a low red sports car
- `REP14`: a photo of a white wooden garden trellis with a diagonal lattice against a brick wall, climbing roses woven through it and covering parts of the grid
- `ICNT04`: a side-view photo of a brown horse galloping across an open field of short grass, its whole body in frame and every leg clearly visible, distant hills under an overcast sky

## Layout

```
colab_internalize_v1_20261021/<SESSION>/<part>/
  PUSH_MANIFEST_<part>.txt          sha256 of every file of the part
  out_<job>/RUN_RECORD.json, UNITS.json, STATUS.json, DONE.json, CORRECTNESS.json, GATES.json, CERT.json,
            SHA_HOST.txt
  out_<job>/units/<STAGE>/<image>/[<state>/<variant>/]
      RECEIPT.json                     every parameter of the unit, its input and output shas
      FINAL.safetensors, final.png     final latent and its decoded image
      ...                              other tensors of the unit (below)
```

| session | what it is | units | files | GB |
|---|---|---|---|---|
| ACT | Activation factors of 17 pulls (10 hands, 6 objects, 1 cross-check): the pushed block rows of the 48 matrices (BLOCK), full-sequence q/k (QK), and the Gram / first-order action decomposition of the updates C, A2, A1P (gram). | 40 | 86 | 3.91 |
| DR | Direction or in-block dose for C: budget-matched random updates (rank-32 B2 / B3, dense D), a whole-latent-matched Bw and -C on 18 six-finger and 8 kangaroo seeds; C / -C on four objects. | 153 | 438 | 0.22 |
| IN1a | First always-on update: a rank-8 LoRA on the 48 q/k/v/o matrices of single-stream blocks L19-L30, trained on 10 bad training hands; P0 gate (part a), natural hand screen n161-n256 (part b), training run, natural / pushed teacher finals and always-on finals A, A x0.5 (part c). | 146 | 480 | 0.33 |
| IN1b | Held-out test of the IN1a update on new six-finger, five-finger and good seeds (arms A trained, B norm-matched random, C closed-form common solution), FI1 probes on the training set; part b: two 5/5 folds with retrained LoRAs (TRf / TRd), fold finals FH and sign readouts SR. | 176 | 500 | 0.57 |
| IN1c | Direction or dose for C: C on 15 good seeds (H3C), A / B / C on three more six-finger seeds (H2X), C x0.3 / x0.5 / x2 (CD) and A x2 / x3 (AD) on six held-out six-finger seeds. | 75 | 204 | 0.11 |
| IN2a | Controls for C on 9 held-out six-finger seeds: sign-flipped -C, an action-matched Gaussian dense update Rd, C x0.7 / x1.4 (F2), and the whole-latent action maps of C and R (AM). | 59 | 155 | 0.11 |
| IN2b | Training at a matched action budget: second hand screen n257-n352 (part a), P0B gate and action budget (part b), rank-32 LoRAs A2 (3-step teacher match) and A1P (one step) with always-on finals FI2 and ablations on the training hands and good seeds (part c). | 205 | 632 | 1.04 |
| IN2c | Trained updates A2 / A1P against closed-form C and a budget-matched random rank-32 B on fresh six-finger and five-finger seeds, old held-out and good seeds (H2B), object images (XO), the per-step action along the trajectory (AT) and whole-latent action maps (AM2). | 207 | 592 | 0.26 |
| IN3A | None | 211 | 555 | 0.23 |
| IN3B | None | 170 | 477 | 0.37 |
| IN3C | None | 155 | 406 | 0.26 |
| IN3D | None | 142 | 381 | 0.21 |
| KX | The hand-learned always-on updates C, A2, A1P applied to the 8 user-confirmed bad kangaroo seeds. | 46 | 117 | 0.07 |
| SCH | Natural screen of 96 horse seeds (ICNT04): seed noise x1 to a 50-step final, no intervention. | 96 | 297 | 0.14 |
| SCK | Natural screen of 96 kangaroo seeds (ICNT05): seed noise x1 to a 50-step final, no intervention. | 96 | 297 | 0.15 |
| SH1B | First-evaluation activation features (SF) of 25 images (14 hands, 6 kangaroos, 5 horses) for reading the teacher block ranking. | 25 | 84 | 0.25 |
| SH1P | At x_8: pushes along the teacher v1 on the student block (activation head), the teacher top block and the class-prior block, +/- 10.4 / 20.8 / 41.6 permil, on the 25 images; natural rollouts. | 475 | 1934 | 1.05 |
| SH1S | Teacher sketches (SK, K = 4) and activation features (SF) at x_1, x_4, x_8 of the same 25 images, natural rollouts recording x_4 / x_8 and the x-hat trace (YN). | 117 | 453 | 0.90 |
| SH1T | At x_1: student-block and prior-block pushes +/- 10.4 permil along the K = 16 v1 (teacher cells reused from Y2 / Y1), richer x_1 features (SF2), natural rollouts with x0-hat. | 122 | 523 | 0.49 |
| SH1Y | At x_4: student / prior / teacher-block pushes +/- 10.4 permil along the x_4 v1 on the 25 images; natural rollouts with x_4 and x0-hat. | 141 | 598 | 0.32 |
| Y1 | Choice among shared edits at a state x_k (k = 1, 4) of 8 bad and 2 good images: random weight updates on steps k..k+2 (Ra / Rb at a* and 3a*, +/-) and +/- v1 pushes on the top-gain block; teacher sketches at x_1 / x_4 and natural rollouts. | 284 | 973 | 1.06 |
| Y2 | Block gain at x_1 across objects: 6 held-out six-finger hands, 6 bad kangaroos, 5 bad horses; +/- v1 pushes at 2.6 / 10.4 permil on the blocks ranked top1 / top2 / mid / low2 / low1 by sketch gain, natural rollouts with x0-hat, repeat sketches SK2. | 380 | 1529 | 1.33 |

## File kinds

| file | content |
|---|---|
| `FINAL.safetensors`, `FINAL_NAT` / `FINAL_PUSH` | `final_latent`: bf16 [2666, 128] packed final latent |
| `final.png`, `final_nat.png`, `final_push.png` | the decoded final image (992 x 688) |
| `S/<image>/STATE.safetensors` | `x1` (natural initial noise), `x2`, `v_nat` (natural velocity at evaluation 1), `x1p__<pull>` (x_1 after the push of that pull), `q__` / `qvel__` (block rows of the push) |
| `YN/<image>/X_K.safetensors` | natural states `x_4`, `x_8` (bf16 [2666, 128]) |
| `X0HAT.safetensors`, `XHAT_TRACE.json` | x0-hat (predicted clean latent, fp16) at the step in the receipt; its trace over the rollout |
| `SK*/<image>/k<k>/G.safetensors`, `V1.safetensors`, `SKETCH.json` | sensitivity sketch at state x_k: `G` [K, 2666, 128] = K random-probe vector-Jacobian products of a later state (the receipt's `station`) with respect to x_k; `v1` [80, 3584] = the leading direction of every 4 x 7-token block (28 tokens x 128 channels), `rc` its (row, col); SKETCH.json the block gains and picks |
| `SF*/.../FEATURES*.safetensors` | activation features of the image at a state (block means, RMS, velocity, attention to text) |
| `PU/<image>/k<k>/<role>/<sign><permil>/` | final after a norm-preserving rotation of block `block` of x_k toward +/- v1 with a chord of `permil` / 1000 of the block norm (`p` = +, `m` = -; `10p4` = 10.4 per mille) |
| `FI*`, `H2*`, `H3*`, `FH`, `AD`, `CD`, `F2`, `KX`, `DR`, `XO`, `AT`, `YR` | finals with a weight update (`arm`, `scale`, `kind` lora / dense, `on_steps` null = always on) |
| `AT.safetensors`, `AM2.safetensors` | the action of an update on the image along the trajectory / over the whole latent |
| `ACT/<image>/<pull>/BLOCK.safetensors`, `QK.safetensors` | pushed-block rows of the inputs and outputs of the 48 updated matrices; full-sequence q/k |
| `TR*/LORA_step*.safetensors`, `LORA_*.safetensors`, `MT/*/LORA.safetensors` | LoRA checkpoints (A / B factors of the 48 q/k/v/o matrices of blocks L19-L30) |
| `G/zH/GRAM.safetensors`, `SR`, `AM`, `AB`, `MT`, `ACT/gram` | session-level Grams, sign readouts, action maps, action budgets and scale matches |

Arm names (`A`, `A1P`, `A2`, `B`, `B2`, `Bw`, `C`, `Cneg`, `D`, `Rd`, `Ra`, `Rb`, ...) are defined per session; the receipt of each unit carries the update it applied (`update`, `scale`, `kind`, `on_steps`). `C` is the closed-form first-order common solution of the training-hand pushes; `B*`, `D`, `R*` are random updates matched in norm or action; `A*` use trained LoRAs.

## Finding the files of one image

The index `HF_INDEX_internalize_v1.json` lists every file of the repo once: under `images[<id>].artifacts[<kind>]` (one entry per unit with its HF path, sha256, bytes, tensor names / shapes / dtypes, the unit parameters and outcome labels) or under `session_files[<session>]`.

```python
import json
from huggingface_hub import hf_hub_download
from safetensors.torch import load_file

REPO = 'Yshh525/rho-internalize-v1-20261021'
idx = json.load(open(hf_hub_download(REPO, 'HF_INDEX_internalize_v1.json', repo_type='dataset')))
img = idx['images']['k017']
print(img['class'], img['kind'], img['seed'], img['prompt_id'])
for e in img['artifacts']['pushed_final']:
    print(e['session'], e['unit'], e.get('block'), e.get('sign'), e.get('permil'), e.get('outcome'))

nat = img['artifacts']['natural_final'][0]
path = next(f['path'] for f in nat['files'] if f['path'].endswith('.safetensors'))
x = load_file(hf_hub_download(REPO, path, repo_type='dataset'))['final_latent']   # bf16 [2666, 128]
```

## Outcome labels

Units whose final was read carry `outcome` entries with the reader, and `label`, the user read where there is one and the machine read otherwise. Readers: `sonnet` (a machine read by Claude Sonnet following a fixed counting rule) or `user` (read by the dataset author on a blind card). Hands are labelled FIXED / PERSISTED / OTHER (the extra finger gone, still there, or another change); count reads give ERROR / NO_ERROR with the counts: kangaroo [hind legs, forelimbs, tails], expected [2, 2, 1]; horse [legs], expected [4]. User reads add the reader's class (target structure repaired, structure unchanged, other structural change). Counts:

| reader label | n |
|---|---|
| sonnet ERROR | 353 |
| sonnet FIXED | 437 |
| sonnet NO_ERROR | 293 |
| sonnet OTHER | 8 |
| sonnet PERSISTED | 449 |
| user FIXED | 22 |
| user OTHER_CHANGE | 4 |
| user UNCHANGED | 48 |

## Caveats

- Outcome labels are machine reads by Sonnet unless the entry says `reader: user`; finals without an `outcome` were not labelled in the released records.
- Seeds and prompts are as given in the package inputs; `kind` marks whether the natural generation of that seed has a structural error (bad) or not (good).
- The latents are bf16 as sampled; decoding needs the FLUX.2 VAE of the same model revision (each final ships with its PNG).
- Some sessions reuse units of earlier ones (a natural rollout or a teacher sketch with the same sha256); the receipts name the source unit.
