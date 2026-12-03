# ------------- SHIM for Changelog --------
# - Release notes for npm,jsr,release will use exclude
# - CHANGELOG Will have the full change log no exclusions
$excludes = (
    "docs:*",
    "*rivet*",
    "*meta data*",
    "*meta-data*",
    '*semver*',
    '*changelog*'
)

rivet -RebuildChangelog `
      -ReleaseNotesExclude $excludes `
      -FinalizeRelease `
      -UpdateReleaseDocs `
      -UpdateChangelogJson `
      -UpdateMergeRequest `
      -PrepRelease
      # -Exclude $excludes `
#      -ReleaseVersion '0.44.0' `
#      -FromTag 'v0.43.8-release' `
#      -DisableCommitAuthors `
#      -DisableShaHash
