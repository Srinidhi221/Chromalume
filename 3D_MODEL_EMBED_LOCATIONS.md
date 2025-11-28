# 3D Model Embed Locations Guide

This document lists **exactly** where you can insert your 3D model embed code in the BioVerse Explorer project.

---

## 📍 **Location 1: Home Page - Hero Section**
**File:** `src/pages/Home.tsx`  
**Line Range:** 46-60  
**Section:** Right side hero content (3D DNA Double Helix)

```tsx
{/* === EMBED 3D DNA DOUBLE HELIX MODEL HERE === */}
{/* Lines 47-54 contain the placeholder */}
```

**What to embed:**
- Rotating DNA double helix model
- Interactive controls (rotate, zoom)
- Auto-rotate when idle
- Color scheme: cyan, purple, green for base pairs

**Container:** `<div className="relative h-[600px]">` (line 46)

---

## 📍 **Location 2: DNA Structure Page - Main Model**
**File:** `src/pages/DNAStructure.tsx`  
**Line Range:** 26-45  
**Section:** Left side of main content grid

```tsx
{/* === EMBED 3D DNA DOUBLE HELIX MODEL HERE === */}
{/* Lines 28-37 contain detailed comments about features needed */}
```

**What to embed:**
- Interactive 3D DNA double helix
- Click and drag to rotate
- Zoom controls (scroll)
- Color-coded base pairs (cyan, purple, green)
- Labeled sugar-phosphate backbone
- Click components to highlight and show details

**Container:** `<div className="relative h-[600px]">` (line 28)

---

## 📍 **Location 3: Base Pairs Page - Molecular Structure**
**File:** `src/pages/BasePairs.tsx`  
**Line Range:** 115-148  
**Section:** Left side, changes based on selected base (A, T, C, G)

```tsx
{/* === EMBED 3D CHEMICAL STRUCTURE MODEL HERE === */}
{/* Lines 118-127 contain feature requirements */}
```

**What to embed:**
- 3D molecular structure of selected base (Adenine/Thymine/Cytosine/Guanine)
- Color-coded atoms (C=gray, H=white, N=blue, O=red)
- Interactive rotation and zoom
- Hover over atoms to highlight and show element info
- Show bonds between atoms
- Animate rotation on load

**Container:** `<div className="relative h-[500px]">` (line 117)  
**Note:** This should update when `selectedBase` state changes (line 65)

---

## 📍 **Location 4: Chromosomes Page - Multi-Level Zoom Model**
**File:** `src/pages/Chromosomes.tsx`  
**Line Range:** 94-143  
**Section:** Left side with zoom controls

```tsx
{/* === EMBED 3D CHROMOSOME MODEL HERE === */}
{/* Lines 96-106 contain detailed feature list */}
```

**What to embed:**
- Multi-level zoom: Chromosome → Chromatid → Chromatin → Nucleosome → DNA → Base pairs
- Click/scroll to zoom between levels
- Hover over components to highlight and show tooltips
- Smooth transitions between zoom levels
- Auto-rotate when not interacting
- Color-coded components (centromere, telomeres, chromatids)
- Labels appear based on zoom level

**Container:** `<div className="relative h-[600px]">` (line 95)  
**Note:** Integrate with `zoomLevel` state (line 67) to show different levels

---

## 📍 **Location 5: Processes Page - Central Dogma Flow**
**File:** `src/pages/Processes.tsx`  
**Line Range:** 110-145  
**Section:** Central Dogma Visualization section

```tsx
{/* === EMBED CENTRAL DOGMA FLOW DIAGRAM HERE === */}
{/* Lines 113-120 contain feature requirements */}
```

**What to embed:**
- Animated flow showing DNA → RNA → Protein
- Interactive elements for each stage
- Color-coded process steps
- Click on each step to navigate to detailed process page

**Container:** `<div className="relative h-64">` (line 112)

---

## 📍 **Location 6: Process Detail Page - Step-by-Step Visualization**
**File:** `src/pages/ProcessDetail.tsx`  
**Line Range:** 166-196  
**Section:** Left side, changes based on current step

```tsx
{/* === EMBED 3D PROCESS VISUALIZATION HERE === */}
{/* Lines 170-180 contain detailed requirements */}
```

**What to embed:**
- Animated 3D visualization of current subprocess step
- Show molecules involved in the process
- Animate molecular interactions
- Color-code different molecules
- Play/pause controls
- Ability to rotate and zoom
- Highlight key events in the process

**Container:** `<div className="relative h-[500px]">` (line 169)  
**Note:** This should update based on:
- `processId` (replication/transcription/translation)
- `currentStep` state (line 105) - shows different subprocesses

**Subprocesses to visualize:**
- **Replication:** Initiation, Leading Strand, Lagging Strand, Termination
- **Transcription:** Initiation, Elongation, Termination, RNA Processing
- **Translation:** Initiation, Elongation, Translocation, Termination

---

## 📍 **Location 7: Diseases Page - Punnett Square**
**File:** `src/pages/Diseases.tsx`  
**Line Range:** 186-209  
**Section:** Inheritance Pattern Simulator section

```tsx
{/* === EMBED INTERACTIVE PUNNETT SQUARE HERE === */}
{/* Lines 189-198 contain feature requirements */}
```

**What to embed:**
- Interactive 2x2 or 2x4 grid based on inheritance pattern
- Show parent genotypes
- Animate offspring genotype calculations
- Display probability percentages
- Color-code affected vs unaffected
- Show phenotype ratios

**Container:** `<div className="relative h-[300px]">` (line 188)  
**Note:** Should update based on `selectedPattern` state (line 95)

---

## 📍 **Location 8: Diseases Page - Chromosome Explorer**
**File:** `src/pages/Diseases.tsx`  
**Line Range:** 240-264  
**Section:** Chromosome Explorer section

```tsx
{/* === EMBED 3D KARYOTYPE VISUALIZATION HERE === */}
{/* Lines 244-253 contain feature requirements */}
```

**What to embed:**
- Display all 23 chromosome pairs
- Click on chromosome to see associated diseases
- Highlight mutation locations with glowing markers
- Zoom in to see chromosome structure
- Show chromosome number labels
- Interactive tooltips with disease info

**Container:** `<div className="relative h-[400px]">` (line 243)

---

## 📍 **Location 9: Diseases Page - Protein Function Animation**
**File:** `src/pages/Diseases.tsx`  
**Line Range:** 314-320  
**Section:** Disease Detail Modal (when a disease is selected)

```tsx
{/* === EMBED PROTEIN MALFUNCTION ANIMATION HERE === */}
{/* Line 316 contains the placeholder */}
```

**What to embed:**
- Show normal protein function vs mutated protein
- Animate the difference
- Visualize how mutation affects protein structure

**Container:** `<div className="relative h-[200px]">` (line 314)  
**Note:** Only visible when `selectedDisease` is not null (inside Dialog modal)

---

## 📊 **Summary Table**

| # | Page | File | Lines | Container Height | Updates Based On |
|---|------|------|-------|------------------|------------------|
| 1 | Home | `Home.tsx` | 46-60 | 600px | Static |
| 2 | DNA Structure | `DNAStructure.tsx` | 26-45 | 600px | Static |
| 3 | Base Pairs | `BasePairs.tsx` | 115-148 | 500px | `selectedBase` state |
| 4 | Chromosomes | `Chromosomes.tsx` | 94-143 | 600px | `zoomLevel` state |
| 5 | Processes | `Processes.tsx` | 110-145 | 264px | Static |
| 6 | Process Detail | `ProcessDetail.tsx` | 166-196 | 500px | `processId` + `currentStep` |
| 7 | Diseases (Punnett) | `Diseases.tsx` | 186-209 | 300px | `selectedPattern` state |
| 8 | Diseases (Karyotype) | `Diseases.tsx` | 240-264 | 400px | Static |
| 9 | Diseases (Protein) | `Diseases.tsx` | 314-320 | 200px | `selectedDisease` state |

---

## 🔧 **Implementation Tips**

1. **Replace the placeholder divs:** Each location has a placeholder `<div>` with gradient background. Replace the entire placeholder div with your 3D model embed code.

2. **State Integration:** For locations that update based on state (Base Pairs, Chromosomes, Process Detail, Diseases), make sure your 3D model component accepts props and updates accordingly.

3. **Responsive Design:** All containers use Tailwind classes. Ensure your 3D models are responsive and work within the specified heights.

4. **Styling:** The project uses a color scheme with `primary`, `secondary`, `accent`, and `destructive` colors. Consider matching your 3D model colors to these themes.

5. **Performance:** Some pages have multiple 3D models. Consider lazy loading or only rendering visible models.

---

## 📝 **Example Integration Pattern**

For a typical embed, you would replace something like:

```tsx
<div className="absolute inset-0 bg-gradient-to-br from-primary/20 ...">
  <div className="text-center space-y-4">
    {/* Placeholder content */}
  </div>
</div>
```

With:

```tsx
<div className="absolute inset-0">
  {/* Your 3D model embed code here */}
  <Your3DModelComponent 
    props={...}
  />
</div>
```

---

**Total Embed Locations: 9**




