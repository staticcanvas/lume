# Requires Rivet - General Exclude
$excludes = (
    "docs:*",
    "*rivet*",
    "*meta data*",
    "*meta-data*",
    '*semver*',
    '*changelog*'
)

rivet -RebuildChangelog `
      -Exclude $excludes `
      -ReleaseNotesExclude $excludes `
      -FinalizeRelease `
      -UpdateReleaseDocs `
      -UpdateChangelogJson `
      -UpdateMergeRequest `
      -PrepRelease
#      -ReleaseVersion '0.44.0' `
#      -FromTag 'v0.43.8-release' `
#      -DisableCommitAuthors `
#      -DisableShaHash
