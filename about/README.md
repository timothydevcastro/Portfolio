# Personal gallery

Place new JPEG, PNG, WebP or AVIF files in `photos/` using unique filenames. Run `node about/update.mjs` from the preview root and reload the page. The script rebuilds `photos.js`, skipping byte-identical duplicates. Removing a file and running the same command also updates the gallery.

The wall displays up to 12 shuffled prints at once. The full viewer and mobile strip include every listed image. Original file metadata is retained. Review photos and metadata before public deployment.
