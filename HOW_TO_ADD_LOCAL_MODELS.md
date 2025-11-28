# How to Add Local 3D Models for Base Pairs

This guide explains how to download and add the 4 base pair models (Adenine, Thymine, Cytosine, Guanine) to your project so they work locally.

## Step 1: Download Models from Sketchfab

1. Go to each model page on Sketchfab:
   - **Adenine**: https://sketchfab.com/3d-models/adenine-molecule-3d-structural-model-471bb39cc41b491ea85682e9d024abb1
   - **Thymine**: https://sketchfab.com/3d-models/thymine-molecule-3d-structural-model-adbe281ce12a4d62a465059eacf3dea0
   - **Cytosine**: https://sketchfab.com/3d-models/cytosine-molecule-dnarna-base-3d-model-796821e7405c4aa287c4a76b44f1febe
   - **Guanine**: https://sketchfab.com/3d-models/guanine-molecule-3d-structural-model-eec3eacdf5a5450b9f79a460fbb97f4a

2. For each model:
   - Click the **Download** button (if available)
   - Select **GLB** format (preferred) or **GLTF** format
   - Save the file

## Step 2: Rename and Place Files

1. Rename each downloaded file to match these exact names:
   - `adenine.glb` (or `adenine.gltf`)
   - `thymine.glb` (or `thymine.gltf`)
   - `cytosine.glb` (or `cytosine.gltf`)
   - `guanine.glb` (or `guanine.gltf`)

2. Place all files in the `public/models/` folder:
   ```
   public/
     models/
       adenine.glb
       thymine.glb
       cytosine.glb
       guanine.glb
   ```

## Step 3: Update File Paths (if using GLTF)

If you downloaded `.gltf` files instead of `.glb`, update the file paths in `src/pages/BasePairs.tsx`:

Change:
- `/models/adenine.glb` → `/models/adenine.gltf`
- `/models/thymine.glb` → `/models/thymine.gltf`
- `/models/cytosine.glb` → `/models/cytosine.gltf`
- `/models/guanine.glb` → `/models/guanine.gltf`

## Step 4: Test the Models

1. Make sure your development server is running:
   ```bash
   npm run dev
   ```

2. Navigate to the Base Pairs page:
   - Go to: `http://localhost:8080/dna-structure/base-pairs`
   - Or click "DNA Structure" → "Base Pairs" in navigation

3. Click on each base tab (Adenine, Thymine, Cytosine, Guanine)
   - Each model should load and be interactive
   - You should be able to rotate, zoom, and pan

## Troubleshooting

### Models don't appear
- Check browser console (F12) for errors
- Verify file names match exactly (case-sensitive)
- Ensure files are in `public/models/` folder
- Check that file paths in code match your file names

### Models load but are too large/small
- Edit `src/components/ModelViewer.tsx`
- Adjust the `scale` value in the Model component (currently set to `1`)

### Models are in wrong position
- Edit `src/components/ModelViewer.tsx`
- Adjust camera position: `camera={{ position: [0, 0, 5], fov: 50 }}`

### Download not available on Sketchfab
If the models don't have a download option:
1. Contact the model creator (NaraXR) for permission
2. Use alternative sources for molecular structure models
3. Convert from other formats using Blender or similar tools

## File Structure

Your final structure should look like:
```
bioverse-explorer-6f12c5e1/
├── public/
│   └── models/
│       ├── adenine.glb
│       ├── thymine.glb
│       ├── cytosine.glb
│       └── guanine.glb
├── src/
│   ├── components/
│   │   └── ModelViewer.tsx
│   └── pages/
│       └── BasePairs.tsx
└── ...
```

## Notes

- **GLB vs GLTF**: GLB is preferred (single file, smaller size). GLTF requires additional texture files.
- **File Size**: 3D models can be large. Optimize them if needed using tools like gltf-pipeline.
- **Performance**: Local models load faster and work offline, but may increase bundle size.




