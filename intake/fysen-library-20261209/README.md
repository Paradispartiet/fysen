# Fysen library image intake

Upload the eleven inner ZIP files from fysen-samlet-bildeimport-47-retter.zip here in one commit. Do not upload the outer ZIP. Each inner ZIP is smaller than 25 MB. The branch-specific workflow verifies pinned package hashes and image hashes, decodes every image, and preserves their contents in the candidate archive. It never edits the active image manifest. A separate reviewed PR is required to merge the archive and activate any images. No credentials or external download URLs are required.
