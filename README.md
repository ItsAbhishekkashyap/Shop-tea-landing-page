# Golden Chai Dhaba landing page

- Preview on this PC: `npm run dev`, then open http://localhost:3000
- Change prices, phone, hours or menu: `src/config/brandData.ts`
- Change photos: replace the files listed in `scripts/optimize-images.mjs`, then run `npm run images`
- Publish: `npm run build`, then upload the `out` folder to a static host such as Netlify Drop
- WhatsApp link preview photo: before building, set the live address in PowerShell:
  `$env:URL="https://your-site.netlify.app"; npm run build`

- 3D cart model: `src/three/cartScene.ts`. Story text and background colours: `src/components/StoryChapters.tsx`
- Close the `npm run dev` window before running `npm run build`
- The first design is saved in `_backup_v1`
