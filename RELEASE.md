# Release instructions

Version 1.0.0-rc.8 uses Android version code 8, garment format 2 and film format 1. This is a test release. The Windows EXE is unsigned. The APK uses a preview signing key. The release is not an app store submission.

Before public distribution sign the Windows binary with your own trusted code signing certificate. For Android set CHHAP_KEYSTORE, CHHAP_ALIAS, CHHAP_STORE_PASSWORD and CHHAP_KEY_PASSWORD through a private build environment. Back up the key privately. Without those settings the build generates a preview key. Installing an APK signed by a different key may require uninstalling an older copy. Export projects first.

For a new release change version.json, Cargo.toml and lockfile, package.json and lockfile, android/AndroidManifest.xml, assets/ChhapTally.rc, docs/index.html and the changelog. Build and test as described in the root README. Run the packaging script after signing. Check the hashes and verify both platform signatures before distributing. Keep only the intended downloads in docs/files. Use GitHub Releases for the versioned package ZIP. There is no registry publication step.

The custom license is a draft. Obtain qualified legal review before commercial distribution. Keep an explicit release notice if withdrawing a free version.
